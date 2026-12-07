# 밤티 면접 시뮬레이션 — 일본어판과 사진 배경

새 서비스 '밤티 면접 시뮬레이션'(`/bamti-interview`)에 일본어판을 더하고, 면접장 배경을 사진 카드로 고르게 바꿨다. 배경 사진 속 책상을 면접실 책상으로 그대로 쓴다.

## 일본어판

- 경로는 `/bamti-interview/ja`. `ToolShell`의 언어 선택기(모바일 약칭 KR/JP)와 `alternates.languages`(hreflang)로 두 판을 잇는다.
- 문구는 `lang.ts`의 `tr(한국어, 일본어)`로 고른다. 맨 위 `BamtiInterview`가 렌더할 때 `setLang`으로 언어를 정한다. 페이지가 언어별로 정적이라 모듈 변수로 충분하다.
- 설정 저장 키는 `bamti-interview-settings-ja`로 나눈다. 일본어 기본 질문·면접관(栗田バムティ / 人事部長)은 `defaultSettings("ja")`에 있다.
- 제목 글꼴은 Black Han Sans 뒤에 Dela Gothic One을 붙인 스택(`--font-bamti-stack`)이다. 일본어 글자만 Dela Gothic으로 그린다.
- 기본 목소리는 `ja-JP` 목소리를 고르고, 고오급 목소리(Supertonic 3)는 `<ja>` 태그로 일본어를 읽는다.

## 음성 로딩 표시

- 대사마다 id를 매겨 가장 최근 대사만 '목소리가 나왔다'를 표시하게 했다. 끊긴 앞 대사가 늦게 끝나며 표시를 덮어쓰던 문제를 막는다.
- 크롬이 utterance 이벤트를 빠뜨리는 경우를 대비해 참조를 모듈 변수로 붙잡고, `speechSynthesis.speaking`을 주기적으로 확인한다.

## 사진 배경과 책상

- 2×2 묶음 사진 `background.png`를 4장(`room/{meeting|executive|cafe|startup}.jpg`, 1280×720)으로 잘랐다.
- 배경 선택은 얼굴 고르기와 같은 사진 카드(`FaceCard`에 `aspect` 추가)다. 순서는 밤티 → 사진 4장 → 직접 올리기.
- 사진마다 책상 앞 모서리 높이(`ROOM_DESK`)를 재 두고, `Stage.tsx`의 `deskLayout`이 그 모서리를 그림 책상 윗변(위에서 70%)에 맞춘다.
  - 사진 높이 = `max(100cqw * 9/16, 0.7 / 모서리비율 * 100cqh)` — 가로를 채우면서 모서리 위쪽이 화면 위까지 닿는 크기. 천장이 조금 잘린다.
  - 사진 아래 남는 칸은 같은 사진을 배경으로 깔고 `background-size` 높이를 `남는 칸 / 0.03`으로 줘서 맨 아래 3% 띠(책상 면)를 늘려 채운다.
  - 대사창이 화면 아래를 덮으므로 책상을 70%까지 올려야 명패와 책상 모서리가 보인다.
- 밤티 배경과 직접 올린 사진은 책상 위치를 모르므로 그림 책상을 그린다(`photoDeskLine`이 null).

## 그 밖

- 대사창의 카테고리·꼬리 질문 꼬리표를 없앴다(`DialogueBox`의 `sub` 제거).
- PDF 포트폴리오 토이 목록 `DECK_TOYS`에 `/bamti-interview`를 맨 앞에 추가했다.

## 관련 코드
- `apps/services/components/works/14_BamtiInterview/lang.ts` — 언어 상태와 `tr`
- `apps/services/components/works/14_BamtiInterview/interview.ts` — `defaultSettings(lang)`, `ROOM_DESK`, `photoDeskLine`
- `apps/services/components/works/14_BamtiInterview/Stage.tsx` — `deskLayout`, 사진 책상 배치
- `apps/services/components/works/14_BamtiInterview/Setup.tsx` — 배경 사진 카드 `RoomPanel`
- `apps/services/components/works/14_BamtiInterview/media.ts` — 언어별 목소리, 크롬 utterance 대응
- `apps/services/public/bamti-interview/tts-worker.js` — 언어 태그
- `apps/services/app/bamti-interview/ja/page.tsx` — 일본어판 라우트
- `apps/services/app/_components/ToolShell.tsx` — 언어 선택기

## 소개 문구

- 한 줄 소개는 '가성비 모의 면접 시뮬레이션'이다. 서비스 부제(`apps/services/lib/tools.ts`)와 포트폴리오 `TOY_SUMMARIES`(토이 카드·PDF 마지막 장)를 같은 문구로 둔다.
- 플레이그라운드 설명은 브라우저 음성, 기기 안에서 도는 고오급 목소리, 서버로 보내지 않는 녹화, 일본어판을 적는다.

## AI 생성 이미지 고지

- 면접관·배경·손 이미지는 모두 AI 생성이므로 공식 고지문 말투로 밝힌다: 메인 화면 아래(`MainMenu.tsx`), 사전 셋팅의 면접관·면접장 안내(`Setup.tsx`), 사용 안내 'AI 생성 이미지 안내', 플레이그라운드 설명.
- 메인 포장지 최소 높이를 `min(780px, 100% - 64px)`로 두어 모바일에서도 고지문이 첫 화면에 보이게 한다.

## 프롤로그 대사

- 선택지 답변과 소개 대사 5줄을 새 문구로 바꿨다(`Prologue.tsx`, 일본어판 포함). 대사 수는 그대로 8개.
