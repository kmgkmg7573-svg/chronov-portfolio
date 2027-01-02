/* ============================================================================
   Chronov — AURA H1 single-scroll hero (Apple product-page style) v2
   Integrated into chronov.com (scoped under .aura-hero)

   Progress p (0~1) = scroll distance / (track height - viewport height)

     - Single work: AURA H1 (pf38 v3) 22s film sampled to 132 WebP frames (6 fps)
     - Frames  : f = p * (132 - 1)  →  cross-faded onto <canvas>
     - Smooth  : lerp k = 0.09 (Apple-like weight)
     - Chapter copy (quiet fade in/out with long gaps)
         ch1  0.00 ~ 0.24   보이지 않는 설계.        / AURA H1 · 티타늄과 정밀 널링
         ch2  0.36 ~ 0.56   그 내부까지, 선명하게.   / 유리 수조 · 주름 필터 · 초음파 진동판
         ch3  0.78 ~ 1.00   Chronov                 / 브랜드의 순간을 3D로 설계합니다. + CTA
     - ch3 scrim: fully opaque by 0.876, before the film's own end title (0.885~)
     - Portrait: crop focus (fx) drifts 0.50 → 0.666 to center the product.
   ============================================================================ */
(() => {
  'use strict';

  const stage = document.getElementById('heroStage');
  const track = document.getElementById('heroTrack');
  const canvas = document.getElementById('heroCanvas');
  if (!stage || !track || !canvas) return;

  const ctx = canvas.getContext('2d', { alpha: false });

  const copy1 = document.getElementById('copy1');
  const copy2 = document.getElementById('copy2');
  const copy3 = document.getElementById('copy3');
  const veilBase = document.getElementById('veilBase');
  const veil3 = document.getElementById('veil3');
  const hint = document.getElementById('hint');
  const railFill = document.getElementById('railFill');
  const rail = document.getElementById('heroRail');
  const hudNum = document.getElementById('hudNum');
  const hudBars = Array.from(document.querySelectorAll('.aura-hero .aura-bar'));
  const loadStatus = document.getElementById('loadStatus');

  // ---------- settings (kept in sync with data-* on #heroStage) ----------
  const FRAME_COUNT = parseInt(stage.dataset.frameCount, 10) || 132;
  const FRAME_PATTERN = stage.dataset.framePattern || 'assets/hero_aura/frames/aura_%03d.webp';
  const SMOOTH_K = 0.09;

  // ---------- timeline (fixed sections) ----------
  const T = {
    c1: { outA: 0.188, outB: 0.240 },
    c2: { inA: 0.360, inB: 0.420, outA: 0.512, outB: 0.560 },
    c3: { inA: 0.780, inB: 0.850 },
    scrim: { inA: 0.780, inB: 0.876 },
    baseOut: { a: 0.760, b: 0.860 },
    hudCut: [0.300, 0.670]
  };

  // portrait crop focus (fx) keyframes
  const FOCUS_KEYS = [
    [0.000, 0.50],
    [0.345, 0.50],
    [0.357, 0.35],
    [0.438, 0.35],
    [0.452, 0.50],
    [0.820, 0.50],
    [0.855, 0.666],
    [1.000, 0.666]
  ];

  function focusAt(p) {
    if (p <= FOCUS_KEYS[0][0]) return FOCUS_KEYS[0][1];
    for (let i = 1; i < FOCUS_KEYS.length; i++) {
      const a = FOCUS_KEYS[i - 1];
      const b = FOCUS_KEYS[i];
      if (p <= b[0]) return lerp(a[1], b[1], smooth(a[0], b[0], p));
    }
    return FOCUS_KEYS[FOCUS_KEYS.length - 1][1];
  }

  // ---------- prefers-reduced-motion ----------
  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = reduceQuery.matches;
  const onReduceChange = (e) => { reduced = e.matches; readScroll(); };
  if (reduceQuery.addEventListener) reduceQuery.addEventListener('change', onReduceChange);
  else if (reduceQuery.addListener) reduceQuery.addListener(onReduceChange);

  // ---------- utils ----------
  const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const px = (n) => n.toFixed(2) + 'px';

  const timing = { t0: performance.now(), readyMs: null };
  const curFrame = { value: 0 };
  const curFx = { value: 0.5 };

  // ============================================================
  // frame loader (132 frames, 6 concurrent)
  // ============================================================
  const frames = new Array(FRAME_COUNT);
  const frameOk = new Uint8Array(FRAME_COUNT);
  let loaded = 0;
  let ready = false;

  const frameName = (i) => FRAME_PATTERN.replace('%03d', String(i).padStart(3, '0'));

  function updateLoad() {
    loadStatus.textContent =
      'LOADING ' + String(loaded).padStart(3, '0') + ' / ' + String(FRAME_COUNT).padStart(3, '0');
  }

  function finishLoad() {
    ready = true;
    timing.readyMs = Math.round(performance.now() - timing.t0);
    loadStatus.textContent = 'READY · ' + FRAME_COUNT + ' FRAMES';
    setTimeout(() => loadStatus.classList.remove('is-on'), 800);
  }

  function loadFrames() {
    let next = 0;
    const CONC = 6;
    const pump = () => {
      if (next >= FRAME_COUNT) return;
      const i = next++;
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        frames[i] = img;
        frameOk[i] = 1;
        loaded++;
        updateLoad();
        if (loaded >= FRAME_COUNT) finishLoad();
        pump();
      };
      img.onerror = () => {
        loaded++;
        updateLoad();
        if (loaded >= FRAME_COUNT) finishLoad();
        pump();
      };
      img.src = frameName(i);
    };
    for (let k = 0; k < CONC; k++) pump();
  }

  // ============================================================
  // canvas: frame drawing
  // ============================================================
  function sizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    const targetW = Math.min(Math.round(w * dpr), 1600);
    const targetH = Math.round(targetW * (h / w));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
  }

  function nearestLoaded(i) {
    if (i < 0 || i >= FRAME_COUNT) return -1;
    if (frameOk[i]) return i;
    for (let d = 1; d < FRAME_COUNT; d++) {
      if (i - d >= 0 && frameOk[i - d]) return i - d;
      if (i + d < FRAME_COUNT && frameOk[i + d]) return i + d;
    }
    return -1;
  }

  function paintFrame(img, alpha, fx) {
    const W = canvas.width || 1;
    const H = canvas.height || 1;
    const iw = img.naturalWidth || 1280;
    const ih = img.naturalHeight || 720;
    const sc = Math.max(W / iw, H / ih);
    const dw = iw * sc;
    const dh = ih * sc;
    const dx = -(dw - W) * fx;
    const dy = -(dh - H) * 0.5;
    ctx.globalAlpha = alpha;
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function draw(p) {
    const W = canvas.width || 1;
    const H = canvas.height || 1;
    const portrait = (window.innerWidth / Math.max(1, window.innerHeight)) < 1.0;
    const fx = portrait ? focusAt(p) : 0.5;
    curFx.value = fx;

    const f = clamp(p, 0, 1) * (FRAME_COUNT - 1);
    let i0 = Math.floor(f);
    let frac = f - i0;
    if (i0 >= FRAME_COUNT - 1) { i0 = FRAME_COUNT - 1; frac = 0; }
    curFrame.value = f;

    ctx.globalAlpha = 1;
    ctx.fillStyle = '#0A0B0E';
    ctx.fillRect(0, 0, W, H);

    const a = nearestLoaded(i0);
    if (a < 0) return;

    paintFrame(frames[a], 1, fx);

    // adjacent-frame crossfade (skipped when reduced motion is requested)
    if (!reduced && frac > 0.002) {
      const nb = nearestLoaded(Math.min(i0 + 1, FRAME_COUNT - 1));
      if (nb > a && nb === i0 + 1) {
        paintFrame(frames[nb], frac, fx);
      }
    }
    ctx.globalAlpha = 1;
  }

  // ============================================================
  // timeline render
  // ============================================================
  const visState = { c1: null, c2: null, c3: null };

  function setVisible(el, key, on) {
    if (visState[key] === on) return;
    visState[key] = on;
    el.style.visibility = on ? 'visible' : 'hidden';
  }

  let curHud = -1;

  function render(p) {
    draw(p);

    // ---------------- CH 1 (0.00 ~ 0.24) ----------------
    const o1 = 1 - smooth(T.c1.outA, T.c1.outB, p);
    setVisible(copy1, 'c1', o1 > 0.002);
    copy1.style.opacity = o1.toFixed(3);
    copy1.style.transform = 'translate3d(0,' + px(reduced ? 0 : -22 * smooth(0, 0.24, p)) + ',0)';

    // ---------------- CH 2 (0.36 ~ 0.56) ----------------
    const c2i = smooth(T.c2.inA, T.c2.inB, p);
    const c2o = smooth(T.c2.outA, T.c2.outB, p);
    const o2 = c2i * (1 - c2o);
    setVisible(copy2, 'c2', o2 > 0.002);
    copy2.style.opacity = o2.toFixed(3);
    copy2.style.transform = 'translate3d(0,' + px(reduced ? 0 : (1 - c2i) * 28 - c2o * 22) + ',0)';

    // ---------------- CH 3 (0.78 ~ 1.00) ----------------
    const c3i = smooth(T.c3.inA, T.c3.inB, p);
    setVisible(copy3, 'c3', c3i > 0.002);
    copy3.style.opacity = c3i.toFixed(3);
    copy3.style.transform = 'translate3d(0,' + px(reduced ? 0 : (1 - c3i) * 26) + ',0)';

    // ---------------- veils / scrim ----------------
    veilBase.style.opacity = (1 - smooth(T.baseOut.a, T.baseOut.b, p)).toFixed(3);
    veil3.style.opacity = smooth(T.scrim.inA, T.scrim.inB, p).toFixed(3);

    // ---------------- scroll hint ----------------
    hint.style.opacity = (1 - smooth(0.006, 0.030, p)).toFixed(3);

    // ---------------- progress rail · chapter HUD ----------------
    railFill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    const hudIdx = p < T.hudCut[0] ? 0 : p < T.hudCut[1] ? 1 : 2;
    if (hudIdx !== curHud) {
      curHud = hudIdx;
      hudNum.textContent = ['01', '02', '03'][hudIdx];
      hudBars.forEach((b, i) => b.classList.toggle('is-on', i === hudIdx));
      stage.dataset.chapter = String(hudIdx + 1);
    }
  }

  // ============================================================
  // scroll → smoothing loop (lerp 0.09)
  // ============================================================
  let sp = 0;
  let target = 0;
  let railOut = null;

  function readScroll() {
    const r = track.getBoundingClientRect();
    const total = track.offsetHeight - window.innerHeight;
    target = clamp(-r.top / Math.max(1, total), 0, 1);
    // the fixed progress rail only belongs to the hero, not the rest of the page
    const out = r.bottom <= 1;
    if (rail && out !== railOut) {
      railOut = out;
      rail.classList.toggle('is-out', out);
    }
  }

  function tick() {
    readScroll();
    const k = reduced ? 1 : SMOOTH_K;
    sp += (target - sp) * k;
    if (Math.abs(target - sp) < 0.00008) sp = target;
    render(sp);
    requestAnimationFrame(tick);
  }

  // ============================================================
  // init
  // ============================================================
  sizeCanvas();
  window.addEventListener('resize', () => {
    sizeCanvas();
    readScroll();
  }, { passive: true });

  readScroll();
  sp = target; // start at the current scroll position on reload
  updateLoad();
  loadStatus.classList.add('is-on');
  loadFrames();
  render(sp);
  requestAnimationFrame(tick);

  // read-only state for QA / debugging
  window.__heroProto = {
    get progress() { return sp; },
    get target() { return target; },
    get frame() { return curFrame.value; },
    get focus() { return curFx.value; },
    get smoothK() { return SMOOTH_K; },
    get loaded() { return loaded; },
    get total() { return FRAME_COUNT; },
    get ready() { return ready; },
    get reduced() { return reduced; },
    get chapter() { return curHud + 1; },
    get canvas() { return [canvas.width, canvas.height]; },
    timing
  };
})();
