# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev           # Portfolio app dev server at http://localhost:3000
npm run dev:services  # Services app dev server at http://localhost:3100
npm run build         # Build both workspaces (--workspaces --if-present)
npm run lint          # Lint both workspaces (--workspaces --if-present)
```

Run all commands from the repo root. This is an npm workspaces monorepo (`"workspaces": ["apps/*"]`); `npm install` at the root installs both apps.

No test suite is configured; pure modules have node:test files: `node --test apps/portfolio/app/_home/deck/build.test.mts apps/portfolio/app/_home/period.test.mts apps/services/lib/tools.test.mts apps/services/components/works/_shared/*.test.mts apps/services/components/works/7_TextEncoding/encoding.test.mts apps/services/components/works/10_Monorism/*.test.mts apps/services/components/works/11_StageLighting/*.test.mts apps/services/components/works/12_CharCounter/*.test.mts apps/services/components/works/14_BamtiInterview/*.test.mts`

## Architecture

**Stack:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + TypeScript

**Monorepo layout:** npm workspaces, two independent Next.js apps under `apps/`, each deployed as its own Vercel project.

- `apps/portfolio/` → `amaranth-portfolio.vercel.app` — landing, engineering note, interaction lab, playground, experiments. **Not indexed** (`app/robots.ts` disallows `/`, root + `(portfolio)` layout metadata set `robots: { index: false }`). No AdSense, no Search Console verification.
- `apps/services/` → `lans-project.vercel.app` — the 6 standalone services, each at its own route. **Indexed** (`app/robots.ts` normal, `next-sitemap` postbuild). `app/layout.tsx` carries the AdSense script + Google verification token + 방문 통계(Vercel Web Analytics `<Analytics />` 항상, GA4 `<GoogleAnalytics>`는 `NEXT_PUBLIC_GA_ID`가 있을 때만).

The two apps share no code. Portfolio Work demos are shown by iframe-embedding the services app (see below), so the Work components live only in `apps/services/`.

**Portfolio app structure (`apps/portfolio/app/`):**

- `page.tsx` — 포트폴리오 메인 한 페이지(Projects·Career를 섹션으로 합침, 상단 내비 없음, `max-w-7xl`. 배경은 청량한 터콰이즈 바닷속 — `globals.css`의 `.ocean`(그라디언트 + 메인 안에서만 `--color-gray-*`를 밝은 물빛 회색으로, 옅은 글자 그림자. 슬라이드 `[data-slide-frame]`·`[data-keep-dark]`(토이 모달·영상 대화상자·슬라이드 전체 화면) 안은 원래 회색) + `_home/OceanBackdrop.tsx`(수면 빛·빛줄기·기포·부유물, 동작 줄이기 설정이면 멈춤). 카드는 `glass` 유틸리티(투명한 유리 + 옅은 청록 그늘 + 배경 블러). 섹션은 `ui.tsx`의 `Section` — lg 이상 왼쪽 칸에 영문 eyebrow + 큰 제목이 섹션 안에서 sticky로 따라오고, `anchors`가 있으면 `SectionAnchors.tsx`가 하위 앵커 목록과 지금 보는 곳을 표시. 파비콘은 `app/icon.svg`. 링크 미리보기(og:image·twitter:image)는 `app/opengraph-image.png` — `npm run og -w apps/portfolio`(`scripts/export-og.mjs`, Playwright)가 `PROFILE`·`PROJECT_GROUPS`를 읽어 바닷속 배경 위에 그리므로 헤드라인·묶음 이름을 바꾸면 다시 만든다. 루트 layout의 `metadataBase`·`openGraph`·`twitter`가 모든 페이지에 붙는다): 헤드라인(+ PDF 포트폴리오·GitHub·블로그 링크, 그 아래 메일 주소. 메일은 이동 링크가 아니라 글자 + 복사 버튼(`_home/CopyEmail.tsx`)이고, 여기에만 둔다 — 푸터·PDF 덱에는 두지 않는다. `PROFILE.intro`는 메인에 쓰지 않고 PDF 1장에만) → 일하는 방식(`BELIEF`·`PRINCIPLES`, 카드마다 근거 사례 `#p-<id>`로 이동해 슬라이드를 연다) → 활동(`_home/ActivityCards.tsx`) → 실무 프로젝트 묶음(묶음마다 `#g-<id>` 앵커. 성과 줄 제목 앞에 `focus` 칩 — AI 활용·성능 개선·사용성 개선 등. `PROJECT_GROUPS`: 커버는 실제 캡처 `cover` 또는 `_home/CoverArt.tsx` 일러스트 — 정유 공정 = 작업 허가 흐름도, 노코드 플랫폼 = 템플릿 조립, GIS = 지도 위 지점·데이터 카드. 160×100px로 작게 보이므로 글자 없이 도형으로 그린다. 메인의 대표 수치 카드는 수치를 정리할 때까지 뺐고, `METRICS`는 슬라이드 표지 '성과' 줄과 PDF 포트폴리오 성과 카드에 쓴다) → 팀 프로젝트(Kerdy·두레·Safe Catcher 등) → 이력(`_home/CareerSection.tsx`, `#career`: 핵심 이력 4칸 `PROFILE.facts` + 2열 — 왼쪽 타임라인 `TIMELINE`(`ref`가 있으면 제목 끝 돋보기 아이콘 버튼(상세보기)으로 같은 페이지의 프로젝트·묶음 앵커로 이동해 슬라이드를 연다), 오른쪽 보유 기술·커뮤니티 운영 경험. 예전 `/career`는 `/#career`로 리다이렉트) → 토이 프로젝트(`TOY_SUMMARIES` 한 줄 설명 — 서비스 사이트 부제 `apps/services/lib/tools.ts`의 `TOOLS[].desc`와 같은 문구. 넓은 화면 3열. 누르면 `_home/ToyGrid.tsx`가 플레이그라운드의 `WorkModal`(서비스 iframe)로 연다), 활동 카드(`_home/ActivityCards.tsx`: GitHub 프로필·잔디(`ContributionGraph.tsx`, 최근 26주) | 블로그 최신 글을 2:3으로 나란히(lg 미만은 위아래). 블로그 글은 썸네일 카드를 가로로 — 모바일은 가로로 넘겨 보고, lg 이상은 3개만. 고정 사이드바·본인 정보 요약 카드는 두지 않는다). 푸터는 `_home/JellyFooter.tsx` 이스터에그 — 캐릭터(`public/jellyfish.svg`)가 비스듬히 떠가며 돌고, 푸터를 누르면 가까운 캐릭터·기포가 튕겨 나간다(캐릭터는 푸터 안에서만 튕김, 푸터 높이는 내용만큼). **PDF 포트폴리오** `/pdf`(`app/pdf/page.tsx`): 인사담당자용 PPT 규격(960×540) 12장을 쭉 늘어놓고 인쇄하면 한 쪽에 한 장씩 PDF가 된다(`@page` 960×540, `FitSlide`가 화면 폭에 맞춰 축소, 인쇄 시 원래 크기). 1장 자기소개·기본 이력(`PROFILE.facts`, `TIMELINE`의 경력·수상을 따로 묶어 각각 최신순)·보유 기술(주력 기술 범례) → 2~11장 `data.ts`의 `DECK_PROJECTS`(사례 id 목록, 순서대로 한 장씩. 바꾸면 덱이 따라 바뀐다)마다 성과 위주 한 장 → 12장 커뮤니티 운영(`COMMUNITY`)·토이 프로젝트(`DECK_TOYS`, 서비스 경로 3~5개, 주소는 글자 단위 줄바꿈)·GitHub·기술 블로그 링크(링크만, 잔디·글 목록은 넣지 않는다). /pdf 머리줄은 '← 사이트로'와 'PDF 내려받기'만 둔다(인쇄 버튼 없음). 내려받는 파일명은 `송세연_SW개발자.pdf` — 버튼은 `a[download]`, 파일을 바로 열 때는 `next.config.ts`의 `Content-Disposition` 헤더가 같은 이름을 준다. 장 모델은 `_home/deck/build.ts`(순수 함수 — 성과 수치는 `METRICS` → 장의 '전→후' 수치 → 단일 수치 순 최대 3개, 그 숫자를 모두 담은 결과 문장은 뺌. 장마다 주제를 이해시키는 그림 하나를 `caseFigure`가 고른다(수치 막대처럼 왼쪽 글·수치를 되풀이하는 그림은 쓰지 않는다): 사례에 정한 설명 도식(`CaseStudy.figure`) → 실제 캡처 → 장의 설명 도식(`Section.figure`) → `slides/flows.ts`의 단계 흐름(`FLOWS`, 사이트 어두운 도식과 같은 데이터) → 타일 도식 → 앞쪽 장의 전·후 비교나 단계), 그림은 `_home/deck/DeckSlides.tsx`(꾸밈보다 읽기 쉬운 흰 바탕. 프로젝트 묶음마다 색 하나(`TONES`, 묶음 id 기준 — 위쪽 띠·묶음 이름·'n/m' 위치·수치·라벨)로 같은 프로젝트 장끼리 묶고 다른 프로젝트와 가른다. 사례 장은 시각 요소를 흩지 않는다 — 머리줄(묶음·n/m·성격·기간) → 제목·요약 → 성과 수치 한 줄(상자 없이 세로 선으로 구분) → 문제·해결·결과(왼쪽 라벨 칸 + 오른쪽 내용) | 오른쪽 그림 하나(상자 없이). PDF 뷰어에서 상자처럼 보이는 그림자·투명도·필터·그라디언트는 쓰지 않는다). 내용을 바꾸면 넘침(`data-deck-body`)을 확인한다. 인쇄 규칙은 `app/pdf/page.tsx`의 인라인 `<style>`(`@page` 960×540 여백 0, `data-pdf-*`)에 두어 대화상자 여백 설정에 기대지 않는다. `npm run pdf -w apps/portfolio [-- <base URL>]`(`scripts/export-pdf.mjs`, Playwright)가 같은 결과를 `public/portfolio.pdf`로 내보내고, 파일이 있으면 `/pdf`에 'PDF 내려받기'가 보인다 — 덱을 바꾸면 다시 내보낸다. 프로젝트 상세는 별도 페이지 없이 `_home/ProjectAccordion.tsx` 안의 PPT형 슬라이드로 보여 준다. 슬라이드는 `_home/slides/`: `build.tsx`가 표지 → 목차(번호 붙은 장 3개 이상) → 프로젝트별 장 구성(data의 `sections`) → 남은 캡처 '화면' 장으로 만든다. `sections`는 프로젝트마다 강조점이 달라 양식을 통일하지 않는다 — 장마다 `problem`·`lead`(문제 도출 없이 첫머리 한 줄)·`metrics`(문제 수치는 `bad`)·`compare`·`steps`·`shots`/`figure`(`figures.tsx`, 밝은 SVG 도식 — 두레 ERD)·`rows`·`note`를 골라 쓰고, `layout: "top"`은 큰 그림을 위에 둔다. `diagram`을 단 장은 어두운 장으로 `diagrams.tsx`(정적 SVG)를 그린다. `figure`(`FigureId`)는 밝은 설명 도식 — `figures.tsx`의 `LightFigure`가 두레 ERD와 `explainers.tsx`(마커 LOD, 벡터/래스터 지도와 확대 동작, 도면 라벨 → GPS, AI 빌더 구조, 정적 → 동적 페이지)를 고르고, 강조색은 `--fig-accent`(사이트는 `--s-accent`, PDF 덱은 묶음 색)로 받는다. 같은 도식을 PDF 덱 사례 장 오른쪽에도 쓴다. `sections`가 없으면 `story`·`points`로 기본 장을 만든다. 장 구성이 있으면 `images[0]`은 표지 전용이다. `SlideFrame.tsx`가 960×540 고정 크기·테마(`cover`·`light`·`dark`)로 그리고, 양식(`SlideLook`)은 프로젝트의 원래 발표 자료를, 없으면 서비스 디자인을 따른다(`build.tsx`의 `lookOf`: 실무 `aigen` = 본인 PPT 양식, Safe Catcher `grad`, 코딩지옥 `didim`, Kerdy `kerdy` = 원래 발표 자료의 민트 바탕·흰 카드·로고+"Kerdy | 제목", 두레는 서비스 색). 본문 컴포넌트는 색을 직접 쓰지 않고 `--s-*`·`--c-*` CSS 변수로만 칠한다. 수상은 `award`(언제·무엇·어디서)에 적어 표지 '성과' 줄에 보인다. 화면에서는 `SlideDeck.tsx`가 통째로 축소해 넘겨 보고, `/slides`(전체)·`/slides/[id]`(`PrintDeck.tsx`)는 같은 장을 한 쪽씩 쌓아 ⌘P → PDF로 저장한다. 슬라이드 안에는 인터랙션을 넣지 않고(PDF 호환), 내용이 넘치지 않는지 확인한다. 정보 기준: 프로젝트 영역 = 무엇을 어떻게 했는지(사례·일하는 방식), 이력 섹션 = 언제 어디서 무엇을 했는지 — 같은 정보를 두 곳에 중복해 두지 않는다. 콘텐츠는 `_home/data.ts`(이력서·이전 노션 포트폴리오·회사 경력 정리 문서와 연구노트의 사실만, 수치·기간 임의 변경 금지. 함께한 사람의 실명·얼굴은 숨긴다)를 `_home/projects.ts`가 `PROJECTS`로 합친다. 기간(`YYYY.MM – MM`)은 화면에 낼 때 `_home/period.ts`의 `withDuration`이 '(X개월)'·'(X년 X개월)'을 붙인다(시작·끝 달 포함, 이미 괄호가 붙은 기간과 단일 날짜는 그대로). 캡처는 `public/projects/<id>/`에 두고 data의 `images`에 적는다. 블로그 글은 블로그(`amaranth-morethan-log`)의 공개 `/api/search-index`, GitHub 프로필은 공개 API, 잔디는 `github.com/users/<id>/contributions` HTML을 서버 fetch(`_home/feeds.ts`, ISR 하루 — 페이지가 커서 갱신마다 ISR write가 많아 Vercel Hobby 한도 때문에 1시간에서 늘림, 실패 시 링크만)
- `(portfolio)/playground/page.tsx` — Archive page; renders `Works` (iframe-embedded services) + `Interactions`
- `(portfolio)/playground/_sections/Interactions.tsx` — Aggregator that imports and renders each interaction component in a 2-column grid
- `(portfolio)/playground/_sections/Interactions/` — One folder per interaction demo
- `(portfolio)/playground/_sections/Works/` — `Work.tsx` (grid + `WorkItem` type), `WorkModal.tsx` (renders the `<iframe>`), `data.ts` (the Work list). No Work components here.
- `(experiments)/` — `gpu-rotation/`, `pretext/` (also noindex under the portfolio policy)

**Services app structure (`apps/services/`):**

- `lib/tools.ts` — 도구 레지스트리(`CATEGORIES`, `TOOLS`)와 `searchTools`/`activeCategories`/`toolsIn`/`getCategory`. 메인·카테고리 페이지가 모두 읽는다. 테스트: `node --test apps/services/lib/tools.test.mts`
- `app/page.tsx` — 포털 메인: 하늘색 상단 띠(제목·`ToolSearchInput`) + 흰 본문(카테고리마다 왼쪽 제목 칸·오른쪽 `ToolGrid` 한 줄, `ToolSearchResults`가 검색 중엔 결과로 교체) + 남색 `SiteFooter` 안의 "이 사이트에 대해"
- `app/category/[id]/page.tsx` — 도구가 있는 카테고리만 정적 생성(`dynamicParams = false`). 카드 목록뿐인 얇은 페이지라 `noindex, follow` + 사이트맵 제외(AdSense 심사 대응)
- `app/_components/ToolCard.tsx`·`ToolGrid.tsx`·`CategoryChips.tsx`·`ToolSearch.tsx` — 카드(썸네일만 `STICKER` 타일로 띄운 아이콘형)·그리드·카테고리 칩(카테고리 페이지)·검색(Provider/Input/Results)
- `app/<service>/page.tsx` — One route per service (언어판은 하위 라우트 `voyager/en`·`bamti-interview/ja`, `knit-muffler`, `visual-novel-studio`, `stellar-forge`, `yearly-receipt`, `nemo-nemo-beam`, `asset-simulator`, `text-encoding`, `color-picker`(색상 추출기 — 스포이트+팔레트, `/palette-extractor`는 `next.config.ts`에서 여기로 영구 리다이렉트), `monorism`, `stage-lighting`, `char-counter`, `voyager`, `bamti-interview`), each renders its Work component full-page with route `metadata`
- `components/works/1_KnitMuffler/` … `14_BamtiInterview/`, `_shared/` — Work components (6 original services + text encoding, color picker(스포이트+팔레트, `9_` 번호는 비어 있음), monorism, stage lighting, char counter, voyager — 보이저 1호 1광일 기념 8비트 연대기, 사실 데이터는 `13_Voyager/data.ts`(NASA 원문 값만), 사진은 `public/voyager/PIA*.jpg` 원본, 밤티 면접 시뮬레이션(일본어판 `/bamti-interview/ja` — 문구는 `lang.ts`의 `tr(한국어, 일본어)`, 맨 위 `BamtiInterview`가 렌더할 때 언어를 정하고, 설정은 `bamti-interview-settings-ja`에 따로, 일본어 기본 질문은 `interview.ts`의 `defaultSettings`, 제목 글꼴은 Black Han Sans + Dela Gothic One) — 프롤로그(비주얼 노벨식, 처음 한 번) → 메인(마트 포장지풍) → 사전 셋팅 / 모의 면접실. 순수 모듈 `interview.ts`(설정 복원·질문 순서·파일 이름·목소리 고르기), 브라우저 기능 `media.ts`(Web Speech TTS·getUserMedia·MediaRecorder). '고오급 목소리'는 Supertonic 3(OpenRAIL-M, Hugging Face 커밋 고정)을 `public/bamti-interview/tts-worker.js` 워커가 ONNX Runtime Web(jsDelivr, WebGPU 전용)으로 돌리고 모델은 Cache Storage `bamti-interview-tts-v1`에 둔다(약 430MB, 사용자가 받기를 눌러야 받음, 못 쓰면 Web Speech로 대체) — 메인 스레드 쪽은 `aiVoice.ts`(상태 store·합성 캐시·재생). 면접관 사진은 `public/bamti-interview/interviewer/{female|male}-{30s|40s|50s}-{neutral|kind}.png`(배경 지운 상반신 380×350, 아랫변이 책상 뒤 모서리에 닿는다), 배경은 기본 '밤티'(사진 없이 그린 회의실 그림) 또는 `public/bamti-interview/room/{meeting|executive|cafe|startup}.jpg`(1280×720, 2×2 묶음 원본 사진을 4칸으로 자른 것) — 파일이 없으면 자리 표시 틀을 그린다. 배경도 얼굴처럼 사진 카드로 고르고, 마지막 카드가 직접 올리기다. 배경 사진에 찍힌 책상을 그대로 쓴다 — `interview.ts`의 `ROOM_DESK`(사진마다 책상 앞 모서리 높이 비율)를 `Stage.tsx`의 `deskLayout`이 그림 책상 윗변(위에서 70%)에 맞추고, 사진 아래 남는 칸은 사진 맨 아래 띠를 늘려 채운다. 사진을 바꾸면 `ROOM_DESK`를 다시 잰다. 밤티·직접 올린 사진은 그림 책상을 그린다. 사전 셋팅 미리보기는 면접실을 실제 크기로 그린 뒤 통째로 줄인다(`Setup.tsx`의 `FlowPreview`는 `InterviewRoom` 질문 단계와 같은 클래스를 쓰므로 함께 고친다). 메인 화면 손 사진은 `hand-thumbs-up.png`(400px). 인물·배경·손 사진은 모두 AI 생성 이미지라 메인 화면 아래·사전 셋팅·사용 안내에 그렇게 밝힌다(사진을 바꿔도 유지). 포트폴리오 `WorkModal` iframe에 `allow="camera; microphone"`이 있어야 임베드에서도 녹화된다). `11_StageLighting/`는 순수 모듈(`show.ts` 데이터·직렬화, `cues.ts` 보간, `store.ts` 외부 store·diff·히스토리, `quality.ts`, `venue.ts` 극장 템플릿 → 좌석 블록, `placement.ts` 올라서기·겹침 보정)과 three.js 씬(`useStageScene.ts`, `scene/*`)을 나누고, 씬은 store diff만 반영해 필요할 때만 그린다. 사람 모델은 `scripts/stage-lighting-assets/build.mjs`가 Quaternius CC0 에셋에서 만든 `public/stage-lighting/human-*.bin`을 `scene/humans.ts`가 (성별·자세·체형)별로 굳혀 쓰고, 받기 전·실패 시 `scene/mannequin.ts`로 그린다. UI는 3D 화면 위 반투명 `Sidebar`(`Outliner` 요소 목록 + `Inspector` 속성)다. `_shared/` holds cross-tool modules: `color.ts`, `quantize.ts`, `imageInput.ts`, `useImageInput.ts`(파일·드롭·붙여넣기 — paste 이벤트에 이미지가 없으면 `navigator.clipboard.read()`로 다시 읽는다), `ImageDropZone.tsx`, `Dropdown.tsx`(커스텀 Select·NumberCombo — 글자수 세기·문자 인코딩 변환기), `useCopyFeedback.ts`, `CopyToast.tsx`, `galmuri.ts`(Galmuri11 도트 글꼴 — 영수증·보이저)
- `components/SVG.tsx` — shared SVG (`KnitMufflerIcon` etc.)
- `next.config.ts`는 `frame-ancestors` 헤더를 두지 않는다 — 포트폴리오 주소가 서비스 응답 헤더에 드러나지 않게 하려고 모든 사이트에서 iframe으로 넣을 수 있게 열어 둔다. 그래서 서비스는 제3자 iframe에서 저장소 접근이 막혀도 깨지지 않게 `localStorage` 읽기·쓰기를 try/catch로 감싼다.
- **신상 분리:** 포트폴리오(업계 제출용)는 닉네임 Amaranth·덤보문어 캐릭터, 서비스(개인 소유)는 닉네임 Lans·해파리 캐릭터를 쓴다. 서비스 앱에는 Amaranth라는 이름, `amaran-th` 계정, 덤보문어 캐릭터, 포트폴리오 주소·실명을 넣지 않는다(화면 문구·메타데이터·응답 헤더·파비콘·주석 모두). 포트폴리오에서 서비스로 링크하는 것은 괜찮지만 반대 방향은 두지 않는다.

**Playground ↔ services embed:** `WorkModal` mounts `<iframe src={`${SERVICES_ORIGIN}${embedPath}`}>` only when the modal opens. `SERVICES_ORIGIN` comes from `NEXT_PUBLIC_SERVICES_ORIGIN` (`http://localhost:3100` locally, `https://lans-project.vercel.app` in prod). The grid/thumbnails use the `thumbnail` image, so the list stays light. localStorage is **not** shared between the embedded "trial" and a first-party visit to the service domain (different origins) — an accepted trade-off; the modal also shows an "open in new tab" link to `${SERVICES_ORIGIN}${path}`.

**Adding a new interaction:**

Each interaction follows a strict pattern (all paths under `apps/portfolio/app/(portfolio)/playground/_sections/Interactions/`):

1. Create a numbered folder (e.g., `3_NewEffect/`)
2. Add three plain files: `answer.html`, `answer.css`, `answer.js`
3. Create a server component (e.g., `NewEffect.tsx`) that reads those files with `fs.readFileSync` and passes them to `<InteractionCard>`
4. Import and render the component in `apps/portfolio/app/(portfolio)/playground/_sections/Interactions.tsx`

**InteractionCard** (`apps/portfolio/app/(portfolio)/playground/_sections/Interactions/InteractionCard.tsx`) is the shared display wrapper. It's a `"use client"` component that:

- Shows a live preview by injecting HTML via `dangerouslySetInnerHTML`, scoping CSS with the CSS `@scope` rule, and executing JS via `new Function("container", jsCode)` — the JS receives the container DOM element and should return a cleanup function
- Shows a code view with HTML/CSS/JS tabs and a copy button
- Hover on the title shows the description tooltip

**Design system:** Dark theme (`bg-gray-950`, `text-white`) throughout. UI uses `white/5`, `white/10` etc. glass-morphism tokens with Tailwind. Fonts: portfolio uses Pretendard Variable (`next/font/local` from the `pretendard` package → `--font-sans`) + Geist Mono.

## Slash Commands

프로젝트에 콘텐츠를 추가하는 4개의 커맨드가 `.claude/commands/`에 정의되어 있다. `.claude/`는 gitignore 되므로 로컬에만 존재한다 — 아래 경로가 바뀌면 커맨드 파일도 로컬에서 갱신한다.

| 커맨드 | 역할 | 핵심 데이터 타입 | 데이터 파일 |
|--------|------|-----------------|------------|
| `/new-work` | 플레이그라운드 Work 추가 | `WorkItem` | 서비스 앱 + `apps/portfolio/app/(portfolio)/playground/_sections/Works/data.ts` |
| `/new-interaction` | 인터랙션 랩 Interaction 추가 | — | `apps/portfolio/app/(portfolio)/playground/_sections/Interactions.tsx` |
| `/new-research` | 인터랙션 랩 Research 추가 | `ResearchRecord` | `apps/portfolio/app/(portfolio)/interaction-lab/_sections/data.ts` |
| `/new-note` | 엔지니어링 노트 항목 추가 | `EngineeringEntry` | `apps/portfolio/app/(portfolio)/engineering-note/_sections/data.ts` |

**`/new-work` 절차 (2곳 편집):**

1. 서비스 앱에 컴포넌트 추가 — `apps/services/components/works/<N_Name>/`
2. 서비스 앱에 라우트 추가 — `apps/services/app/<name>/page.tsx` (`metadata` 포함, Work 컴포넌트를 풀페이지로 렌더)
3. 포트폴리오 `data.ts` 에 항목 추가 — `{ id, title, description, period, platforms, thumbnail, embedPath, path }` (**`content` 필드 없음** — 라이브 컴포넌트가 아닌 iframe 참조)
4. 썸네일을 `apps/services/public/playground/` 와 `apps/portfolio/public/playground/` **양쪽**에 추가

**동기화 규칙:** 위 데이터 타입(`WorkItem`, `ResearchRecord`, `EngineeringEntry`) 또는 컴포넌트 패턴(`InteractionCard` props 등)이 변경되면, 대응하는 커맨드 파일(`.claude/commands/new-*.md`)의 예시 코드도 함께 업데이트해야 한다. `WorkItem` 은 도메인 분리로 `content` 필드가 사라지고 `embedPath: string` 이 추가됐다(`path?` 는 유지).

**서비스 앱 안내 문구 동기화 규칙 (AdSense 대응):** 서비스 앱의 설명 텍스트는 실제 동작을 그대로 옮긴 것이라, 기능이 바뀌면 함께 고쳐야 한다.

- 도구의 기능·단축키·수치·UI 라벨·저장 방식이 바뀌면 → 그 라우트의 `apps/services/app/<service>/guide.ts`(사용 방법·알아 두면 좋은 점·FAQ)와 `apps/services/lib/tools.ts`의 `TOOLS` 항목(`desc`·`tags`)을 확인하고 고친다. 변경 때문에 해당 카테고리의 `CATEGORIES` `description`이 사실과 달라지면 그것도 고친다. 없는 기능은 쓰지 않는다.
- `TOOLS[].desc`(서비스 부제)를 바꾸면 → 포트폴리오 `apps/portfolio/app/_home/data.ts`의 `TOY_SUMMARIES`도 같게 고친다(메인 토이 카드·PDF 마지막 장에 쓰임). PDF에 나오는 토이면 `public/portfolio.pdf`도 다시 내보낸다.
- `localStorage`/`IndexedDB` 키를 추가·변경·삭제하거나, 쿠키·외부 스크립트·외부 요청(CDN, 분석 도구 등)을 추가하면 → `apps/services/app/privacy/page.tsx`의 `STORAGE_ITEMS`와 "외부 서비스로 전송되는 정보" 항목을 갱신한다.
- 새 서비스를 추가하면(`/new-work`) → `guide.ts`를 만들어 페이지를 `<ToolShell guide={...}>`로 감싸고, `lib/tools.ts`의 `TOOLS`에 `slug`·`category`·`title`·`desc`·`tags`·`thumb`를 넣고(새 카테고리가 필요하면 `CATEGORIES`에 추가), 저장 키가 있으면 개인정보처리방침에도 추가한다.
- 도구 페이지는 `ToolShell`(상단 40px 바: 홈 링크·개인정보처리방침·'사용 안내' 버튼) 아래로 `<main className="min-h-0 flex-1 ...">`이 남은 화면을 채우고, 페이지는 스크롤하지 않는다. 설명은 '사용 안내' 드로어(`GuideDialog`, `<dialog>`) 안의 `ToolGuide`로 보이며, 닫혀 있어도 서버 렌더링되어 초기 HTML에 들어간다. 화면에 안 보이는 크롤러 전용 텍스트는 Google 스팸 정책(숨겨진 텍스트) 위반이므로 쓰지 않는다.
- 공통 푸터(`SiteFooter`)는 콘텐츠 페이지(메인·`/category/[id]`·`/privacy`)에만 둔다 — 루트 layout에 넣으면 도구 페이지가 다시 스크롤된다.
- 서비스 페이지 광고는 `ToolShell`의 `AdSlot`(헤더 바로 아래, 모바일 전용 320×50 칸) 한 곳에만 둔다. 광고 단위 ID는 `NEXT_PUBLIC_ADSENSE_TOOL_SLOT` 환경 변수로 켜며, 비어 있으면 렌더하지 않는다. 실수 클릭 정책 때문에 서비스 하단·조작 UI 옆에 광고를 두지 않고, '광고' 라벨·높이 예약·미채움 시 접기·낮은 화면/iframe에서 숨김을 유지한다. 자동 광고는 서비스 페이지에서 끄거나 오버레이 형식(앵커·전면)을 꺼야 서비스를 덮지 않는다.

## Interaction Guidance Policy

When the user asks about implementing a new interaction, **do not write the answer files directly**. Instead, provide a learning guide that covers:

1. Core visual concept — what CSS/JS techniques are involved and why
2. HTML structure — what elements are needed (not the actual markup)
3. CSS approach — key properties/values with brief explanation
4. JS logic — algorithm/pseudocode or step-by-step hints
5. Suggested implementation order

The user will implement it themselves. Only provide actual code if explicitly asked.

## Writing Guidelines

프로젝트 내 모든 설명 문구(Work `description`, Research `summary`/`findings`, Engineering Note `problem`/`approach`/`outcome`, 인터랙션 tooltip 등)는 장황한 표현 대신 명확하고 직관적인 한국어로 쓴다.

- 번역투("~에 대해", "~를 통해", "~에 있어") 피하고 조사로 직결한다
- 같은 단어·구를 문장 안에서 반복하지 않는다 (예: "A가 제공됩니다. A를 활성화하면" → "A를 제공합니다. 활성화하면")
- "~할 수 있다", "~것이다", "~가능합니다" 같은 간접 표현은 실제로 가능성·선택지를 뜻할 때만 쓰고, 단정 가능한 사실은 단정형으로 쓴다
- 고유명사·수치·기술 용어(반응식, API명 등)는 그대로 보존한다 — 문체만 다듬고 의미는 절대 바꾸지 않는다
- 새 설명 문구를 추가하거나 기존 문구를 다듬을 때는 `humanize-korean` 스킬(plugin: `im-not-ai/humanize-korean`)의 원칙을 따른다
