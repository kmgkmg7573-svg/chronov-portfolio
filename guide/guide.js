/* ==========================================================================
   CHRONOV GUIDE — 공통 동작 (의존성 없음)
   · 읽기 진행 바  · 헤더 상태  · 스크롤 리빌  · 허브 필터
   · 복사 버튼    · 모바일 하단 고정 CTA
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;

  function $(sel, root) { return (root || doc).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }

  /* ---------- 1) 읽기 진행 바 + 헤더 + 모바일 CTA ---------- */
  var bar = $('#gProgressBar');
  var header = $('#gHeader');
  var mCta = $('#gMobileCta');
  var ticking = false;

  function onScroll() {
    var y = window.pageYOffset || doc.documentElement.scrollTop || 0;
    var h = doc.documentElement.scrollHeight - window.innerHeight;
    if (bar) {
      var p = h > 0 ? Math.max(0, Math.min(1, y / h)) : 0;
      bar.style.width = (p * 100).toFixed(2) + '%';
    }
    if (header) header.classList.toggle('scrolled', y > 12);
    if (mCta) mCta.classList.toggle('show', y > 360);
    ticking = false;
  }
  function requestScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }
  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', requestScroll);
  onScroll();

  /* ---------- 2) 스크롤 리빌 ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- 3) 허브 필터 칩 ---------- */
  var chips = $$('.filter-chip');
  var cards = $$('.guide-card');
  var countLine = $('#hubCountLine');
  if (chips.length && cards.length) {
    var applyFilter = function (cat) {
      var shown = 0;
      cards.forEach(function (card) {
        var cats = (card.getAttribute('data-cat') || '').split(/\s+/);
        var show = cat === 'all' || cats.indexOf(cat) !== -1;
        if (show) {
          shown += 1;
          card.hidden = false;
          card.classList.remove('filter-enter');
          void card.offsetWidth;
          card.style.setProperty('--fd', (shown - 1) * 55 + 'ms');
          card.classList.add('filter-enter');
        } else {
          card.hidden = true;
        }
      });
      if (countLine) countLine.textContent = shown + (shown === 1 ? ' GUIDE' : ' GUIDES') + ' · FREE';
    };
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var cat = chip.getAttribute('data-filter') || 'all';
        chips.forEach(function (c) {
          var on = c === chip;
          c.classList.toggle('active', on);
          c.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        applyFilter(cat);
        try {
          var url = new URL(window.location.href);
          if (cat === 'all') url.searchParams.delete('cat');
          else url.searchParams.set('cat', cat);
          window.history.replaceState(null, '', url.toString());
        } catch (e) { /* file:// 등에서 히스토리 갱신 실패 무시 */ }
      });
    });
    // ?cat=directing 같은 딥링크로 들어오면 해당 칩을 먼저 누른 것으로
    try {
      var initial = new URL(window.location.href).searchParams.get('cat');
      if (initial) {
        var match = chips.filter(function (c) { return c.getAttribute('data-filter') === initial; })[0];
        if (match) match.click();
      }
    } catch (e) { /* 무시 */ }
  }

  /* ---------- 4) 복사 버튼 ---------- */
  var toast = $('#gToast');
  var toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg || '복사했습니다';
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 1900);
  }
  function copyText(text, done) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    } else {
      done(fallbackCopy(text));
    }
  }
  function fallbackCopy(text) {
    try {
      var ta = doc.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      doc.body.appendChild(ta);
      ta.select();
      var ok = doc.execCommand('copy');
      doc.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  function readCopyValue(el) {
    if (el.hasAttribute('data-copy-url')) return window.location.href;
    var target = el.getAttribute('data-copy-target');
    if (target) {
      var node = $(target);
      return node ? (node.value || node.textContent || '').trim() : '';
    }
    if (el.hasAttribute('data-copy')) return el.getAttribute('data-copy');
    return '';
  }
  $$('[data-copy], [data-copy-target], [data-copy-url]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = readCopyValue(btn);
      if (!text) return;
      var original = btn.getAttribute('data-label') || btn.textContent;
      copyText(text, function (ok) {
        if (ok) {
          btn.textContent = btn.getAttribute('data-copied-label') || '복사됨 ✓';
          showToast(btn.getAttribute('data-toast') || '복사했습니다');
          setTimeout(function () { btn.textContent = original; }, 1800);
        } else {
          showToast('복사가 안 되면 길게 눌러 선택해 복사해 주세요');
        }
      });
    });
  });

  /* ---------- 5) 목차 클릭 시 스무스 스크롤(해시) + 포커스 ---------- */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var target = doc.getElementById(id.slice(1));
      if (!target) return;
      ev.preventDefault();
      var top = target.getBoundingClientRect().top + window.pageYOffset - (parseInt(getComputedStyle(doc.documentElement).scrollPaddingTop, 10) || 84);
      window.scrollTo({ top: top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      try { history.replaceState(null, '', id); } catch (e) { /* 무시 */ }
    });
  });
})();
