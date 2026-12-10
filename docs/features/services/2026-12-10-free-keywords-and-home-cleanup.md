# 서비스 '무료' 검색 키워드와 메인 화면 정리

## 검색 키워드
- 밤티 면접 시뮬레이션: 검색 결과 제목을 '밤티 면접 시뮬레이션 — 무료 모의면접 사이트'로, description 앞에 '가입 없이 바로 쓰는 무료 모의면접 사이트.'를 붙였다. `metadata.keywords`도 두지만 구글은 거의 쓰지 않으므로, 서버 렌더링되는 사용 안내 첫 문단에도 같은 말을 넣었다. AI 분석 기능이 없으므로 'AI 면접'은 넣지 않는다.
- `TOOLS[].tags` 맨 앞에 모두 '무료'를 둔다(사이트 안 검색용). 글자수 세기에는 '취준'·'자동저장'을 더했다.

## 메인 화면
- 썸네일 타일·검색창(`STICKER`)의 어긋난 그림자를 없앴다. 마우스를 올리면 타일이 살짝 뜬다.
- 카테고리 라벨은 칩 대신 굵은 글자 + '(n)' 개수.
- 해파리 캐릭터(애니메이션, 도트 그림)를 머리 띠에 넣어 봤지만 빼기로 했다.

## 관련 코드
- `apps/services/app/bamti-interview/page.tsx`, `guide.ts` — 제목·설명·키워드
- `apps/services/lib/tools.ts` — 검색 태그
- `apps/services/app/page.tsx` — 카테고리 라벨
- `apps/services/app/_components/ToolCard.tsx` — `STICKER`

## 밤티 면접 썸네일
- 말풍선('긴장 완화!' 별, '무료!' 타원)을 약 1.3~1.4배로 키웠다. 썸네일은 원본 소스 없는 PNG라 같은 자리에 큰 말풍선을 다시 그려 덮었다(글꼴 Pretendard Black). 서비스·포트폴리오 `public/playground/bamti-interview.png` 두 곳에 같은 파일을 둔다.
