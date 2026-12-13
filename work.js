// ============================================================================
// 이준희 포트폴리오 작품 상세 페이지 스크립트 (work.js)
// ============================================================================

(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const ASSET = './assets';
  const allWorks = [...data.featuredWorks, ...data.archiveWorks];
  const params = new URLSearchParams(window.location.search);
  const reqId = params.get('id') || allWorks[0].id;
  const currentIdx = Math.max(0, allWorks.findIndex((w) => w.id === reqId));
  const work = allWorks[currentIdx] || allWorks[0];

  // 작품별 상세 스펙 테이블 (기존 확정 원문 기반)
  const specFieldsMap = {
    'mv-patrol': [
      ['과제', '뮤직비디오 제작'],
      ['유형', '생성형 AI 애니메이션 뮤직비디오 (3D 스타일)'],
      ['길이', '약 3분'],
      ['로그라인', '잠든 주인을 지키는 두 강아지의 비밀 순찰'],
      ['기획 의도', '같은 집, 두 개의 시선 · 낮은 시점과 스케일로 만든 집 안의 모험 · 겁쟁이처럼 보이던 강아지들의 야간 순찰'],
      ['제작 포인트', '시점별 장면과 키프레임을 설계하고 음악 구간에 맞춰 샷을 편집'],
      ['담당 역할', '1인 제작 · 기획 · 스토리보드 · AI 디렉팅 (프롬프트 설계 · 샷 구성) · 편집 · 자막 · 색보정'],
      ['AI · 소스', '영상·이미지 — Seedance, Google Flow, Runway / 음악 — Suno'],
      ['후반작업', 'After Effects, Premiere Pro'],
      ['제작 기간', '2026.09 – 11']
    ],
    'dalcraig-18': [
      ['유형', '가상의 18년 숙성 하이랜드 싱글 몰트 위스키 브랜드 광고'],
      ['길이', '16초 · 9:16 · 1080 × 1920 · 24 fps'],
      ['슬로건', 'BORN FROM STONE. REFINED BY OAK.'],
      ['기획 의도', '하이랜드의 암석과 물, 오크와 앰버를 제품 공개로 잇는 질감 중심 연출'],
      ['제작 포인트', '제품 콘셉트 보드와 8컷 스토리보드를 바탕으로 광고 샷을 구성 · 사운드 및 내레이션 리마스터'],
      ['담당 역할', '1인 제작 · 기획 · 아트 디렉션 · 제품 디자인 · AI 영상 제작 · 사운드 · 편집'],
      ['AI · 소스', 'Seedance 2.5 — 제품 콘셉트와 스토리보드를 바탕으로 광고 샷 생성'],
      ['후반작업', 'Premiere Pro · FFmpeg — 편집 · 출력 규격과 엔딩 타이밍 확인']
    ],
    'gundam-sword-fight': [
      ['채널', '유튜브 지식 채널 [인포스낵]'],
      ['유형', '16:9 한국어 지식영상 (기획 · 검증 · 자동화 파이프라인)'],
      ['로그라인', '최첨단 미사일과 레이저 시대에, 미래 로봇 건담은 왜 아직도 칼싸움을 할까?'],
      ['기획 의도', '누구나 아는 SF 설정에 현실적·공학적 질문을 던져 초반 3초 훅과 시청 지속률을 확보'],
      ['제작 포인트', '주제 선정 → 대본·사실 검증 → 비교 이미지 생성 → 내레이션·자막 싱크 → 자동 합성 및 검수'],
      ['담당 역할', '1인 제작 · 주제 기획 · 대본 검증 · 제작 파이프라인 설계 · 편집 · 썸네일'],
      ['편집 · 자동화', 'Python · FFmpeg · 자체 영상검증도구 · Premiere Pro']
    ],
    'rain-heart': [
      ['과제', '캠페인 주제에 맞는 영상 제작'],
      ['주제', '자살예방 공익 캠페인'],
      ['유형', '공익 애니메이션 (3D 피규어 스타일)'],
      ['길이', '약 1분 35초'],
      ['로그라인', '고립은 장마로, 관심은 노란 우산으로'],
      ['기획 의도', '해결보다 동행 · 충고보다 공감 · 관심의 확산 · 직접 묘사 대신 장마와 투명화의 은유'],
      ['제작 포인트', '로토스코핑과 점진적 투명화 합성으로 인물의 존재감 변화 구현'],
      ['담당 역할', '1인 제작 · 기획 · 스토리보드 · AI 디렉팅 · BGM 제작 · 사운드 · 편집 · 색보정 · 로토스코핑 · 투명화 합성'],
      ['AI · 소스', '영상·이미지 — Google Flow, Midjourney / BGM — Suno / 스톡 효과음 활용'],
      ['후반작업', 'Premiere Pro (편집 · 사운드 · 색보정) / After Effects (로토스코핑 · 점진적 투명화 합성)']
    ],
    'cat-emoji': [
      ['유형', 'AI 캐릭터 트렌드 쇼츠 (9:16)'],
      ['로그라인', '이모지를 따라 하는 고양이, 마지막엔 예상 밖 반응'],
      ['기획 의도', '유튜브 숏폼 트렌드를 분석해 이모지 따라 하기 콘셉트를 기획하고, 고양이의 동작과 마지막 반전을 짧은 이야기로 구성'],
      ['제작 포인트', '이모지별 동작과 반응의 순서, 자막과 편집 타이밍을 설계'],
      ['담당 역할', '트렌드 분석 · 기획 · AI 영상 생성 구조 설계 · AI 지시를 통한 편집 및 완성'],
      ['영상 생성', 'Higgsfield'],
      ['편집 · 렌더링', 'HyperFrames · FFmpeg'],
      ['검수', '자체 영상검증도구']
    ],
    'arch-typo': [
      ['과제', '모션그래픽과 키네틱 타이포그래피'],
      ['유형', '키네틱 타이포그래피 영상'],
      ['길이', '약 35초'],
      ['콘셉트', '같은 노래, 가사 타이포 모션으로 다시 만든 버전'],
      ['본편과의 차이', '본편은 이야기·연출 중심, 이 영상은 타이포그래피·모션그래픽 중심'],
      ['제작 포인트', '가사의 표현을 타이포그래피와 모션그래픽으로 구현'],
      ['담당 역할', '1인 제작 · 타이포 · 모션그래픽'],
      ['AI · 소스', 'Seedance, Higgsfield'],
      ['후반작업', 'After Effects']
    ],
    'arch-ad': [
      ['과제', 'AI 활용 30초 광고 제작'],
      ['유형', '판타지 코미디 광고'],
      ['길이', '약 30초'],
      ['로그라인', '출근하고 패배하고 칼퇴를 꿈꾸는 던전 보스 드래곤'],
      ['슬로건', '보스도 출근하고, 패배하고, 칼퇴를 꿈꾼다.'],
      ['기획 의도', '보스 드래곤 × 직장인 공감 · 웅장한 판타지와 현실 일상의 대비 · 출근과 퇴근의 대칭 구성'],
      ['제작 포인트', '스토리보드와 샷 구성으로 출근과 퇴근의 대칭을 구현'],
      ['담당 역할', '1인 제작 · 기획 · 스토리보드 · AI 디렉팅 (프롬프트 설계 · 샷 구성) · 사운드 · 편집 · 색보정'],
      ['AI · 소스', '영상 — Google Flow 생성 / BGM — Suno 제작 / 효과음 — AI 영상 생성 시 포함된 음향 + Pixabay 일부'],
      ['후반작업', 'Premiere Pro (사운드 · 편집 · 색보정)'],
      ['사운드 소스', 'Suno · Google Flow · Pixabay']
    ],
    'arch-daily': [
      ['과제', '외부소재 활용 편집'],
      ['유형', '사운드 코미디 숏폼'],
      ['길이', '약 1분 45초'],
      ['로그라인', '평온한 주말 × 10000% 과장된 사운드'],
      ['기획 의도', '평온한 화면과 과격한 사운드의 대비 · 같은 행동, 다른 소리 · 완전한 정적으로 끝나는 엔딩'],
      ['제작 포인트', '컷 편집과 효과음 선택·믹싱으로 화면과 소리의 대비를 구성'],
      ['담당 역할', '1인 제작 · 기획 · 컷 편집 · 사운드 편집 (믹싱 · 보정)'],
      ['AI · 스톡 소스', '영상 — Google Flow 생성 + Pixabay 무료 영상 / 효과음 — Pixabay 무료 사운드 / BGM — Suno'],
      ['후반작업', 'Premiere Pro (컷 편집 · 믹싱 · 보정)'],
      ['소스 출처', 'Pixabay · Google Flow · Suno']
    ],
    'arch-asmr': [
      ['유형', '크리스탈 비주얼 × ASMR 트렌드 쇼츠 (9:16)'],
      ['기획 의도', '따뜻한 겨울 간식을 투명한 크리스탈 질감으로 비틀어 시각적 호기심과 바삭한 청각 쾌감을 결합'],
      ['제작 포인트', '컷별 크리스탈 질감 일관성 유지 및 절단 순간과 ASMR 효과음의 정밀 싱크'],
      ['담당 역할', '1인 제작 · 기획 · 프롬프트 설계 · AI 영상 생성 · 사운드 디자인 · 편집']
    ]
  };

  // 작품별 추가 제작과정·문서 데이터 (기존 공개 사이트 자산 그대로 연결)
  const extraProcess = {
    'mv-patrol': {
      title: '뮤직비디오 9단계 제작 과정 & 기획 문서',
      gallery: [
        { img: `${ASSET}/img/mv-process/web/01_planning_document.jpg`, label: '01 · 기획·가사 구상' },
        { img: `${ASSET}/img/mv-process/web/02_suno_music_generation.jpg`, label: '02 · Suno 음악 제작' },
        { img: `${ASSET}/img/mv-process/web/03_premiere_markers.jpg`, label: '03 · Premiere 구간 마커' },
        { img: `${ASSET}/img/mv-process/web/04_owol_character_sheet.jpg`, label: '04 · OWOL 캐릭터 시트' },
        { img: `${ASSET}/img/mv-process/web/05_storyboard.jpg`, label: '05 · 스토리보드 설계' },
        { img: `${ASSET}/img/mv-process/web/06_video_keyframes.jpg`, label: '06 · 생성 전 키프레임' },
        { img: `${ASSET}/img/mv-process/web/07_ai_video_generation.jpg`, label: '07 · AI 영상 생성' },
        { img: `${ASSET}/img/mv-process/web/08_premiere_edit_timeline.jpg`, label: '08 · Premiere 편집 타임라인' },
        { img: `${ASSET}/img/mv-process/web/09_after_effects_motion.jpg`, label: '09 · After Effects 후반작업' }
      ],
      docs: [
        { label: '기획서 PDF ↗', url: `${ASSET}/docs/work-1-plan.pdf` },
        { label: '비주얼 기획서 PDF ↗', url: `${ASSET}/docs/work-1-visual.pdf` },
        { label: '스토리보드 PDF ↗', url: `${ASSET}/docs/work-1-storyboard.pdf` },
        { label: '사운드 기획서 PDF ↗', url: `${ASSET}/docs/work-1-sound.pdf` }
      ]
    },
    'dalcraig-18': {
      title: 'DALCRAIG 18 · 콘셉트 보드 & 8컷 스토리보드',
      gallery: [
        { img: `${ASSET}/img/dalcraig-18-concept.webp`, label: '01 · 제품·보틀 콘셉트 보드' },
        { img: `${ASSET}/img/dalcraig-18-storyboard.webp`, label: '02 · 8컷 스토리보드' },
        { img: `${ASSET}/img/dalcraig-18.webp`, label: '03 · 최종 브랜드 키비주얼' }
      ],
      docs: []
    },
    'arch-typo': {
      title: '키네틱 타이포그래피 · 스토리보드 문서',
      gallery: [],
      docs: [{ label: '키네틱 스토리보드 PDF ↗', url: `${ASSET}/docs/work-1-kinetic-storyboard.pdf` }]
    },
    'arch-ad': {
      title: '크아아아앙 전설의 시작 · 스토리보드',
      gallery: [],
      docs: [{ label: '스토리보드 PDF ↗', url: `${ASSET}/docs/work-2-storyboard.pdf` }]
    },
    'arch-daily': {
      title: 'NORMAL WEEKEND · 스토리보드',
      gallery: [],
      docs: [{ label: '스토리보드 PDF ↗', url: `${ASSET}/docs/work-3-storyboard.pdf` }]
    },
    'rain-heart': {
      title: '마음의 장마 · 스토리보드',
      gallery: [],
      docs: [{ label: '스토리보드 PDF ↗', url: `${ASSET}/docs/work-4-storyboard.pdf` }]
    }
  };

  // 1. 실시간 KST 시계 + 문서 제목 및 상단 타임라인
  const krClock = document.getElementById('krClock');
  function updateClock() {
    if (!krClock) return;
    krClock.textContent = new Intl.DateTimeFormat('ko-KR', {
      timeZone: 'Asia/Seoul',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(new Date());
  }
  updateClock();
  setInterval(updateClock, 1000);

  document.title = `${work.title} | 이준희 JUNHEE LEE`;
  const tlCurrent = document.getElementById('detailTlCurrent');
  if (tlCurrent) tlCurrent.textContent = `${work.num} ${work.title}`;

  // 2. 좌측 사이드바 SELECTED WORKS ▾ 하위 메뉴 (01~09 전체 + 현재 작품 강조)
  const sideList = document.getElementById('detailSidebarList');
  const worksSubToggle = document.getElementById('worksSubToggle');
  if (sideList) {
    sideList.innerHTML = allWorks
      .map(
        (w) => `
        <li>
          <a href="work.html?id=${w.id}" class="${w.id === work.id ? 'is-current-sub' : ''}">
            <span>${w.num} ${w.title}</span>
            <span class="sub-arrow">${w.id === work.id ? '●' : '→'}</span>
          </a>
        </li>`
      )
      .join('');
  }
  if (worksSubToggle && sideList) {
    worksSubToggle.addEventListener('click', () => {
      const nextOpen = sideList.hidden;
      sideList.hidden = !nextOpen;
      worksSubToggle.setAttribute('aria-expanded', String(nextOpen));
    });
  }

  // 3. 01 SCREENING 렌더링
  document.getElementById('dMeta').textContent = `${work.num} / ${work.category}`;
  document.getElementById('dSpec').textContent = `${work.year} · ${work.spec || ''}`;
  document.getElementById('dTitle').textContent = work.title;
  document.getElementById('dSummary').textContent = work.summary || '';

  const yt = document.getElementById('dYoutube');
  const vid = document.getElementById('dVideo');
  const img = document.getElementById('dFallbackImg');
  if (work.youtubeId && yt) {
    yt.src = `https://www.youtube.com/embed/${work.youtubeId}?rel=0`;
    yt.hidden = false;
  } else if ((work.modalVideo || work.previewVideo) && vid) {
    vid.poster = work.thumb;
    vid.src = work.modalVideo || work.previewVideo;
    vid.hidden = false;
  } else if (img) {
    img.src = work.thumb;
    img.alt = work.title;
    img.hidden = false;
  }

  // 4. 02 THINKING (3단 사고력 + Before/After 비교 슬라이더)
  const thinkSec = document.getElementById('sec-thinking');
  if (work.whatIf) {
    document.getElementById('dWhatIf').textContent = work.whatIf;
    document.getElementById('dToolChoice').textContent = work.toolChoice;
    document.getElementById('dHumanEdit').textContent = work.humanEdit;
  } else if (thinkSec) {
    document.getElementById('dThinkingGrid').hidden = true;
    if (!work.compare) thinkSec.hidden = true;
  }

  // 4-1. 작품 상세 스펙 & 크레딧 표 렌더링
  const specFields = specFieldsMap[work.id];
  const specWrap = document.getElementById('dSpecWrap');
  const specTable = document.getElementById('dSpecTable');
  if (specFields && specWrap && specTable) {
    specWrap.hidden = false;
    specTable.innerHTML = specFields
      .map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`)
      .join('');
  }

  const compareBox = document.getElementById('dCompareBox');
  if (work.compare && compareBox) {
    compareBox.hidden = false;
    document.getElementById('dBeforeLabel').textContent = work.compare.beforeLabel;
    document.getElementById('dAfterLabel').textContent = work.compare.afterLabel;
    document.getElementById('dBeforeImg').src = work.compare.beforeImg;
    document.getElementById('dAfterImg').src = work.compare.afterImg;
    const range = document.getElementById('dCompareRange');
    const beforeLayer = document.getElementById('dBeforeLayer');
    const divider = document.getElementById('dDivider');
    range.addEventListener('input', (e) => {
      const pct = Math.max(0, Math.min(100, Number(e.target.value)));
      beforeLayer.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      divider.style.left = `${pct}%`;
    });
  }

  // 5. 03 PROCESS & DOCS
  const proc = extraProcess[work.id];
  const procSec = document.getElementById('sec-process');
  if (proc && procSec && (proc.gallery.length > 0 || proc.docs.length > 0)) {
    procSec.hidden = false;
    document.getElementById('dProcessTitle').textContent = proc.title;
    const gal = document.getElementById('dProcessGallery');
    gal.innerHTML = proc.gallery
      .map(
        (g) => `
        <figure class="proc-card">
          <img src="${g.img}" alt="${g.label}" loading="lazy" />
          <figcaption>${g.label}</figcaption>
        </figure>`
      )
      .join('');
    const docsEl = document.getElementById('dProcessDocs');
    docsEl.innerHTML = proc.docs
      .map((d) => `<a href="${d.url}" target="_blank" rel="noopener" class="btn-secondary">${d.label}</a>`)
      .join('');
  }

  // 6. 04 PREV / NEXT WORK
  const prevWork = allWorks[(currentIdx - 1 + allWorks.length) % allWorks.length];
  const nextWork = allWorks[(currentIdx + 1) % allWorks.length];
  document.getElementById('dPrevBtn').href = `work.html?id=${prevWork.id}`;
  document.getElementById('dPrevTitle').textContent = `${prevWork.num} ${prevWork.title}`;
  document.getElementById('dNextBtn').href = `work.html?id=${nextWork.id}`;
  document.getElementById('dNextTitle').textContent = `${nextWork.num} ${nextWork.title}`;

  // 7. 상단 타임라인 Playhead & 빨간 점 커서
  const tlPlayhead = document.getElementById('timelinePlayhead');
  function updatePlayhead() {
    if (!tlPlayhead) return;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    tlPlayhead.style.left = `${pct}%`;
  }
  window.addEventListener('scroll', updatePlayhead, { passive: true });
  updatePlayhead();

  const redCursor = document.getElementById('redCursor');
  if (redCursor && window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1025px)').matches) {
    document.addEventListener('mousemove', (e) => {
      redCursor.style.left = `${e.clientX}px`;
      redCursor.style.top = `${e.clientY}px`;
      redCursor.classList.add('is-visible');
    });
    document.addEventListener('mouseleave', () => redCursor.classList.remove('is-visible'));
    document.addEventListener('mouseover', (e) => {
      const interactive = e.target.closest('a, button, [role="button"], input');
      redCursor.classList.toggle('is-hover', Boolean(interactive));
    });
  }
})();
