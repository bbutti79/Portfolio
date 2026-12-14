// ============================================================================
// 이준희 포트폴리오 데이터 모듈 (works-data.js)
// - 작품을 다시 추리거나 순서를 바꿀 때 이 파일만 수정하면 화면이 자동 갱신됩니다.
// - 추후 실제 배포(사이트코드/)로 옮길 때 ASSET_BASE만 './assets'로 변경하세요.
// ============================================================================

const ASSET_BASE = './assets';

window.PORTFOLIO_DATA = {
  profile: {
    name: '이준희',
    nameEn: 'JUNHEE LEE',
    role: 'AI Video Director & Creative Technologist',
    portrait: `${ASSET_BASE}/img/about-portrait.jpg`,
    headline: '사용자를 읽던 기획자의 눈으로,\n시청자의 첫 3초를 설계합니다.',
    subcopy:
      '호기심이 생기면 끝까지 파고들어 눈앞의 영상과 시스템으로 구현합니다. 유튜브 지식 채널을 직접 기획·운영하고, 시청 데이터로 다음 콘텐츠를 개선합니다.',
    pillars: [
      { label: 'PLANNER’S EYE', title: '시청자 중심 기획', desc: '게임·서비스 기획 경력의 지표·UX 감각으로 첫 3초 훅과 서사 구조를 설계합니다.' },
      { label: 'AI DIRECTING', title: '통제된 AI 연출·편집', desc: '키프레임과 스토리보드로 기준을 세우고, AI 생성 컷을 직접 편집해 완성도를 높입니다.' },
      { label: 'YOUTUBE CHANNEL', title: '유튜브 지식 채널 운영', desc: '유튜브 지식 채널(인포스낵)을 직접 기획·운영하고 시청 데이터로 다음 영상을 개선합니다.' }
    ],
    reel: {
      title: '2026 DIRECTOR’S SHOWREEL',
      duration: '00:32',
      poster: `${ASSET_BASE}/img/hero-reel-poster.jpg`,
      video: `${ASSET_BASE}/video/hero-reel-8.mp4`,
      chapters: [
        { label: '01 MV', start: 0 },
        { label: '02 TYPO', start: 4 },
        { label: '03 AD', start: 8 },
        { label: '04 EDIT', start: 12 },
        { label: '05 FILM', start: 16 },
        { label: '06 BRAND', start: 20 },
        { label: '07 TREND', start: 24 },
        { label: '08 KNOWLEDGE', start: 28 }
      ]
    },
    infosnack: {
      name: '인포스낵 (InfoSnack)',
      icon: `${ASSET_BASE}/infosnack-icon.png`,
      url: 'https://www.youtube.com/@Sugar_Info-Snack'
    },
    email: 'bbutti79@gmail.com'
  },

  signatureSteps: [
    {
      id: 'what-if',
      code: '01',
      label: 'WHAT IF?',
      title: '호기심과 반전에서 훅을 세웁니다',
      desc: '소재에서 궁금증과 반전을 찾아 훅과 기획 의도를 세웁니다.',
      example: '적용: 온돌 — “열은 위로 가는데, 왜 바닥을 데웠을까?”'
    },
    {
      id: 'oh',
      code: '02',
      label: 'OH!',
      title: '장면 흐름과 연출 기준을 정합니다',
      desc: '시선·스토리보드·키프레임으로 장면 흐름과 연출 기준을 정합니다.',
      example: '적용: 뮤직비디오 — 보호자와 강아지의 시점 전환'
    },
    {
      id: 'action',
      code: '03',
      label: 'ACTION!',
      title: '생성과 직접 편집으로 완성합니다',
      desc: '장면 생성과 직접 편집을 조합해 컷·리듬·사운드를 완성합니다.',
      example: '적용: DALCRAIG 광고 — 보틀 질감 연출과 16초 편집'
    },
    {
      id: 'ta-da',
      code: '04',
      label: 'TA-DA!',
      title: '발행 후 데이터로 다음 편을 개선합니다',
      desc: '완성본을 발행하고 시청 반응과 제작 결과 데이터를 다음 기획에 반영합니다.',
      example: '적용: 유튜브 채널 운영 — 발행 후 데이터 분석 → 인사이트 → 다음 영상 주제·보완 반영'
    }
  ],

  // --------------------------------------------------------------------------
  // 대표작 4편 (다크 스테이지 지그재그 배치) — 추후 작품 추릴 때 여기만 교체하세요.
  // --------------------------------------------------------------------------
  featuredWorks: [
    {
      id: 'mv-patrol',
      num: '01',
      category: 'MUSIC VIDEO · AI DIRECTING',
      title: '방구석 파이터의 비밀 순찰대',
      year: '2026',
      spec: '16:9 · 1인 기획/생성/편집',
      summary: '불이 꺼지면 두 강아지의 순찰이 시작된다. 같은 거실을 보호자와 강아지의 눈높이로 나눠 연출한 반전 뮤직비디오.',
      thumb: `${ASSET_BASE}/img/preview-mv.jpg`,
      previewVideo: `${ASSET_BASE}/video/preview-mv.mp4`,
      youtubeId: 'O1yg1X-ZAHg',
      whatIf: '“보호자가 잠든 뒤, 강아지에게 평범한 거실은 어떤 무대일까?”라는 시선 전환에서 출발했습니다.',
      toolChoice: 'Suno로 리듬감 있는 곡을 먼저 제작하고, Seedance·Google Flow로 캐릭터 일관성을 유지하며 순찰 장면을 생성했습니다.',
      humanEdit: '콘티와 키프레임으로 시선 방향을 고정한 뒤, Premiere Pro에서 곡의 비트 마커에 맞춰 컷 타이밍과 타이포그래피를 직접 편집했습니다.',
      compare: {
        beforeLabel: 'BEFORE · 보호자 시선 / 기준 프레임',
        afterLabel: 'AFTER · 강아지 눈높이 / 연출 컷',
        beforeImg: `${ASSET_BASE}/img/mv-human-pov.webp`,
        afterImg: `${ASSET_BASE}/img/mv-dog-pov.webp`
      },
      externalUrl: 'work.html?id=mv-patrol'
    },
    {
      id: 'dalcraig-18',
      num: '02',
      category: 'BRAND FILM · ART DIRECTION',
      title: 'DALCRAIG 18',
      year: '2026',
      spec: '9:16 · 16s · 24fps',
      summary: '하이랜드의 암석에서 병의 형태를 따온 가상 위스키 브랜드 광고. 돌과 물, 오크의 질감을 따라가면 한 병의 위스키가 드러납니다.',
      thumb: `${ASSET_BASE}/img/preview-whisky.jpg`,
      previewVideo: `${ASSET_BASE}/video/preview-whisky.mp4`,
      modalVideo: `${ASSET_BASE}/video/dalcraig-18.mp4`,
      youtubeId: 'UoEADg2Wmo0',
      whatIf: '“자연의 거친 질감(암석·물·오크)이 그대로 하나의 럭셔리 보틀로 응축된다면?”이라는 아트디렉션 질문에서 시작했습니다.',
      toolChoice: '8컷 스토리보드와 보틀 콘셉트 보드를 먼저 설계한 뒤, 질감 표현이 강한 AI 영상 모델로 인서트 컷을 생성했습니다.',
      humanEdit: '16초 숏폼 호흡에 맞게 불필요한 프레임을 덜어내고, 사운드 임팩트와 암전 전환 타이밍을 정밀하게 맞췄습니다.',
      compare: {
        beforeLabel: 'BEFORE · 8컷 스토리보드 설계',
        afterLabel: 'AFTER · 최종 브랜드 컷',
        beforeImg: `${ASSET_BASE}/img/dalcraig-18-storyboard.webp`,
        afterImg: `${ASSET_BASE}/img/dalcraig-18.webp`
      },
      externalUrl: 'work.html?id=dalcraig-18'
    },
    {
      id: 'gundam-sword-fight',
      num: '03',
      category: 'KNOWLEDGE · YOUTUBE',
      title: '건담 — 미래 로봇은 왜 칼싸움을 할까?',
      year: '2026',
      spec: '16:9 · 유튜브 지식 콘텐츠 (인포스낵)',
      summary: '“최첨단 미사일과 레이저 시대에, 건담은 왜 굳이 가까이 붙어 칼싸움을 할까?” 세계관 설정과 연출의 이유를 명쾌하게 풀어낸 대표 지식영상.',
      thumb: `${ASSET_BASE}/knowledge-gundam.jpg`,
      previewVideo: `${ASSET_BASE}/preview-gundam.mp4`,
      youtubeId: '2_4oaYKK5EY',
      whatIf: '“미래 병기인 건담이 왜 원거리 사격 대신 근접 칼싸움을 하는지 의문을 던지면 시청자가 3초 안에 멈출까?”에서 출발했습니다.',
      toolChoice: '설정 비교 이미지 생성과 내레이션 제작을 분절하고, 재사용 가능한 지식영상 제작·검수 파이프라인을 적용해 완성했습니다.',
      humanEdit: '대본의 사실 검증과 전개 템포를 직접 조율하고, 시청자가 몰입할 수 있도록 시각적 전환 컷과 자막 리듬을 수동 보정했습니다.',
      compare: null,
      externalUrl: 'work.html?id=gundam-sword-fight'
    },
    {
      id: 'rain-heart',
      num: '04',
      category: 'CAMPAIGN · SHORT FILM',
      title: '마음의 장마',
      year: '2026',
      spec: '16:9 · 캠페인 감성 단편',
      summary: '멈추지 않는 빗소리와 실내의 정적을 대비시켜 인물의 감정선을 따라가는 캠페인 단편 프로젝트.',
      thumb: `${ASSET_BASE}/img/preview-film.jpg`,
      previewVideo: `${ASSET_BASE}/video/preview-film.mp4`,
      youtubeId: '4BU09Yfcsy4',
      whatIf: '“화려한 대사 없이 빗소리의 강약과 화면의 여백만으로 감정의 변화를 전달할 수 있을까?”를 실험했습니다.',
      toolChoice: '일관된 저채도 톤과 빗물 질감을 유지할 수 있는 생성 파이프라인을 구성하고, 공간감 있는 사운드 레이어를 설계했습니다.',
      humanEdit: '컷 길이를 의도적으로 길게 가져가며 사운드 브릿지(J/L 컷)로 장면 전환의 이질감을 지웠습니다.',
      compare: null,
      externalUrl: 'work.html?id=rain-heart'
    },
    {
      id: 'cat-emoji',
      num: '05',
      category: 'TREND SHORTS · VIRAL',
      title: '고양이 이모지 따라하기',
      year: '2026',
      spec: '9:16 · 트렌드 쇼츠',
      summary: '이모지 표정을 고양이가 따라하는 유머 콘셉트로, 짧은 호흡 안에 시선 집중과 반전을 담은 트렌드 쇼츠.',
      thumb: `${ASSET_BASE}/img/cat-emoji.jpg`,
      previewVideo: `${ASSET_BASE}/preview-cat.mp4`,
      youtubeId: 'rXAy4h2Qq-4',
      whatIf: '“짧은 쇼츠에서 누구나 아는 이모지를 고양이 표정으로 치환하면 1초 안에 시선을 잡을 수 있을까?”에서 출발했습니다.',
      toolChoice: '동일한 고양이 캐릭터의 표정 변화를 자연스럽게 이어가기 위해 키프레임 기준을 잡고 컷별 생성 모델을 조합했습니다.',
      humanEdit: '쇼츠 리듬에 맞게 군더더기 프레임을 쳐내고, 효과음과 컷 전환 타이밍을 경쾌하게 맞췄습니다.',
      compare: null,
      externalUrl: 'work.html?id=cat-emoji'
    }
  ],

  // --------------------------------------------------------------------------
  // 아카이브 리스트 (미니 썸네일 + 3단 정보 통합 · 최종 4편)
  // --------------------------------------------------------------------------
  archiveWorks: [
    {
      id: 'arch-typo',
      num: '06',
      title: '키네틱 타이포그래피 (27s)',
      category: 'MOTION · TYPOGRAPHY',
      year: '2026',
      spec: '16:9 · 27s · After Effects',
      summary: '음악의 박자와 가사 호흡에 맞춰 타이포그래피의 속도·크기·조명 전환을 정밀하게 설계한 27초 모션 과제.',
      thumb: `${ASSET_BASE}/img/preview-typo.jpg`,
      previewVideo: `${ASSET_BASE}/video/preview-typo.mp4`,
      youtubeId: '-hy7MMrEQO4',
      whatIf: '“가사의 감정과 리듬을 이미지 없이 오직 글자의 움직임과 빛 전환만으로 몰입감 있게 전달할 수 있을까?”에서 출발했습니다.',
      toolChoice: 'After Effects 중심으로 키프레임 그래프 에디터와 조명·카메라 레이어를 조합해 정교한 타이포 모션을 구현했습니다.',
      humanEdit: '27초 전 구간을 5개 파트로 나눠 비트 마커를 찍고, 가독성이 무너지지 않도록 글자 체류 시간과 엔딩 잔향을 수동 조율했습니다.',
      compare: null,
      externalUrl: 'work.html?id=arch-typo',
      url: 'work.html?id=arch-typo'
    },
    {
      id: 'arch-ad',
      num: '07',
      title: '크아아아앙 전설의 시작',
      category: 'AD · HUMOR',
      year: '2026',
      spec: '16:9 · 유머 광고 연출',
      summary: '예상치 못한 반전과 과장된 유머 톤으로 제품의 인상을 강하게 각인시키는 광고 영상 프로젝트.',
      thumb: `${ASSET_BASE}/img/preview-ad.jpg`,
      previewVideo: `${ASSET_BASE}/video/preview-ad.mp4`,
      youtubeId: 'gJrfZl6HIhc',
      whatIf: '“진지한 서사처럼 시작하다가 예상치 못한 유머로 반전을 주면 광고 메시지가 더 오래 기억될까?”라는 아이디어에서 시작했습니다.',
      toolChoice: '스토리보드로 반전 타이밍을 먼저 설계하고, 과장된 표정과 극적인 조명이 살아나는 생성·합성 툴을 조합했습니다.',
      humanEdit: '코미디 호흡을 살리기 위해 정적(Pause)과 효과음(SFX) 임팩트 타이밍을 프레임 단위로 직접 편집했습니다.',
      compare: null,
      externalUrl: 'work.html?id=arch-ad',
      url: 'work.html?id=arch-ad'
    },
    {
      id: 'arch-daily',
      num: '08',
      title: 'NORMAL WEEKEND',
      category: 'EDIT · SOUND COMEDY',
      year: '2026',
      spec: '사운드 코미디 · 외부소재 활용 편집 · 약 1분 45초',
      summary: '평온한 주말 장면에 10000% 과장된 사운드를 입혀, 같은 행동이 전혀 다른 소리로 들리게 만든 사운드 코미디 편집. 완전한 정적으로 끝납니다.',
      thumb: `${ASSET_BASE}/img/preview-daily.jpg`,
      previewVideo: `${ASSET_BASE}/video/preview-daily.mp4`,
      youtubeId: '5ol06Ry-PKA',
      whatIf: '“같은 행동도 소리만 바꾸면 전혀 다른 장면이 될까?”라는 질문에서, 평온한 화면과 과격한 사운드의 대비로 기획했습니다.',
      toolChoice: 'Google Flow로 생성한 영상에 Pixabay 무료 영상·효과음을 더하고 Suno로 BGM을 만들어, 외부 소재를 한 흐름으로 묶었습니다.',
      humanEdit: 'Premiere Pro에서 컷 편집과 효과음 선택·믹싱, 보정을 직접 했고, 화면과 소리의 대비가 살도록 마지막은 완전한 정적으로 마무리했습니다.',
      compare: null,
      externalUrl: 'work.html?id=arch-daily',
      url: 'work.html?id=arch-daily'
    },
    {
      id: 'arch-asmr',
      num: '09',
      title: '크리스탈 겨울간식 ASMR',
      category: 'SHORTS · ASMR',
      year: '2026',
      spec: '9:16 · 트렌드 쇼츠 · 사운드 중심',
      summary: '투명한 크리스탈 질감의 겨울 간식 비주얼과 바삭한 ASMR 사운드 디자인을 결합한 숏폼 프로젝트.',
      thumb: `${ASSET_BASE}/preview-asmr.jpg`,
      previewVideo: '',
      youtubeId: 'suWRFEtltsk',
      whatIf: '“따뜻한 겨울 간식을 차가운 크리스탈 질감으로 비틀어 바삭하게 자르면 시각·청각 쾌감이 극대화될까?”에서 기획했습니다.',
      toolChoice: '반투명 유리·크리스탈 굴절 질감이 잘 나오는 이미지·영상 생성 모델을 선택하고, 컷별 질감 일관성을 맞췄습니다.',
      humanEdit: '칼날이 닿는 순간과 바삭거리는 ASMR 효과음의 싱크를 밀리초 단위로 맞춰 숏폼 몰입도를 끌어올렸습니다.',
      compare: null,
      externalUrl: 'work.html?id=arch-asmr',
      url: 'work.html?id=arch-asmr'
    }
  ],

  // --------------------------------------------------------------------------
  // 크리에이티브 툴킷 (14종 실제 공식 아이콘 + 2줄 양방향 마키 + 인스펙터)
  // --------------------------------------------------------------------------
  toolkitRow1: [
    { name: 'Google Flow', role: 'AI VIDEO', icon: `${ASSET_BASE}/img/tools/google-flow.png`, desc: '키프레임 기반의 일관된 장면 생성과 카메라 무빙 제어에 투입합니다.' },
    { name: 'Seedance', role: 'AI MOTION', icon: `${ASSET_BASE}/img/tools/seedance.png`, desc: '캐릭터의 역동적인 움직임과 자연스러운 액션 컷 생성에 활용합니다.' },
    { name: 'Runway', role: 'AI STYLE', icon: `${ASSET_BASE}/img/tools/runway.png`, desc: '광고 인서트 컷의 질감 실험과 스타일 전환 테스트에 사용합니다.' },
    { name: 'Higgsfield', role: 'AI CAMERA', icon: `${ASSET_BASE}/img/tools/higgsfield.png`, desc: '시네마틱 카메라 워크와 연출 테스트에 활용합니다.' },
    { name: 'Midjourney', role: 'AI IMAGE', icon: `${ASSET_BASE}/img/tools/midjourney.png`, desc: '작품의 초기 무드보드, 콘셉트 아트, 키프레임 기준 이미지 제작에 사용합니다.' },
    { name: 'Suno', role: 'AI AUDIO', icon: `${ASSET_BASE}/img/tools/suno.svg`, desc: '작품의 무드와 가사 방향에 맞춘 오리지널 트랙을 제작합니다.' },
    { name: 'Claude', role: 'PLANNING · CODE', icon: `${ASSET_BASE}/img/tools/claude.svg`, desc: '대본 구조화, 사실 검증 및 업무·제작 자동화 설계에 활용합니다.' }
  ],
  toolkitRow2: [
    { name: 'Premiere Pro', role: 'EDITING', icon: `${ASSET_BASE}/img/tools/adobepremierepro.svg`, desc: '곡의 비트 마커에 맞춘 정밀 컷 편집과 전체 호흡 조율의 메인 툴입니다.' },
    { name: 'After Effects', role: 'MOTION', icon: `${ASSET_BASE}/img/tools/adobeaftereffects.svg`, desc: '키네틱 타이포그래피, 자막 모션, 시각 효과 합성에 사용합니다.' },
    { name: 'Cinema 4D', role: '3D', icon: `${ASSET_BASE}/img/tools/cinema4d.svg`, desc: '제품 형태 설계와 공간감 있는 3D 모션 스터디에 활용합니다.' },
    { name: 'Photoshop', role: 'GRAPHICS', icon: `${ASSET_BASE}/img/tools/adobephotoshop.svg`, desc: '키프레임 리터칭, 썸네일 합성 및 아트워크 보정에 사용합니다.' },
    { name: 'Illustrator', role: 'VECTOR', icon: `${ASSET_BASE}/img/tools/adobeillustrator.svg`, desc: '시그니처 그래픽, 단면 도식, 벡터 UI 에셋 제작에 활용합니다.' },
    { name: 'OpenAI · Codex', role: 'AUTOMATION', icon: `${ASSET_BASE}/img/tools/openai.svg`, desc: 'Python·FFmpeg 영상 합성 자동화와 대시보드 코드 구현에 투입합니다.' },
    { name: 'Antigravity', role: 'AI AGENT', icon: `${ASSET_BASE}/img/tools/antigravity.png`, desc: '멀티 에이전트 리서치, 웹 프로토타이핑 및 워크플로우 자동화에 활용합니다.' }
  ]
};
