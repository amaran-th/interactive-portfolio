# PDF 포트폴리오 덱 정리와 설명 도식

인사담당자용 PDF 포트폴리오(`/pdf`, 960×540 12장)를 "읽히는 레이아웃" 기준으로 다시 정리하고, 사례 장 오른쪽을 주제를 이해시키는 설명 도식으로 바꿨다. 같은 도식을 사이트 슬라이드에서도 쓴다.

## 덱 구성

- **1장**
  - 자기소개와 기본 이력(`PROFILE.facts`)
  - `TIMELINE`의 경력·수상을 따로 묶어 각각 최신순으로 둔다
  - 보유 기술에는 주력 기술 범례를 붙인다
  - 경력은 입사·퇴사 이벤트가 아니라 기간으로 적는다(`2025.03 – 2026.09(1년 7개월)`)
- **2~11장** — `DECK_PROJECTS`에 적은 사례마다 한 장
  - 구성: 머리줄(묶음 · n/m · 성격 · 기간) → 제목·요약 → 성과 수치 한 줄 → 문제·해결·결과 → 오른쪽 그림 하나
  - 성과 수치는 상자 없이 세로 선으로만 나눈다
  - 묶음마다 색 하나(`TONES`)로 같은 프로젝트 장끼리 묶는다
- **12장**
  - 커뮤니티 운영
  - 토이 프로젝트(`DECK_TOYS`): 주소는 글자 단위로 줄바꿈한다
  - GitHub·기술 블로그 링크
- `/pdf` 머리줄에는 '← 사이트로'와 'PDF 내려받기'만 둔다. 인쇄 대화상자 대신 `npm run pdf -w apps/portfolio`로 미리 만든 `public/portfolio.pdf`를 내려받게 한다.
- PDF 뷰어에서 사각형 박스로 보이는 그림자·투명도·필터·그라디언트는 덱에서 쓰지 않는다.

## 그림 고르기 — `caseFigure`

수치 막대처럼 왼쪽 글·수치를 되풀이하는 그림은 쓰지 않는다. 아래 순서에서 처음 걸리는 하나를 쓴다.

1. 사례에 정한 설명 도식(`CaseStudy.figure`)
2. 실제 화면 캡처
3. 장의 설명 도식(`Section.figure`)
4. 단계 흐름(`FLOWS`)
5. 타일 도식
6. 앞쪽 장의 전·후 비교나 단계

## 설명 도식 — `slides/explainers.tsx`

`figures.tsx`의 `LightFigure`가 `FigureId`로 고른다. 강조색은 `--fig-accent`·`--fig-tint`로 받는다(사이트는 `--s-accent`, 덱은 묶음 색).

| id | 내용 |
|----|------|
| `gis-lod` | 마커(파노라마 촬영 지점 핀)가 무엇인지 설명한다. 줌 16 개요 화면에서 1,350개를 약 44px 칸마다 대표 하나씩 남겨 101개로 줄이고, 줌 18 이상에서는 전부 보여 준다 |
| `gis-raster` | 벡터 지도(기기가 모양 데이터를 직접 그림)와 래스터 지도(서버가 그린 이미지 타일을 붙임)를 대비한다. 확대 동작 중에는 늘려 보여 주고, 200ms 멈추면 한 번만 새로 그린다 |
| `gis-georef` | DXF 라벨 위치를 도면 대비 비율로 바꾸고, 네 모서리 GPS 사이 같은 비율 지점을 위도·경도로 삼는다 |
| `agent-arch` | 편집기 ↔ AI 에이전트(AG-UI SSE `STATE_SNAPSHOT`) → 계층 순서 API 호출 → DB |
| `refactor-inject` | 상태별 정적 페이지 → 공통 흐름 하나 + 상태별 차이 주입 |

## GIS Viewer 3D 사례(`gis-3d`)

사내 Task Backlog 티켓의 사실만으로 구성했다.

- NWD 3D 모델을 웹에서 여는 세 경로를 비교했다
  - Navisworks + IFC
  - APS Model Derivative: 변환 1회 약 $4.5
  - HOOPS SDK: 연 $6.5만~$10만
- 로드뷰 라이브러리를 비교했다: three.js / Photo Sphere Viewer / Marzipano
- 파노라마 핫스팟을 구현했다
  - GPS 수평 거리로 크기·위치 보정
  - 연결·근접·스카이뷰 핫스팟
  - 5~50m 반경 조절
  - 정북 보정(`northOffset`)

## 기간 표기 — `_home/period.ts`

`withDuration`은 `YYYY.MM – (YYYY.)MM` 범위 뒤에 '(X개월)', '(X년 X개월)'을 붙인다. 시작·끝 달을 모두 센다. 이미 괄호가 붙은 범위와 단일 날짜는 그대로 둔다.

## 관련 코드

- `apps/portfolio/app/_home/deck/build.ts` — 덱 모델: 성과 수치 고르기, `caseFigure`
- `apps/portfolio/app/_home/deck/DeckSlides.tsx` — 1장, 사례 장, 마지막 장 렌더링
- `apps/portfolio/app/_home/slides/explainers.tsx` — 밝은 설명 도식 5종
- `apps/portfolio/app/_home/slides/figures.tsx` — `LightFigure`, `FIGURE_TITLES`
- `apps/portfolio/app/_home/slides/flows.ts` — 단계 흐름 데이터(사이트 어두운 도식과 덱이 공유)
- `apps/portfolio/app/_home/period.ts` — 기간 표기
- `apps/portfolio/app/pdf/page.tsx` — `/pdf` 페이지, 인쇄 규칙
- `apps/portfolio/scripts/export-pdf.mjs` — Playwright로 `public/portfolio.pdf` 내보내기
