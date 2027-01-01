/* ==========================================================================
   CHRONOV — interactions (vanilla JS, no dependencies)
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Work data (modal) ---------- */
  var WORKS = {
    pf38: {
      code: 'PF38',
      cat: '소형가전·디바이스 · 가습기 3D 제품 모션',
      title: 'AURA H1 — 가습기 3D 제품 모션',
      product: 'AURA H1 · HUMIDIFIER',
      desc: '티타늄 바디의 가습기 AURA H1을 22초 7씬으로 풀어낸 3D 제품 모션입니다. 브러시드 티타늄 겉면과 칼라 링 점등에서 시작해 오목한 노즐과 수조, 뚜껑·유리 수조·하부 섀시가 차례로 열리는 컷어웨이(보로실리케이트 수조 · 주름 필터 · 초음파 진동판), 유체 계산으로 만든 탑뷰 수면의 잔물결, 물결에 꺾인 빛이 모이는 코스틱스, 굴뚝을 타고 오르는 라미나 미스트, 창살 그림자 위 “AURA H1 — 고르게 채우는, 보이지 않는 설계” 엔딩으로 이어집니다.',
      video: 'assets/video/pf38.mp4',
      poster: 'assets/img/pf38_cover.jpg',
      meta: {
        industry: '소형가전 · 가습기',
        duration: 'Cycles 렌더 약 6시간 50분 · 완성 660프레임',
        format: '22초 · 16:9 · 1920×1080 · 30fps',
        role: '모델링 · 재질 · 조명 · 절개 애니메이션 · 유체·코스틱스 · 사운드',
        deliverables: 'MP4 · 대표 스틸컷 5종'
      },
      story: {
        challenge: '보이지 않는 가습기의 내부 구조와 물의 흐름을 22초 안에 한눈에 이해되도록 보여 주는 것. 어두운 슬레이트 톤을 유지하면서도 티타늄 소재감과 유리·물의 굴절, 미스트의 질감이 또렷하게 살아 있어야 했습니다.',
        approach: '림라이트로 티타늄 바디의 윤곽과 널링을 먼저 보여 주고, 카메라가 상단으로 돌아 오목한 노즐과 수조를 비춥니다. 이어 뚜껑·유리 수조·하부 섀시를 차례로 분리하는 컷어웨이에 얇은 리더선과 콜아웃(BOROSILICATE TANK · MULTI-PLEAT FILTER · PIEZO TRANSDUCER)을 달고, 탑뷰 유체 시뮬레이션 수면, 프레임마다 계산한 코스틱스, 진동판 매크로에서 굴뚝을 타고 오르는 라미나 미스트, 창살 그림자 엔딩까지 7씬으로 연결했습니다.',
        result: '블렌더 4.2 Cycles로 최종 660프레임을 렌더해 22초 16:9 1920×1080 30fps MP4와 대표 스틸컷 5종을 납품 스펙으로 정리했습니다. 절개 순서와 콜아웃 위치를 화면 기준으로 맞춰 부품 이름이 또렷하게 읽히도록 했습니다.'
      },
      specs: [
        ['제작 방식', '블렌더 4.2 Cycles · 유체 시뮬레이션 · 프레임별 코스틱스 · 자체 합성 사운드 · 30fps'],
        ['기간', 'Cycles 렌더 약 6시간 50분 (732프레임 렌더 · 최종 660프레임)'],
        ['납품 스펙', '22초 · 16:9 1920×1080 · 30fps MP4 · 대표 스틸컷 5종'],
        ['표기', '크로노프 (Chronov) 포트폴리오']
      ],
      tags: ['가습기', '소형가전', '컷어웨이', '제품 모션', '16:9', '22초', '블렌더 Cycles'],
      imgs: [
        ['assets/img/pf38_cover.jpg', '창살 그림자 위 AURA H1 가습기와 “고르게 채우는, 보이지 않는 설계” 엔딩 히어로 컷'],
        ['assets/img/pf38_cutaway.jpg', '뚜껑·유리 수조·하부 섀시가 열린 AURA H1 단면과 보로실리케이트 수조·주름 필터·초음파 진동판 콜아웃'],
        ['assets/img/pf38_caustics.jpg', '물결에 꺾인 빛이 아이스 바이올렛 코스틱스로 퍼지는 AURA H1 수조 3D 컷'],
        ['assets/img/pf38_topview.jpg', '위에서 내려다본 AURA H1 수조의 잔물결과 미세 기포, 중앙 티타늄 굴뚝'],
        ['assets/img/pf38_nozzle.jpg', '오목한 티타늄 노즐과 첫 미스트가 보이는 AURA H1 상단 클로즈업'],
        ['assets/img/pf38_mist.jpg', '진동판을 지나 티타늄 굴뚝을 타고 오르는 라미나 미스트 3D 컷']
      ]
    },
    pf37: {
      code: 'PF37',
      cat: '음료·F&B · 제품 광고',
      title: '유자버블 YUJA BUBBLE — 탄산 음료 3D 제품 광고',
      product: 'YUJA BUBBLE · SPARKLING CITRUS DRINK',
      desc: '음료 브랜드 유자버블(YUJA BUBBLE)을 위해 제작한 16초 가로형 3D 제품 광고입니다. 캔 스플래시(유체 시뮬레이션) → 결로 물방울 굴절 매크로 → 탄산 속 과육 클로즈업 → 따르기 → 엔딩 키비주얼까지, 청량한 음료의 질감과 탄산감을 6컷 호흡으로 구성했습니다.',
      video: 'assets/video/pf37.mp4',
      poster: 'assets/img/pf37_cover.jpg',
      meta: {
        industry: '음료 · F&B (탄산 음료)',
        duration: 'Cycles 렌더 약 10시간 · 완성 540프레임',
        format: '16초 · 16:9 · 1920×1080 · 30fps',
        role: '모델링 · 유체 시뮬레이션 · 결로·굴절 셰이더 · 조명',
        deliverables: 'MP4 · 대표 스틸컷 4종'
      },
      story: {
        challenge: '탄산 음료 브랜드 유자버블의 이름과 맛을 16초 안에 한눈에 보여 주는 것. 캔 이름이 크게 읽히면서도 청량한 음료의 질감과 탄산감이 살아 있어야 했습니다.',
        approach: '캔이 물에 떨어지며 물보라와 유자·얼음이 튀어 오르는 스플래시로 시작해, 캔 표면의 결로 물방울이 빛을 굴절시키는 매크로, 탄산 기포 속 유자 과육 클로즈업, 잔에 따르는 물줄기, 기포가 올라오는 화면, 그리고 “톡, 유자 한 모금” 엔딩 키비주얼까지 6컷으로 이어지게 구성했습니다.',
        result: '블렌더 4.2 Cycles로 최종 540프레임을 약 10시간에 렌더해 16초 16:9 1920×1080 30fps MP4와 대표 스틸컷 4종을 납품 스펙으로 정리했습니다. 캔 이름과 문구가 또렷하게 읽히도록 엔딩 정물 구도를 잡았습니다.'
      },
      specs: [
        ['제작 방식', '블렌더 4.2 Cycles · 유체 시뮬레이션 · 결로 물방울 5천여 개 · 30fps'],
        ['기간', 'Cycles 렌더 약 10시간 (540프레임 · 프레임당 평균 약 66초)'],
        ['납품 스펙', '16초 · 16:9 1920×1080 · 30fps MP4 · 대표 스틸컷 4종'],
        ['표기', '크로노프 (Chronov) 포트폴리오']
      ],
      tags: ['음료', 'F&B', '탄산 음료', '제품 광고', '16:9', '16초', '블렌더 Cycles'],
      imgs: [
        ['assets/img/pf37_cover.jpg', '톡, 유자 한 모금 문구와 함께 놓인 유자버블 캔·잔·유자 엔딩 키비주얼'],
        ['assets/img/pf37_splash.jpg', '파란 배경 위에서 유자버블 캔이 물보라와 함께 튀어 오르는 3D 스플래시 컷'],
        ['assets/img/pf37_droplet.jpg', '유자버블 캔 표면의 결로 물방울이 글자를 굴절시키는 매크로 3D 컷'],
        ['assets/img/pf37_citrus.jpg', '탄산 기포 속 유자 과육 단면이 떠 있는 클로즈업 3D 컷'],
        ['assets/img/pf37_pour.jpg', '유자버블 캔에서 잔으로 음료가 따르는 3D 컷']
      ]
    },
    pf36: {
      code: 'PF36',
      cat: '4모드 LED · 뷰티 디바이스',
      title: '빛결 BITGYEOL D4 — 4모드 LED 뷰티 디바이스',
      product: 'BITGYEOL D4 · 4-MODE LED BEAUTY DEVICE',
      desc: '금속 브러시드 헤드의 기기가 피부에 닿는 순간부터 시작해, 4핀 LED가 골드 빛으로 각질층 → 표피 → 진피 세포를 파고들고 섬유 초매크로로 이어집니다. 이어서 로즈 스윕과 쿨블루 매크로, 네 빛(골드·로즈·쿨블루·화이트)을 나란히 놓은 4분할 비교, 바닥에 네 빛깔이 번지는 거치대 엔딩까지 — 17.5초로 “한 대로, 네 가지 빛”을 보여 주는 4모드 LED 뷰티 디바이스 광고입니다.',
      video: 'assets/video/pf36.mp4',
      poster: 'assets/img/pf36_cover.jpg',
      meta: {
        industry: '뷰티 · 홈케어 디바이스 (LED)',
        duration: '작업 약 1일 · 2판 확정 (2026-12-30)',
        format: '17.5초 · 16:9 · 1920×1080 · 30fps',
        role: '모델링 · 4핀 LED 조명 · 피부 단면·섬유 애니메이션 · 사운드',
        deliverables: 'MP4 (2판) · 대표 스틸컷 3종'
      },
      story: {
        challenge: '한 대에 4가지 LED 모드가 들어간 뷰티 디바이스의 차이를, 설명 문구 없이 17.5초 영상 하나로 한눈에 보이게 하는 것.',
        approach: '헤드의 4핀 LED가 피부에 닿아 빛줄기가 각질층 → 표피 → 진피 세포로 파고드는 단면을 먼저 보여 주고, 섬유 초매크로로 시점을 바꿨습니다. 골드 → 로즈 → 쿨블루 모드를 색온도와 빛의 움직임으로 구분하고, 네 빛을 4분할 화면에서 나란히 비교한 뒤 거치대 히어로로 마무리했습니다.',
        result: '2판 확정한 17.5초 16:9 1920×1080 30fps MP4와 대표 스틸컷 3종을 납품 스펙으로 정리했습니다. 2판에서는 섬유 질감과 모드별 색 구분을 다듬고 장면 전환마다 0.4초 겹침으로 이어지게 했습니다.'
      },
      specs: [
        ['제작 방식', '블렌더 Cycles · 4핀 LED 포인트 라이트 · 피부 단면·세포·섬유 셰이더 · 30fps'],
        ['기간', '작업 약 1일 · 2판 확정 (2026-12-30)'],
        ['납품 스펙', '17.5초 · 16:9 1920×1080 · 30fps MP4 · 대표 스틸컷 3종'],
        ['참고 가격대', '399,000원~ (DELUXE 기준)']
      ],
      tags: ['뷰티 디바이스', '4모드 LED', '피부 단면', '16:9', '17.5초', '블렌더 Cycles'],
      imgs: [
        ['assets/img/pf36_cover.jpg', '빛결 BITGYEOL D4 헤드의 4핀 LED에서 골드 빛줄기가 피부 세포층으로 들어가는 3D 컷'],
        ['assets/img/pf36_b.jpg', '금속 브러시드 헤드와 4색 LED 핀이 빛나는 빛결 BITGYEOL D4 거치대 히어로 컷'],
        ['assets/img/pf36_c.jpg', '골드·로즈·쿨블루·화이트 4가지 모드를 4분할로 비교한 빛결 BITGYEOL D4 3D 컷']
      ]
    },
    pf31: {
      code: 'PF31',
      cat: '제품 히어로 · 시네마틱',
      title: '울림 ULLIM H1 — 무선 헤드폰 시네마틱 히어로',
      product: 'ULLIM H1 · WIRELESS HEADPHONE',
      desc: '빛줄기 실루엣으로 시작해 그릴 · 가죽 박음질 · 힌지 매크로 3컷, 소리 고리가 감기는 둘레 카메라, 로고 끝 카드까지 이어지는 12초 제품 광고입니다. 촬영과 모델 없이 제품 사진만으로 만들었습니다.',
      video: 'assets/video/pf31.mp4',
      poster: 'assets/img/work_pf31.jpg',
      meta: {
        industry: '오디오 · 소형가전 (헤드폰)',
        duration: '작업 4일 · 렌더 약 4시간',
        format: '12초 · 16:9 · 1920×1080 · 24fps',
        role: '모델링 · 재질 · 조명 · 애니메이션 · 자체 사운드',
        deliverables: 'MP4 · 대표 스틸컷 2종'
      },
      story: {
        challenge: '촬영과 모델 섭외 없이 제품 사진만으로 무선 헤드폰의 소재감과 음향 이미지를 12초 안에 보여 주는 것.',
        approach: '빛줄기 실루엣으로 시작해 그릴·가죽 박음질·힌지 매크로 3컷을 배치하고, 소리 고리가 감기는 둘레 카메라로 “소리를 보여 주다”를 시각화했습니다.',
        result: '블렌더 4.2 Cycles로 렌더한 12초 16:9 제품 히어로 MP4와 대표 스틸컷 2종, 자체 합성 음악 sonic을 납품 구성으로 정리했습니다.'
      },
      specs: [
        ['제작 방식', '블렌더 4.2 Cycles · 코드 기반 모델링·재질·조명 · 자체 합성 음악 sonic'],
        ['기간', '작업 4일 (STANDARD 기준) · Cycles 렌더 약 4시간'],
        ['납품 스펙', '12초 · 16:9 1920×1080 · 24fps MP4 · 대표 스틸컷 2종'],
        ['참고 가격대', '399,000원~ (DELUXE 기준)']
      ],
      tags: ['제품 히어로', '시네마틱', '16:9', '12초', '블렌더 Cycles', '자체 음악'],
      imgs: [
        ['assets/img/work_pf31.jpg', '무선 헤드폰 울림 ULLIM H1 3D 히어로 컷'],
        ['assets/img/work_pf31_b.jpg', '울림 ULLIM H1 이어컵 그릴과 골드 링 매크로 컷']
      ]
    },
    pf33: {
      code: 'PF33',
      cat: '뷰티 히어로 · 앰플',
      title: '소담빛 골든듀 — 앰플 뷰티 히어로',
      product: 'SODAMBIT Golden Dew Ampoule',
      desc: '스포이드 끝에서 맺힌 금빛 방울의 매크로에서 물 위 슬로 스플래시(물기둥 · 왕관 방울 · 물결)로 이어지고, 카메라가 빠지며 병 둘레를 돌고 띠 빛이 스칩니다. 복숭아빛 배경과 잎 그림자까지 빛 온도를 설계한 8초 뷰티 컷입니다.',
      video: 'assets/video/pf33.mp4',
      poster: 'assets/img/work_pf33.jpg',
      meta: {
        industry: '뷰티 · 스킨케어 (앰플)',
        duration: '작업 4일 · 렌더 약 1시간 40분',
        format: '8초 · 16:9 · 1920×1080 · 24fps',
        role: '모델링 · 액체·물결 · 조명 · 애니메이션 · 자체 사운드',
        deliverables: 'MP4 · 대표 스틸컷 3종'
      },
      story: {
        challenge: '금빛 앰플의 고급스러운 질감과 ‘골든듀’라는 이름을 8초 뷰티 컷에 담는 것.',
        approach: '스포이드 끝 금빛 방울 매크로에서 물 위 슬로 스플래시로 이어지고, 카메라가 빠지며 병 둘레를 돌도록 구성했습니다. 복숭아빛 배경과 잎 그림자까지 빛 온도를 설계했습니다.',
        result: '8초 16:9 뷰티 히어로 MP4와 대표 스틸컷 3종을 납품 스펙으로 정리했습니다.'
      },
      specs: [
        ['제작 방식', '블렌더 4.2 Cycles · 금빛 앰플 모델링·액체·물결 · 자체 합성 음악 amber'],
        ['기간', '작업 4일 (STANDARD 기준) · Cycles 렌더 약 1시간 40분'],
        ['납품 스펙', '8초 · 16:9 1920×1080 · 24fps MP4 · 대표 스틸컷 3종'],
        ['참고 가격대', '399,000원~ (DELUXE 기준)']
      ],
      tags: ['뷰티 히어로', '앰플', '스플래시', '16:9', '8초', '블렌더 Cycles'],
      imgs: [
        ['assets/img/work_pf33.jpg', '복숭아빛 배경 위 소담빛 골든듀 앰플 3D 뷰티 히어로 컷'],
        ['assets/img/work_pf33_b.jpg', '금빛 앰플 방울이 물 위에서 튀어 오르는 슬로 스플래시 3D 컷']
      ]
    },
    pf34: {
      code: 'PF34',
      cat: '뷰티 세럼 광고',
      title: '라온결 하이드라 레이어 — 세럼 광고 컷',
      product: 'RAONGYEOL Hydra Layer Serum',
      desc: '어두운 무대에서 띠 빛에 드러나는 세럼 병 → 스포이드 끝 방울 매크로 → 투명한 물 층 3장을 지나 떨어지는 방울과 왕관 튐 → 카메라가 물러나며 입체 금속 글자 끝 화면. 3판으로 다듬은 최종 컷입니다.',
      video: 'assets/video/pf34.mp4',
      poster: 'assets/img/work_pf34.jpg',
      meta: {
        industry: '뷰티 · 스킨케어 (세럼)',
        duration: '작업 7일 · 3판 수정',
        format: '12초 · 16:9 · 1920×1080 · 24fps',
        role: '모델링 · 물 층 시뮬레이션 · 입체 타이포 · 조명 · 자체 사운드',
        deliverables: 'MP4 (3판 최종) · 대표 스틸컷 3종'
      },
      story: {
        challenge: '세럼의 ‘수분 층’을 이름값대로 보여 주는 것. 1·2판 피드백을 반영해 물 층의 두께와 방울의 위치를 다시 잡아야 했습니다.',
        approach: '물 층을 2장에서 3장으로 늘리고 방울이 층을 지나며 왕관처럼 튀는 순간을 Cycles로 다시 계산했습니다. 3판에서는 입체 금속 글자와 색 온도를 더했습니다.',
        result: '3판을 거쳐 확정한 12초 세럼 광고 MP4와 대표 스틸컷 3종. 수정은 장면 시간과 바꿀 내용을 기준으로 정확히 반영했습니다.'
      },
      specs: [
        ['제작 방식', '블렌더 4.2 Cycles (3판 최종) · 24fps · 자체 합성 음악 noir'],
        ['기간', '작업 7일 (DELUXE 기준) · Cycles 렌더 약 3시간 50분'],
        ['납품 스펙', '12초 · 16:9 1920×1080 · 24fps MP4 · 대표 스틸컷 3종'],
        ['참고 가격대', '399,000원~ (DELUXE 기준)']
      ],
      tags: ['뷰티 세럼', '하이드라 레이어', '16:9', '12초', '블렌더 Cycles', '입체 금속 글자'],
      imgs: [
        ['assets/img/work_pf34.jpg', '어두운 무대 위 라온결 하이드라 레이어 세럼 병과 투명한 물 층 3장 3D 컷'],
        ['assets/img/work_pf34_b.jpg', '세럼 한 방울이 물 층을 지나는 순간의 매크로 3D 컷']
      ]
    },
    pf35: {
      code: 'PF35',
      cat: '자연 무대 · 향수',
      title: '온숲 모스아일 — 자연 무대 향수 컷',
      product: 'ONSOOP Moss Isle Eau de Parfum',
      desc: '구름 바다 위 떠 있는 바위섬으로 다가가 풀숲 높이 매크로(앞 들꽃 → 병으로 초점 이동, 웅덩이에 떨어지는 물방울)로 이어지고, 천천히 병 둘레를 돕니다. 낮은 노을 역광과 바위·이끼·하늘로 꾸민 12초 향수 광고입니다.',
      video: 'assets/video/pf35.mp4',
      poster: 'assets/img/work_pf35.jpg',
      meta: {
        industry: '뷰티 · 프래그런스 (향수)',
        duration: '작업 7일 · 렌더 약 4시간',
        format: '12초 · 16:9 · 1920×1080 · 24fps',
        role: '자연 무대 세팅 · 모델링 · 조명 · 애니메이션 · 자체 사운드',
        deliverables: 'MP4 · 대표 스틸컷 3종'
      },
      story: {
        challenge: '향수의 이름 ‘모스아일’을 자연 풍경의 무대로 설명하는 12초 제품 컷이 필요했습니다.',
        approach: '구름 바다 위 바위섬 → 풀숲 높이 매크로 → 노을 역광 둘레 카메라 순서로 카메라를 설계하고, 바위·이끼·들꽃·하늘을 배치해 낮은 노을빛을 만들었습니다.',
        result: '12초 16:9 향수 광고 MP4와 대표 스틸컷 3종을 납품 구성으로 정리했습니다.'
      },
      specs: [
        ['제작 방식', '블렌더 4.2 Cycles · 자연 무대(바위·이끼·하늘 Poly Haven CC0) · 자체 합성 음악 isle'],
        ['기간', '작업 7일 (DELUXE 기준) · Cycles 렌더 약 4시간'],
        ['납품 스펙', '12초 · 16:9 1920×1080 · 24fps MP4 · 대표 스틸컷 3종'],
        ['참고 가격대', '399,000원~ (DELUXE 기준)']
      ],
      tags: ['향수', '자연 무대', '노을 역광', '16:9', '12초', '블렌더 Cycles'],
      imgs: [
        ['assets/img/work_pf35.jpg', '구름 바다 위 바위섬과 이끼·들꽃 위에 놓인 온숲 모스아일 향수 3D 컷'],
        ['assets/img/work_pf35_b.jpg', '들꽃과 웅덩이 옆 온숲 모스아일 향수 병 매크로 3D 컷']
      ]
    },
    pf30: {
      code: 'PF30',
      cat: '구조 분해 · 작동 원리',
      title: '말끔 C1 — 무선청소기 사이클론 흡입 구조 분해',
      product: 'MALKEUM C1 Cordless Vacuum',
      desc: '바닥 먼지 → 헤드 흡입 → 투명 몸통 회전 → 앞쪽 절반을 절개해 공기와 먼지의 길을 이름표로 설명 → 6개 부품 분해도 → 표준·강력 모드 → 히어로 컷. “먼지는 돌고, 공기는 빠지고”라는 작동 원리를 20초로 풀었습니다.',
      video: 'assets/video/pf30.mp4',
      poster: 'assets/img/work_pf30.jpg',
      meta: {
        industry: '소형가전 (무선청소기)',
        duration: '작업 7일',
        format: '20초 · 16:9 + 15초 · 9:16 · 30fps',
        role: '모델링 · 절개·분해 애니메이션 · 이름표 그래픽 · 자체 사운드',
        deliverables: 'MP4 (16:9 · 9:16) · 대표 스틸컷 3종'
      },
      story: {
        challenge: '눈에 보이지 않는 사이클론 흡입 원리를 20초 안에 이해되게 설명하는 것.',
        approach: '바닥 먼지 → 헤드 흡입 → 몸통 절개 → 공기와 먼지의 길을 이름표로 표시 → 6개 부품 분해도 → 표준·강력 모드 → 히어로 컷 순서로 구성했습니다.',
        result: '20초 16:9 본편과 15초 9:16 버전, 대표 스틸컷 3종을 납품했습니다.'
      },
      specs: [
        ['제작 방식', '블렌더 + 실시간 3D · 30fps · 자체 합성 음악 cyclone'],
        ['기간', '작업 7일 (DELUXE 기준) · 15초 9:16 버전 별도 제작'],
        ['납품 스펙', '20초 · 16:9 1920×1080 · MP4 · 대표 스틸컷 3종 (15초 9:16 포함)'],
        ['참고 가격대', '799,000원~ (PREMIUM 기준)']
      ],
      tags: ['구조 분해', '작동 원리', '소형가전', '16:9', '20초', '블렌더 3D'],
      imgs: [
        ['assets/img/work_pf30.jpg', '무선청소기 말끔 C1의 6개 부품이 분해되어 나열된 3D 분해도'],
        ['assets/img/work_pf30_b.jpg', '무선청소기 말끔 C1 몸통을 절개해 공기와 먼지 흐름을 보여 주는 3D 컷']
      ]
    },
    pf29: {
      code: 'PF29',
      cat: '상세페이지 GIF · 루프',
      title: '여울 UV 패치 — 3층 차단 구조 7초 루프',
      product: 'YEOUL UV Defense Patch',
      desc: '피부 위로 3층(밀착 젤 · UV 차단 코어 · 에어메쉬) 패치가 내려앉고, 금빛 햇빛 리본은 위로 반사되며 보라 UV 입자는 코어에서 사라집니다. 메쉬 구멍으로 공기와 수분이 올라오는 7초 반복 루프 — 상세페이지용 GIF와 1:1 영상으로 제작했습니다. 효능·수치 문구는 넣지 않았습니다.',
      video: 'assets/video/pf29.mp4',
      poster: 'assets/img/work_pf29.jpg',
      meta: {
        industry: '뷰티 · 스킨케어 (UV 패치)',
        duration: '작업 4일',
        format: '7초 루프 · 1:1 + 16:9 · 상세페이지 GIF',
        role: '모델링 · 3층 구조 · 입자 애니메이션 · 자체 사운드',
        deliverables: '1:1 루프 MP4 · 16:9 MP4 · GIF 860×860'
      },
      story: {
        challenge: '3층 차단 구조를 상세페이지에 반복 재생해도 어색하지 않은 7초 GIF·루프로 보여 주는 것.',
        approach: '피부 위로 3층 패치가 내려앉고 금빛 햇빛 리본은 반사, 보라 UV 입자는 코어에서 사라지게 했습니다. 메쉬 구멍으로 공기와 수분이 올라오는 흐름을 넣고 효능·수치 문구는 넣지 않았습니다.',
        result: '1:1 루프 MP4, 16:9 버전, 상세페이지 GIF(860×860 · 8fps · 2.8MB)와 대표 스틸컷을 납품 스펙으로 정리했습니다.'
      },
      specs: [
        ['제작 방식', '블렌더 + 실시간 3D · 1:1 반복 루프 · 자체 합성 음악 sunveil'],
        ['기간', '작업 4일 (STANDARD 기준)'],
        ['납품 스펙', '7초 루프 · 1:1 1080×1080 MP4 · 16:9 버전 · 상세페이지 GIF 860×860 (8fps, 2.8MB)'],
        ['참고 가격대', '199,000원~ (GIF 옵션 포함 시 상담)']
      ],
      tags: ['상세페이지 GIF', '뷰티 디바이스', '1:1 루프', '7초', '블렌더 3D', '수치 없음'],
      imgs: [
        ['assets/img/work_pf29.jpg', '피부 위에 놓인 여울 UV 디펜스 패치에 금빛 햇빛이 반사되는 3D 컷']
      ]
    }
  };

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  /* ---------- Header / to-top ---------- */
  var header = $('#siteHeader');
  var toTop = $('#toTop');
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle('scrolled', y > 24);
    if (toTop) toTop.classList.toggle('show', y > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = $('#menuBtn');
  function closeMenu() {
    document.body.classList.remove('menu-open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  $$('.mobile-panel a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  window.addEventListener('resize', function () { if (window.innerWidth > 880) closeMenu(); });

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          revObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { revObs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Count-up numbers + A/B bar charts (Why 3D) ---------- */
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function fmtNum(v, dec) {
    return Number(v).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }
  function countText(el, v) {
    var dec = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var pre = el.getAttribute('data-prefix') || '';
    var suf = el.getAttribute('data-suffix') || '';
    return pre + fmtNum(v, dec) + suf;
  }
  function runCount(el) {
    var from = parseFloat(el.getAttribute('data-from') || '0');
    var to = parseFloat(el.getAttribute('data-to'));
    if (isNaN(to)) return;
    var dur = parseInt(el.getAttribute('data-dur') || '1400', 10);
    var t0 = null;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = countText(el, from + (to - from) * e);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = countText(el, to);
    }
    requestAnimationFrame(step);
  }
  var abStats = $$('.ab-stat[data-ab]');
  if (abStats.length) {
    if (!reduceMotion) {
      abStats.forEach(function (stat) {
        stat.querySelectorAll('[data-count]').forEach(function (el) {
          el.textContent = countText(el, parseFloat(el.getAttribute('data-from') || '0'));
        });
      });
    }
    if ('IntersectionObserver' in window && !reduceMotion) {
      var abObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          var stat = e.target;
          stat.classList.add('in');
          stat.querySelectorAll('[data-count]').forEach(function (el) {
            if (el.getAttribute('data-counted') === '1') return;
            el.setAttribute('data-counted', '1');
            runCount(el);
          });
          abObs.unobserve(stat);
        });
      }, { threshold: 0.4 });
      abStats.forEach(function (stat) { abObs.observe(stat); });
    } else {
      abStats.forEach(function (stat) {
        stat.classList.add('in');
        stat.querySelectorAll('[data-count]').forEach(function (el) {
          el.textContent = countText(el, parseFloat(el.getAttribute('data-to')));
        });
      });
    }
  }

  /* ---------- Versus rows: sequential focus highlight on scroll ---------- */
  var vsRows = $$('.v6-row');
  if (vsRows.length && 'IntersectionObserver' in window) {
    var vsObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        e.target.classList.toggle('is-focus', e.isIntersecting);
      });
    }, { rootMargin: '-42% 0px -42% 0px', threshold: 0 });
    vsRows.forEach(function (row) { vsObs.observe(row); });
  }

  /* ---------- Active nav ---------- */
  var navLinks = $$('[data-nav]');
  var sections = ['portfolio', 'why3d', 'services', 'process', 'contact'].map(function (id) { return document.getElementById(id); }).filter(Boolean);
  function setActive(id) {
    navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-nav') === id); });
  }
  if (sections.length) {
    var updateActive = function () {
      var mid = window.innerHeight * 0.5;
      var active = '';
      sections.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) active = s.id;
      });
      if (!active) {
        var bestD = Infinity;
        sections.forEach(function (s) {
          var r = s.getBoundingClientRect();
          var d = r.top > mid ? r.top - mid : (r.bottom < mid ? mid - r.bottom : 0);
          if (d < bestD) { bestD = d; active = s.id; }
        });
      }
      if (active) setActive(active);
    };
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    updateActive();
  }

  /* ---------- Toast ---------- */
  var toast = $('#toast');
  var toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 1900);
  }

  /* ---------- Copy helpers ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }
  function flashBtn(btn, label) {
    if (!btn) return;
    if (!btn.dataset.label) btn.dataset.label = btn.textContent.trim();
    btn.textContent = label || '복사됨 ✓';
    btn.classList.add('copied');
    setTimeout(function () {
      btn.textContent = btn.dataset.label;
      btn.classList.remove('copied');
    }, 1800);
  }

  var copyEmail = $('#copyEmail');
  if (copyEmail) {
    copyEmail.addEventListener('click', function () {
      var email = ($('#emailText') || {}).textContent || '';
      copyText(email.trim()).then(function () {
        flashBtn(copyEmail);
        showToast('이메일 주소를 복사했습니다 · ' + email.trim());
      });
    });
  }
  var copyTpl = $('#copyTpl');
  if (copyTpl) {
    copyTpl.addEventListener('click', function () {
      var tpl = ($('#tplText') || {}).textContent || '';
      copyText(tpl.trim()).then(function () {
        flashBtn(copyTpl);
        showToast('문의 템플릿을 복사했습니다');
      });
    });
  }

  /* ---------- Hero background video (pf31 무음 루프) ---------- */
  var heroVideo = $('#heroVideo');
  if (heroVideo) {
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      heroVideo.pause();
      heroVideo.removeAttribute('autoplay');
      heroVideo.style.display = 'none';
    } else {
      var markHeroReady = function () { heroVideo.classList.add('is-ready'); };
      if (heroVideo.readyState >= 2) markHeroReady();
      heroVideo.addEventListener('loadeddata', markHeroReady);
      heroVideo.addEventListener('playing', markHeroReady);
      heroVideo.addEventListener('error', function () { heroVideo.classList.remove('is-ready'); });
      var tryHeroPlay = function () {
        if (document.hidden) return;
        var pr = heroVideo.play();
        if (pr && pr.catch) pr.catch(function () { /* 재생 불가 시 스틸(poster)이 그대로 보임 */ });
      };
      tryHeroPlay();
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) heroVideo.pause(); else tryHeroPlay();
      });
    }
  }

  /* ---------- Work filters (전체 · 뷰티·향수 · 소형가전·디바이스 · 상세페이지 GIF) ---------- */
  var filterChips = $$('.filter-chip');
  var workCards = $$('.work-card');
  var countLine = $('#worksCountLine');
  var filterTimer = null;
  function applyFilter(key) {
    filterChips.forEach(function (chip) {
      var on = chip.getAttribute('data-filter') === key;
      chip.classList.toggle('active', on);
      chip.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    workCards.forEach(function (c) { c.classList.add('is-filtering-out'); });
    clearTimeout(filterTimer);
    filterTimer = setTimeout(function () {
      var shown = 0;
      workCards.forEach(function (c) {
        var cats = (c.getAttribute('data-cat') || '').split(/\s+/);
        var match = key === 'all' || cats.indexOf(key) > -1;
        c.classList.remove('is-filtering-out', 'filter-enter');
        if (match) {
          c.hidden = false;
          void c.offsetWidth;
          c.style.setProperty('--fd', (shown * 60) + 'ms');
          c.classList.add('filter-enter', 'in');
          shown++;
        } else {
          c.hidden = true;
        }
      });
      if (countLine) countLine.textContent = shown + ' WORKS · CLICK TO VIEW';
    }, 190);
  }
  filterChips.forEach(function (chip) {
    chip.addEventListener('click', function () { applyFilter(chip.getAttribute('data-filter')); });
  });

  /* ---------- Work card hover preview (데스크톱 포인터만 · 모바일은 모달에서 재생) ---------- */
  var hoverable = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (hoverable) {
    workCards.forEach(function (card) {
      var v = $('.work-video', card);
      if (!v) return;
      var startPreview = function () {
        var src = v.getAttribute('data-src');
        if (src && v.getAttribute('src') !== src) v.src = src;
        v.muted = true;
        var pr = v.play();
        if (pr && pr.then) pr.then(function () { v.classList.add('show'); }).catch(function () {});
        else v.classList.add('show');
      };
      var stopPreview = function () {
        v.pause();
        try { v.currentTime = 0; } catch (e) {}
        v.classList.remove('show');
      };
      card.addEventListener('pointerenter', startPreview);
      card.addEventListener('pointerleave', stopPreview);
      card.addEventListener('focus', startPreview);
      card.addEventListener('blur', stopPreview);
      card.addEventListener('click', stopPreview);
    });
  }


  /* ---------- Work modal ---------- */
  var modal = $('#workModal');
  var modalMain = $('#modalMain');
  var modalVideo = $('#modalVideo');
  var modalThumbs = $('#modalThumbs');
  var modalCode = $('#modalCode');
  var modalCat = $('#modalCat');
  var modalTitle = $('#modalTitle');
  var modalProduct = $('#modalProduct');
  var modalDesc = $('#modalDesc');
  var modalMeta = $('#modalMeta');
  var modalStory = $('#modalStory');
  var modalSpecs = $('#modalSpecs');
  var modalTags = $('#modalTags');
  var modalCta = $('#modalCta');
  var lastFocus = null;
  var currentWork = null;

  var META_ROWS = [
    ['industry', '산업'],
    ['duration', '제작기간'],
    ['format', '포맷'],
    ['role', '역할'],
    ['deliverables', '납품물']
  ];
  var STORY_ROWS = [
    ['challenge', '01', '과제', 'Challenge'],
    ['approach', '02', '접근', 'Approach'],
    ['result', '03', '결과', 'Deliverables']
  ];

  function setThumbActive(btn) {
    $$('.modal-thumb', modalThumbs).forEach(function (x) { x.classList.remove('active'); });
    if (btn) btn.classList.add('active');
  }

  function showModalVideo() {
    if (!modalVideo || !currentWork || !currentWork.video) return;
    modalMain.hidden = true;
    modalVideo.hidden = false;
    modalVideo.poster = currentWork.poster || currentWork.imgs[0][0];
    if (modalVideo.getAttribute('src') !== currentWork.video) {
      modalVideo.src = currentWork.video;
    }
    modalVideo.muted = true;
    var pr = modalVideo.play();
    if (pr && pr.catch) pr.catch(function () { /* 자동재생 불가 시 poster 유지 */ });
  }

  function showModalStill(src, alt) {
    if (modalVideo) { modalVideo.pause(); modalVideo.hidden = true; }
    modalMain.hidden = false;
    modalMain.src = src;
    modalMain.alt = alt || '';
  }

  function openWork(key) {
    var w = WORKS[key];
    if (!w || !modal) return;
    currentWork = w;
    lastFocus = document.activeElement;

    modalCode.textContent = w.code;
    modalCat.textContent = w.cat;
    modalTitle.textContent = w.title;
    modalProduct.textContent = w.product;
    modalDesc.textContent = w.desc;

    /* Panoply식 메타 바 — 산업 · 제작기간 · 포맷 · 역할 · 납품물 */
    modalMeta.innerHTML = '';
    if (w.meta) {
      META_ROWS.forEach(function (row) {
        var cell = document.createElement('div');
        cell.className = 'meta-cell';
        var k = document.createElement('span');
        k.className = 'meta-k';
        k.textContent = row[1];
        var v = document.createElement('span');
        v.className = 'meta-v';
        v.textContent = w.meta[row[0]] || '—';
        cell.appendChild(k); cell.appendChild(v);
        modalMeta.appendChild(cell);
      });
    }

    /* 01 과제 → 02 접근 → 03 결과 */
    modalStory.innerHTML = '';
    if (w.story) {
      STORY_ROWS.forEach(function (row) {
        var li = document.createElement('li');
        li.className = 'story-item';
        var head = document.createElement('div');
        head.className = 'story-head';
        var no = document.createElement('span');
        no.className = 'story-no';
        no.textContent = row[1];
        var lbl = document.createElement('b');
        lbl.className = 'story-label';
        lbl.textContent = row[2];
        var en = document.createElement('em');
        en.className = 'story-en';
        en.textContent = row[3];
        head.appendChild(no); head.appendChild(lbl); head.appendChild(en);
        var p = document.createElement('p');
        p.className = 'story-text';
        p.textContent = w.story[row[0]] || '';
        li.appendChild(head); li.appendChild(p);
        modalStory.appendChild(li);
      });
    }

    modalSpecs.innerHTML = '';
    w.specs.forEach(function (row) {
      var div = document.createElement('div');
      var dt = document.createElement('dt');
      var dd = document.createElement('dd');
      dt.textContent = row[0];
      dd.textContent = row[1];
      div.appendChild(dt); div.appendChild(dd);
      modalSpecs.appendChild(div);
    });

    modalTags.innerHTML = '';
    w.tags.forEach(function (t) {
      var sp = document.createElement('span');
      sp.textContent = t;
      modalTags.appendChild(sp);
    });

    /* 썸네일: [영상] → 스틸 이미지들 */
    modalThumbs.innerHTML = '';
    if (w.video) {
      var vb = document.createElement('button');
      vb.type = 'button';
      vb.className = 'modal-thumb video-thumb active';
      vb.setAttribute('aria-label', '작품 영상 재생 보기');
      var vi = document.createElement('img');
      vi.src = w.poster || w.imgs[0][0];
      vi.alt = w.title + ' 영상 포스터';
      var vp = document.createElement('span');
      vp.className = 'thumb-play';
      vp.setAttribute('aria-hidden', 'true');
      vb.appendChild(vi); vb.appendChild(vp);
      vb.addEventListener('click', function () { setThumbActive(vb); showModalVideo(); });
      modalThumbs.appendChild(vb);
    }
    w.imgs.forEach(function (img, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'modal-thumb' + (!w.video && i === 0 ? ' active' : '');
      b.setAttribute('aria-label', '이미지 ' + (i + 1) + ' 보기');
      var im = document.createElement('img');
      im.src = img[0];
      im.alt = img[1];
      b.appendChild(im);
      b.addEventListener('click', function () {
        setThumbActive(b);
        showModalStill(img[0], img[1]);
      });
      modalThumbs.appendChild(b);
    });
    modalThumbs.style.display = modalThumbs.children.length < 2 ? 'none' : '';

    /* 기본 재생: 영상이 있으면 영상부터, 없으면 첫 스틸 */
    if (w.video) {
      showModalVideo();
    } else {
      showModalStill(w.imgs[0][0], w.imgs[0][1]);
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    var closeBtn = $('.modal-close', modal);
    if (closeBtn) closeBtn.focus();
  }

  function closeWork() {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (modalVideo) {
      modalVideo.pause();
      modalVideo.removeAttribute('src');
      modalVideo.load();
      modalVideo.hidden = false;
    }
    if (modalMain) modalMain.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (modalVideo) {
    modalVideo.addEventListener('error', function () {
      if (modal && modal.classList.contains('open') && currentWork) {
        showModalStill(currentWork.poster || currentWork.imgs[0][0], currentWork.title);
        var vt = $('.video-thumb', modalThumbs);
        if (vt) { setThumbActive(vt); }
      }
    });
  }

  $$('.work-card').forEach(function (card) {
    card.addEventListener('click', function () { openWork(card.getAttribute('data-work')); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openWork(card.getAttribute('data-work'));
      }
    });
  });
  $$('[data-close]', modal || document).forEach(function (el) {
    el.addEventListener('click', closeWork);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeWork(); closeMenu(); }
  });

  if (modalCta) {
    modalCta.addEventListener('click', function () {
      if (currentWork) {
        var tpl = $('#tplText');
        if (tpl) {
          var lines = tpl.textContent.split('\n');
          lines[4] = '5. 참고 스타일 : ' + currentWork.code + ' ' + currentWork.title.replace(/ —.*$/, '');
          tpl.textContent = lines.join('\n');
        }
        showToast(currentWork.code + ' 스타일을 문의 템플릿에 채웠습니다');
      }
      closeWork();
      var contact = document.getElementById('contact');
      if (contact) contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
})();
