import { WorkItem } from "./Work";

export const works: WorkItem[] = [
  {
    id: 1,
    title: "뜨개뜨개",
    description: `'한컴 타자 연습'에서 착안한 뜨개질 컨셉 플래시 게임입니다.

🎯 챌린지 모드: 난이도별로 10x10, 20x20 도안이 있습니다.
    - 🌱 EASY 난이도: 주어진 도안을 따라 알맞은 색상으로 작품을 완성합니다.
    - ⭐️ NORMAL 난이도: 새로운 코를 뜰 때마다 일정 확률로 '잘못 뜬 코'가 떠집니다. 잘못 뜬 코가 없도록 풀었다 지우는 패턴을 반복해 작품을 완성합니다.
    - 🔥 HARD 난이도: 뜰 수 있는 코의 종류가 늘어나, 코 종류를 전환하는 인터랙션이 추가됩니다.

🎨 자유 모드: 다양한 색상과 코 종류를 조합해 길이 제한 없이 나만의 작품을 만들 수 있습니다.

특징:
- 색약 사용자를 위한 색약 모드를 제공합니다. 활성화하면 플레이에 사용되는 팔레트 색상이 바뀝니다.
- 배경음악과 효과음을 제공합니다.
- 데스크탑 모드에서는 키보드 단축키로도 플레이할 수 있습니다.
      `,
    period: "2026.04.02 - 04.19",
    platforms: [
      { type: "pc", specialized: true },
      { type: "mobile", specialized: true },
    ],
    embedPath: "/knit-muffler",
    thumbnail: "/playground/knit-muffler.png",
    path: "/knit-muffler",
  },
  {
    id: 2,
    title: "비주얼 노벨 스튜디오",
    description: `캐릭터와 배경 이미지를 업로드하고, 컷마다 등장 캐릭터·발화자·대사를 설정해 간단한 비주얼 노벨을 만들 수 있는 도구입니다.

  🖼️ 자산 등록: 캐릭터(이름 + 이미지)와 배경 이미지를 편집 중에도 자유롭게 추가할 수 있습니다.

  ✂️ 컷 편집: 컷마다 배경 선택, 등장 캐릭터 선택, 발화자(캐릭터 또는 나레이션) 지정, 대사 입력이 가능합니다.

  ▶️ 재생 모드: 완성된 비주얼 노벨을 순서대로 감상합니다. 클릭 또는 키보드로 컷을 넘길 수 있습니다.`,
    period: "2026.04.20 - 07.24",
    platforms: [{ type: "pc", specialized: true }, { type: "mobile" }],
    embedPath: "/visual-novel-studio",
    thumbnail: "/playground/visual-novel-studio.png",
    path: "/visual-novel-studio",
  },
  {
    id: 3,
    title: "별들은 굉장한 빛메이커이다",
    description: `별 하나의 일생을 실시간으로 유지하는 항성 시뮬레이션입니다. 정해진 목표나 엔딩 없이, 별이 태어나 늙고 초신성으로 죽은 뒤 새 성운에서 다시 태어나는 과정이 끝없이 이어집니다.

  ⚖️ 평형 유지: 별은 중력과 융합이 내는 복사압의 줄다리기로 버팁니다. 성운을 탭해 수소를 모으고 반응로를 지어 융합을 유지하세요. 출력이 중력을 못 따라가면 안정도가 떨어지고 별이 수축합니다.

  🏭 실제 핵합성: 반응로는 실제 반응식 그대로 작동합니다. 4 H → He(pp-연쇄), 3 He → C(삼중 알파), C + He → O, C + C → Ne, O + O → Si, Si + Si → Fe 등 — '같은 것 두 개' 식으로 단순화하지 않고 실제 재료와 개수를 반영했습니다. 융합 에너지로 반응로를 '많이' 지어 생산 라인의 균형을 맞추는 것이 핵심입니다.

  🌟 별의 진화: 헬륨이 생기는 순간 주계열성이 되고, 헬륨 연소부터 적색거성·적색 초거성으로 늙어갑니다.

  💥 조건부 초신성: 철 코어가 한계를 넘거나 안정도가 0이 되면 초신성이 자동으로 발동합니다. r-과정으로 금·백금·우라늄을 우주에 흩뿌리고, 질량에 따라 중성자별 또는 블랙홀을 남긴 뒤 다음 세대 별이 이어집니다.

  특징:
  - 세대와 누적 중원소가 계속 쌓이는 연속 시뮬레이션입니다.
  - localStorage 자동 저장 + 오프라인(닫아둔 시간) 생산 보정을 지원합니다.
  - 캔버스 기반 우주 배경과 실시간으로 진화하는 별 연출을 담았습니다.`,
    period: "2026.06.27 - ",
    platforms: [{ type: "pc" }, { type: "mobile" }],
    hidden: true,
    embedPath: "/stellar-forge",
    thumbnail: "/playground/stellar-forge.png",
    path: "/stellar-forge",
  },
  {
    id: 4,
    title: "올해의 영수증 만들기",
    description: `올해의 목표와 하위 항목을 관리하고, [인쇄하기]를 누르면 지금까지의 달성 현황을 감열지 영수증으로 출력해주는 모바일 중심 도구입니다. 달성 정도는 퍼센트가 아니라 금액(₩)으로 결산됩니다.

  🧾 금액으로 보는 결산: 하위 항목 1칸의 정가는 ₩10,000으로 고정되어, 달성할 때마다 그만큼 '결제'되어 TOTAL PAID가 쌓입니다. 항목 유형은 체크(달성/미달성)와 진행률(현재/목표) 두 가지로, 진행률은 달성한 비율만큼 부분 결제됩니다.

  ✏️ 편집: 목표와 하위 항목을 추가·삭제하고, 드래그 핸들로 순서를 바꿀 수 있습니다(모바일 터치 지원). 모노톤/다크 두 가지 영수증 스타일 중 선택할 수 있습니다.

  🖨️ 인쇄 & 저장: [인쇄하기]를 누르면 톱니 절취선 영수증이 프린터에서 나오는 연출과 함께 출력됩니다. [이미지로 저장]으로 여백까지 포함해 PNG로 내려받을 수 있습니다.

  특징:
  - 입력한 목표는 자동 저장되어 새로고침 후에도 유지됩니다.`,
    period: "2026.07.05 - 11.24",
    platforms: [{ type: "mobile", specialized: true }, { type: "pc" }],
    embedPath: "/yearly-receipt",
    thumbnail: "/playground/yearly-receipt.png",
    path: "/yearly-receipt",
  },
  {
    id: 5,
    title: "네모네모빔",
    description: `레트로 PC 컨셉으로 디자인된 픽셀아트 편집기입니다. 저장한 작품이 PC 바탕화면처럼 아이콘으로 쌓입니다.

  🖥️ 바탕화면 UI: 저장된 작품이 아이콘으로 표시되고, 더블클릭하면 편집창이 열립니다. 빈 곳을 우클릭하거나 편집기 프로그램을 더블클릭하면 새 작업을 시작할 수 있습니다.

  🖌️ 편집 도구: 펜슬·지우개·채우기·스포이트, 직선·사각형·원 도형 툴, 좌우/상하 대칭 드로잉, 선택·이동·복사-붙여넣기, 색상/알파 기준 자동 선택을 지원합니다. 단축키로 대부분의 작업이 가능합니다.

  📷 이미지 import: 사진을 업로드하면 픽셀 크기와 안티에일리어싱을 조절하며 미리보기로 확인한 뒤 가져올 수 있습니다. 추출된 색상은 대표색 개수로 자동/수동 병합해 팔레트를 정리합니다.

  💾 내보내기: PNG·SVG·JPG로 내보낼 수 있고, 저장한 작품은 비주얼 노벨 스튜디오 등 다른 Work에서 그대로 재사용됩니다.`,
    period: "2026.07.10 - 11.25",
    platforms: [{ type: "pc", specialized: true }, { type: "mobile" }],
    embedPath: "/nemo-nemo-beam",
    thumbnail: "/playground/nemo-beam.png",
    path: "/nemo-nemo-beam",
  },
  {
    id: 6,
    title: "자산 시뮬레이터",
    description: `현재 자산을 입력하고 수입·지출·이체 일정을 설정하면, 슬라이더로 미래 시점을 넘기며 예상 자산 추이를 확인하는 도구입니다.

  📊 다중 자산군: 자산을 그룹으로 묶어 관리하고, 그룹별 구성 비율과 전체 추이를 함께 봅니다.

  💸 유연한 현금흐름: 수입·지출 항목마다 반복(무기한·기한·횟수) 또는 일시 발생을 선택할 수 있고, 지출에도 그룹을 지정할 수 있습니다.

  🔀 이체 규칙: 자산군 간 자금 흐름을 정기 또는 일시로 설정할 수 있어 예적금 만기, 전세보증금 반환 같은 일회성 변동도 반영하고, 흐름도에서 그 달의 이체 내역을 확인할 수 있습니다.`,
    period: "2026.08.18 - 11.25",
    platforms: [{ type: "pc" }, { type: "mobile" }],
    thumbnail: "/playground/asset-simulator-round.png",
    embedPath: "/asset-simulator",
    path: "/asset-simulator",
  },
  {
    id: 7,
    title: "문자 인코딩 변환기",
    description: `글자를 넣으면 유니코드 코드포인트와 UTF-8, UTF-16, EUC-KR, ASCII 바이트를 확인하고, 코드나 바이트를 넣으면 글자로 되돌리는 도구입니다.

문자마다 인코딩 결과를 표로 보여 주며, 16진수·10진수·2진수 표기를 고르고 결과를 복사할 수 있습니다. 계산은 브라우저 안에서만 처리합니다.`,
    platforms: [{ type: "pc" }, { type: "mobile" }],
    embedPath: "/text-encoding",
    thumbnail: "/playground/text-encoding.png",
    path: "/text-encoding",
  },
  {
    id: 8,
    title: "색상 추출기",
    description: `이미지나 화면에서 원하는 지점의 색을 뽑아 HEX, RGB, HSL 코드로 확인하는 도구입니다.

이미지에서 많이 쓰인 색으로 팔레트를 만들고, 직접 색을 모아 나만의 팔레트를 구성할 수 있습니다. 결과는 PNG로 저장할 수 있습니다.`,
    platforms: [{ type: "pc" }, { type: "mobile" }],
    embedPath: "/color-picker",
    thumbnail: "/playground/color-picker.png",
    path: "/color-picker",
  },
  {
    id: 9,
    title: "모노리즘",
    description: `칩을 뒤집고 빼거나 놓으며 앞뒷면을 조합해 만드는 모자이크 아트입니다.

칩 모양과 색을 고르고, 확대·이동하며 판을 꾸밀 수 있습니다. 작업은 저장하고 나중에 다시 이어서 편집할 수 있습니다.`,
    platforms: [{ type: "pc" }, { type: "mobile" }],
    embedPath: "/monorism",
    thumbnail: "/playground/monorism-chips.png",
    path: "/monorism",
  },
  {
    id: 10,
    title: "조명 연습실",
    description: `무대와 객석을 꾸미고 조명기를 배치해 조명 큐를 만들고 재생하는 무대 조명 시뮬레이터입니다.

무대 형태와 객석, 인물·소품·조명기를 설정하고 객석 시점과 평면도에서 빛을 확인할 수 있습니다.`,
    platforms: [{ type: "pc" }, { type: "mobile" }],
    embedPath: "/stage-lighting",
    thumbnail: "/playground/stage-lighting.png",
    path: "/stage-lighting",
  },
  {
    id: 11,
    title: "글자수 세기",
    description: `글을 쓰거나 붙여 넣는 즉시 공백 포함·공백 제외 글자 수, 바이트, 단어, 줄·문단 수를 세는 도구입니다.

  🎯 분량 제한: 글자 수 제한과 기준(공백 포함·공백 제외·바이트)을 정하면 입력칸 아랫변 막대와 숫자로 보여 주고, 넘친 부분은 입력칸에서 빨갛게 칠합니다.

  ✂️ 부분 세기: 글 일부를 드래그해 고르면 고른 부분만 따로 셉니다.

  📝 문항·메모: 입력칸 위에 자기소개서 문항을 붙여 두면 적힌 분량("500자 이내")으로 제한을 바로 정하고, 옆 메모장에 쓸 내용을 적어 둡니다.

  🔢 세는 방식: 이모지처럼 여러 문자가 합쳐진 글자도 보이는 대로 한 글자로 셉니다. 바이트는 한글 2바이트 방식과 UTF-8 두 가지로 보여 줍니다.

  특징:
  - 브라우저 맞춤법 검사를 스위치로 켭니다.
  - 쓰던 글·문항·메모와 설정은 자동 저장되어 새로고침 후에도 유지됩니다.`,
    period: "2026.11.16 - 11.24",
    platforms: [{ type: "pc" }, { type: "mobile" }],
    embedPath: "/char-counter",
    thumbnail: "/playground/char-counter-round.png",
    path: "/char-counter",
  },
  {
    id: 12,
    title: "49년만에 도달한 1일",
    description: `보이저 1호가 지구에서 1광일(25,902,068,356km)에 닿은 2026년 11월 18일을 기념해 만든 8비트 연대기입니다.

  🛰️ 한 줄 연대기: 1977년 발사부터 목성·토성, 창백한 푸른 점, 카메라를 끈 날, 성간 공간 진입을 지나 1광일까지 기록 16개를 한 줄로 잇습니다. 보이저는 화면 가운데에 머물고 기록이 밑으로 지나갑니다.

  📍 거리 패널: 스크롤하는 지점의 지구 거리(km·AU)와 빛으로 걸리는 시간을 보여 줍니다. 막대는 태양~지금 보이저를 실제 비율로 펼치고, 레이더는 황도면 위 실제 3D 경로를 그립니다. 거리·궤적은 NASA/JPL Horizons 데이터에서 받았습니다.

  🎬 엔딩: 1광일 너머로 넘어가면 크레딧이 한 장씩 뜨고, 별빛이 꺼진 뒤 지구로 돌아갈 수 있습니다.

  💿 골든 레코드: 실어 보낸 음반의 사진, 담긴 그림·인사말·소리·음악 27곡, 표지 그림 해설을 번호를 눌러 봅니다.

  🖼️ 원본 사진: NASA Photojournal 원본 JPEG 9장을 변환 없이 씁니다. 누르면 원본 픽셀 크기로 열립니다.

  특징:
  - 날짜·거리·설명은 NASA 원문에 적힌 값만 옮겼습니다.
  - 휠·드래그·방향키·버튼으로 이동합니다.`,
    period: "2026.11.21",
    platforms: [{ type: "pc" }, { type: "mobile" }],
    embedPath: "/voyager",
    thumbnail: "/playground/voyager.png",
    path: "/voyager",
  },
  {
    id: 13,
    title: "밤티 면접 시뮬레이션",
    description: `면접장과 면접관, 질문을 직접 꾸며 놓고 혼자 모의 면접을 보는 서비스입니다. 실사 사진을 오려 붙인 마트 포장지 같은 촌스러운 디자인입니다.

  🎬 프롤로그: 처음 들어오면 비주얼 노벨처럼 대사창으로 서비스를 소개합니다. 건너뛸 수 있습니다.

  ⚙️ 사전 셋팅: 면접장 배경, 면접관의 성별·나잇대·표정과 이름·직함을 고르거나 사진을 직접 올립니다. 질문은 카테고리로 묶고 꼬리 질문을 달며, 순서대로·랜덤 진행과 질문 수를 정합니다. 목소리(TTS)와 카메라·마이크도 미리 확인합니다.

  🚪 모의 면접실: 책상 위 명찰과 함께 면접관이 기다리고, 질문을 대사창에 띄우며 소리 내어 읽습니다. '시작하기'부터 내 모습을 녹화하고, 끝나면 소요 시간과 질문별 시작 시각, 영상 내려받기 버튼이 나옵니다.

  특징:
  - 질문은 브라우저 음성(Web Speech API)으로 읽고, '고오급 목소리'를 받으면 음성 합성 모델(Supertonic 3)을 기기 안에서 돌려 더 자연스럽게 읽습니다.
  - 녹화는 브라우저의 MediaRecorder로 하고, 카메라 화면과 녹화 영상은 서버로 보내지 않습니다.
  - 일본어판(/bamti-interview/ja)도 있습니다.`,
    period: "2026.12.07 - ",
    platforms: [{ type: "pc" }, { type: "mobile" }],
    embedPath: "/bamti-interview",
    thumbnail: "/playground/bamti-interview.png",
    path: "/bamti-interview",
  },
];
