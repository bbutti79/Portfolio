# Portfolio

이준희 개인 영상 포트폴리오 사이트(V3 리브랜딩). 빌드 도구 없이 HTML·CSS·JavaScript만 쓰는 정적 사이트이며 GitHub Pages로 공개됩니다.

- 공개 주소: https://bbutti79.github.io/Portfolio/
- 저장소: https://github.com/bbutti79/Portfolio (브랜치 `main`)

## 구조
| 파일 | 역할 |
|---|---|
| `index.html` | 홈 원페이지. 00 WHO I AM → 01 WORKS → 02 SYSTEM → 03 TOOLKIT → 04 ABOUT. 시그니처 4단계 SVG와 유튜브·자동화 섹션 문구는 이 파일에 직접 들어 있습니다. |
| `work.html` | 작품 상세 공통 템플릿. `work.html?id=작품ID`로 열립니다. 제목은 `work.js`가 작품마다 바꿉니다. |
| `works-data.js` | 내용 데이터. 프로필, 히어로 릴과 구간 라벨, 시그니처 4단계, 대표작(`featuredWorks`), 아카이브(`archiveWorks`), 툴킷을 여기서 고칩니다. |
| `main.js` | 홈 화면 동작. 데이터 렌더링, 릴 플레이어, 작품 모달, 사이드바·모바일 메뉴, 이메일 복사. |
| `work.js` | 작품 상세 페이지 렌더링. |
| `styles.css` | 전체 스타일. 맨 위 `:root`의 색상·글꼴 값이 기준입니다. |
| `assets/` | 이미지, 영상, 문서(PDF), 툴 아이콘. |

## 자주 하는 작업
- **히어로 릴 하단 구간 라벨 변경**: `works-data.js`의 `profile.reel.chapters`를 고칩니다. 구간은 4초 단위로 고정이라 8개 구간이 32초 릴(`hero-reel-8.mp4`)에 맞춰져 있습니다. 라벨은 영상 왼쪽 위 배지에도 같이 표시됩니다. 모바일은 4열이라 영문 대문자 12자 이내를 권장합니다.
- **작품 추가·수정**: `featuredWorks` 또는 `archiveWorks`에 항목을 추가합니다. 필수 값은 `id`, `title`, `category`, `thumb`이고, 영상은 `youtubeId`(유튜브가 있으면 우선 재생), `previewVideo`(카드 호버용 무음 프리뷰), `modalVideo`(유튜브가 없을 때 대체)로 지정합니다. 상세 페이지 주소는 `work.html?id=<id>`입니다.
- **이미지·영상 경로**: `works-data.js` 맨 위 `ASSET_BASE`를 기준으로 `${ASSET_BASE}/…` 형식으로 씁니다. 경로를 직접 `./assets/…`로 적지 않습니다.
- **공유 미리보기(OG)**: `assets/img/og-v3.jpg`(1200×630)를 `index.html`, `work.html`의 `<meta property="og:image">`가 가리킵니다. 이미지를 바꿀 때는 같은 이름으로 교체합니다. 이미 공유된 링크는 SNS 쪽 캐시 때문에 바로 바뀌지 않을 수 있습니다. favicon은 `assets/favicon.svg`입니다.
- **인포스낵 링크·이메일**: `works-data.js`의 `profile.infosnack`, `profile.email`.

## 로컬에서 확인
이미지·영상 경로 때문에 파일을 직접 열지 말고 이 폴더에서 정적 서버를 띄웁니다.

```
python -m http.server 8000
```

브라우저에서 `http://127.0.0.1:8000`을 엽니다. 모바일 화면은 개발자 도구(F12)의 기기 모드 375px로 확인합니다.

## 정리 규칙
- 쓰지 않는 파일은 삭제하지 않고 작업 폴더의 `_to_delete/`로 옮깁니다. 이 폴더는 저장소 밖에 있습니다.
- 새 에셋을 추가한 뒤에는 코드가 실제로 참조하는지 확인합니다. 참조되지 않는 큰 파일은 배포 용량만 늘립니다.

## 주의
이 저장소는 공개(Public)입니다. 전화번호, 상세 주소, 생년월일 등 개인정보는 넣지 않습니다. 연락처는 사이트에 공개된 이메일만 사용합니다. 영상 원본(AE·Premiere 프로젝트 등)은 이 저장소에 올리지 않습니다.
