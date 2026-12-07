// 랜딩(포트폴리오) 콘텐츠. 이력서(2026.11.30)와 이전 노션 포트폴리오(2025.11)에 적힌 사실만 옮긴다 — 수치·기간·기술명은 바꾸지 않는다.

export const PROFILE = {
  name: "송세연",
  handle: "amaranth",
  role: "SW Developer",
  headline: "AI로 반복 업무를\n프로세스로 바꾸는 개발자",
  intro:
    "정유 공정 작업 관리 플랫폼의 프론트엔드를 인턴부터 2년간 맡았습니다. 지도·좌표·그래픽 성능 문제는 원인을 찾아 구조부터 고쳤고, 반복되던 수작업은 자동화해 팀 공통 절차로 만들었습니다.",
  email: "songsy405@naver.com",
  github: "https://github.com/amaran-th",
  githubUser: "amaran-th",
  blog: "https://amaran-th.vercel.app",
  /** 이 포트폴리오 사이트 — PDF 포트폴리오 쪽 아래에 적는다 */
  site: "https://amaranth-portfolio.vercel.app",
  /** 토이 프로젝트 서비스 — PDF에 적는 공개 주소(로컬 환경 변수와 상관없이) */
  services: "https://lans-project.vercel.app",
  facts: [
    { label: "경력", value: "1년 7개월", note: "+ 인턴 6개월" },
    {
      label: "최종학력",
      value: "부산대학교 정보컴퓨터공학부 학사",
      note: "학점 4.11 / 4.5",
    },
    { label: "교육", value: "우아한테크코스 5기", note: "백엔드 과정 수료" },
    { label: "자격증/어학", value: "SQLD", note: "2024.04" },
  ],
};

const post = (slug: string) =>
  `https://amaran-th.vercel.app/${encodeURIComponent(slug)}`;

export type PostLink = { label: string; href: string };

/**
 * 실제 화면 캡처. 파일은 `public/projects/<프로젝트 id>/`에 두고 src는 `/projects/<id>/파일명`으로 적는다.
 * 고객사 화면은 민감 정보를 가린 캡처만 넣는다.
 */
export type Shot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

export const BELIEF =
  "AI는 개발자를 대체하기보다 반복 작업을 줄여, 사람이 검토와 기술적 판단에 집중하도록 돕는 도구여야 합니다.";

/** 일하는 방식 — 아래 사례들에서 반복해 드러난 패턴 */
export const PRINCIPLES = [
  {
    title: "요구사항이 바뀌어도 고칠 곳이 적은 구조를 만듭니다",
    body: "도면 교체 요구를 계기로 기능마다 제각각이던 좌표를 GPS 하나로 통일해, 도면이 바뀌어도 변환 코드 한 곳만 고치면 되도록 했습니다.",
    ref: "gps",
  },
  {
    title: "추측하지 않고 측정해서 원인을 찾습니다",
    body: "GPU 가속을 지원하지 않는 디바이스에서 지도가 끊기는 문제를 GPU를 끈 브라우저로 재현해 측정했습니다. 코드만 보고 세운 가설 두 개가 틀렸음을 확인했고, 측정으로 찾은 강제 리플로우부터 고쳤습니다.",
    ref: "gis-overlay",
  },
  {
    title: "반복되는 수작업은 자동화해 팀 공통 절차로 만듭니다",
    body: "API 명세가 바뀔 때마다 손으로 고치던 타입·호출 코드를 Claude Code 커맨드로 다시 생성하게 하고, 백엔드와 합의해 두 직군이 같은 절차를 씁니다. 동기화 시간은 30분에서 5분 미만으로 줄었습니다.",
    ref: "swagger",
  },
];

export type Metric = {
  label: string;
  context: string;
  before: { value: number; text: string };
  after: { value: number; text: string };
  /** 막대 길이를 로그 스케일로 그릴지 (차이가 수백 배일 때) */
  log?: boolean;
  /** 숫자가 클수록 좋은 지표 (fps 등) */
  higherIsBetter?: boolean;
  case: string;
};

export const METRICS: Metric[] = [
  {
    label: "API 동기화 작업 시간",
    context: "갱신 API 4~5개, 1회 동기화 · 프론트·백엔드 합계",
    before: { value: 30, text: "30분" },
    after: { value: 5, text: "5분 미만" },
    case: "swagger",
  },
  {
    label: "기준 좌표가 바뀔 때 고칠 곳",
    context: "GPS ↔ 픽셀 변환을 훅 하나로 모음",
    before: { value: 5, text: "5곳 이상" },
    after: { value: 1, text: "1곳" },
    case: "gps",
  },
  {
    label: "템플릿 구성 시간",
    context: "최소 2시간 → 요청 명령 10분 사례 · 규모별 변동",
    before: { value: 120, text: "2시간+" },
    after: { value: 10, text: "10분" },
    case: "agent",
  },
  {
    label: "커스텀 지도 첫 화면 데이터",
    context: "공장 도면 이미지 · 256px XYZ 타일링 전환",
    before: { value: 16.86 * 1024, text: "16.86MB" },
    after: { value: 28.6, text: "28.6KB" },
    log: true,
    case: "gis-tiles",
  },
  {
    label: "파노라마 첫 화면 데이터",
    context: "512px 시야 방향 타일링 + 저해상도 우선",
    before: { value: 34.32 * 1024, text: "34.32MB" },
    after: { value: 390, text: "390KB" },
    log: true,
    case: "gis-tiles",
  },
  {
    label: "마커 2만 개 · 지도 이동",
    context: "화면 밖 마커의 좌표 계산 생략",
    before: { value: 0.8, text: "0.8fps" },
    after: { value: 11.3, text: "11.3fps" },
    higherIsBetter: true,
    case: "gis-overlay",
  },
  {
    label: "개요 화면 이동 성능",
    context: "GPU 가속 미지원 환경 · 마커 LOD 적용",
    before: { value: 8.2, text: "8.2fps" },
    after: { value: 12.8, text: "12.8fps" },
    higherIsBetter: true,
    case: "gis-overlay",
  },
  {
    label: "GPU 가속을 지원하지 않는 디바이스 · 지도 확대 동작 중",
    context: "확대 동작 중엔 늘려 보여 주고 멈춘 뒤 반영",
    before: { value: 20, text: "약 20fps" },
    after: { value: 59, text: "약 59fps" },
    higherIsBetter: true,
    case: "gis-lowpower",
  },
];

export type TimelineItem = {
  date: string;
  title: string;
  org: string;
  kind: "work" | "edu" | "award" | "cert";
  note?: string;
  /** 관련 프로젝트로 가는 메인 앵커 — `p-<프로젝트 id>`(슬라이드가 열린다), `g-<묶음 id>` */
  ref?: string;
};

export const TIMELINE: TimelineItem[] = [
  {
    date: "2020.03",
    title: "정보컴퓨터공학부 입학",
    org: "부산대학교",
    kind: "edu",
  },
  {
    date: "2021.10",
    title: "언택트창의미래설계디딤돌사업 | 우수상",
    ref: "p-coding-hell",
    org: "부산대학교 혁신사업단",
    kind: "award",
    note: "C언어 학습 웹 게임 '코딩지옥' · 4인 팀 리더",
  },
  {
    date: "2023.02 – 11",
    title: "우아한테크코스 5기 백엔드 과정 수료",
    ref: "p-kerdy",
    org: "우아한테크코스",
    kind: "edu",
    note: "모바일 커뮤니티 앱 'Kerdy' 백엔드",
  },
  {
    date: "2024.02 – 08",
    title: "SW개발팀 조교 아르바이트",
    ref: "p-mileage",
    org: "부산대학교 소프트웨어융합교육원",
    kind: "work",
    note: "마일리지 웹사이트 유지보수 · 공식 사이트 QA",
  },
  {
    date: "2024.04",
    title: "SQLD 취득",
    org: "한국데이터산업진흥원",
    kind: "cert",
  },
  {
    date: "2024.04 – 05",
    title: "워밍업클럽 1기 프론트엔드 코스 완주 및 우수 러너 선정",
    org: "인프런",
    kind: "edu",
  },
  {
    date: "2024.02",
    title: "지역현안 Capstone Design 경진대회 | 최우수상",
    ref: "p-doore",
    org: "데이터기반 지역사회 문제해결형 AI인력양성사업단",
    kind: "award",
    note: "스터디·모임 운영 지원 웹서비스 '두레'",
  },
  {
    date: "2024.11",
    title: "부산디지털혁신아카데미 해커톤(Dev-ton) | 기술상",
    ref: "p-safety-monitor",
    org: "부산정보산업진흥원",
    kind: "award",
    note: "노인복지시설 안전사고 실시간 모니터링 플랫폼",
  },
  {
    date: "2024.09 – 2025.02",
    title: "웹 프론트엔드 개발자 인턴(현장실습)",
    ref: "g-refinery",
    org: "주식회사 비멕스",
    kind: "work",
    note: "정유 공정 작업 관리 플랫폼 SI 유지보수",
  },
  {
    date: "2025.03 – 2026.09",
    title: "웹 프론트엔드 개발자",
    ref: "projects",
    org: "주식회사 비멕스",
    kind: "work",
    note: "SI·자사 서비스 프론트엔드 개발·유지보수",
  },
  {
    date: "2025.08",
    title: "정보컴퓨터공학부 학사 졸업 · 학점 4.11 / 4.5",
    org: "부산대학교",
    kind: "edu",
  },
  {
    date: "2026.10",
    title: "정보처리기사 실기 응시",
    org: "한국산업인력공단",
    kind: "cert",
    note: "2026.12 합격 발표 예정",
  },
];

/** 슬라이드에 넣을 정적 도식 종류 */
export type VisualId = "gps" | "gis" | "swagger" | "agent";

/**
 * 슬라이드 한 장 분량의 이야기(PPT 양식).
 * 번호 붙은 제목 → 문제 도출 한 줄 → 왼쪽 자료(캡처·도식) + 오른쪽 라벨 행, 또는 단계 흐름.
 */
/** 어두운 장에 그리는 기존 도식 */
export type DiagramId =
  "gps" | "gis-tiles" | "gis-georef" | "swagger" | "agent";

/** 밝은 설명 도식(`slides/figures.tsx`의 `LightFigure`) — 사이트 장과 PDF 덱이 함께 쓴다 */
export type FigureId =
  | "doore-erd"
  | "gis-lod"
  | "gis-raster"
  | "gis-georef"
  | "agent-arch"
  | "refactor-inject";

export type Section = {
  title: string;
  /** 슬라이드 아래 칩 이름 */
  label?: string;
  problem?: string;
  /** '문제 도출' 없이 장 첫머리에 두는 한 줄 설명 */
  lead?: string;
  /** 있으면 이 장은 어두운 도식 장이 된다(번호 없음) */
  diagram?: DiagramId;
  /** side: 자료 왼쪽 + 라벨 행 오른쪽(기본), top: 큰 자료 위 + 라벨 행 아래 */
  layout?: "side" | "top";
  /** 수치판: 개선 전 → 개선 후 */
  metrics?: {
    label: string;
    before?: string;
    after: string;
    note?: string;
    /** 문제 상황의 수치(붉게) */
    bad?: boolean;
  }[];
  /** 개편 전·후 대비 */
  compare?: {
    before: { title: string; items: string[] };
    after: { title: string; items: string[] };
  };
  shots?: Shot[];
  figure?: FigureId;
  /** 단계 흐름: 누가(무엇이) → 무엇을 */
  steps?: { who: string; text: string }[];
  rows?: { label: string; items: string | string[] }[];
  /** 출처·기준 같은 작은 주석 */
  note?: string;
};

export type Focus =
  | "AI 활용"
  | "성능 개선"
  | "사용성 개선"
  | "구조 개선"
  | "기능 개발"
  | "협업 개선"
  | "설계"
  | "데이터 구축";

export type CaseStudy = {
  id: string;
  kicker: string;
  title: string;
  period?: string;
  stack: string[];
  /** 핵심 성격 — 프로젝트 줄에 칩으로 보인다 */
  focus: Focus;
  /** 한 줄 요약 */
  summary: string;
  /** 상황(기존 문제) — 여러 개면 목록으로 보인다 */
  context: string | string[];
  decision: string[];
  verification?: string[];
  result: string[];
  /** 블로그에 자세히 쓴 글 */
  posts?: PostLink[];
  images?: Shot[];
  visual?: VisualId;
  /** PDF 포트폴리오 사례 장 오른쪽 그림 — 없으면 덱이 캡처·도식 가운데서 고른다(`caseFigure`) */
  figure?: FigureId;
  /** 있으면 story 대신 이 장 구성으로 슬라이드를 만든다 */
  sections?: Section[];
};

export const CASES: CaseStudy[] = [
  {
    id: "gps",
    sections: [
      {
        label: "배경",
        title: "새 요구사항 앞에서 드러난 좌표 구조",
        problem:
          "고객사가 지도 도면 교체를 요구했습니다. 그런데 같은 '도면 위 한 점'을 기능마다 다른 단위로 저장하고 변환도 따로 하고 있어, 도면이 바뀌면 여러 곳을 함께 고쳐야 하는 구조였습니다.",
        rows: [
          {
            label: "좌표 단위 혼재",
            items:
              "작업위치·도로점유는 GPS, 도면 경계는 원본 이미지 픽셀, 비상대피로 마크업은 캔버스 픽셀로 저장",
          },
          {
            label: "흩어진 변환",
            items:
              "컴포넌트마다 선형 변환(remap)을 따로 호출해, 기준 좌표가 바뀌면 5곳 이상을 고쳐야 했음",
          },
          {
            label: "이중 관리",
            items:
              "전체 도면은 프론트 하드코딩 상수 3개, 상세 도면은 백엔드 데이터로 관리해 도면 종류 분기가 코드 곳곳에 퍼져 있었음",
          },
        ],
      },
      {
        label: "설계",
        title: "좌표의 기준은 GPS 하나, 변환은 한 곳에서",
        compare: {
          before: {
            title: "개편 전",
            items: [
              "기능마다 다른 좌표 단위",
              "변환 로직이 5곳 이상에 흩어짐",
              "도면이 바뀌면 여러 곳을 함께 수정",
            ],
          },
          after: {
            title: "개편 후",
            items: [
              "앱 안의 좌표를 GPS로 통일",
              "GPS ↔ 픽셀 변환을 훅 하나(useDrawingScale)로 모음",
              "도면이 바뀌어도 기준 범위만 바꾸면 됨",
            ],
          },
        },
        rows: [
          {
            label: "공통 부품",
            items:
              "픽셀 기반 도형을 GPS로 그리는 공통 부품 5종(DrawingCanvas·GpsMarker·GpsPolygon·MeterCircle·GpsBoundaryAdapter)으로 다시 작성",
          },
          {
            label: "전환 범위",
            items:
              "비상대피로 마크업 도형 12종, 작업위치 마킹·도로점유·작업현황맵·관리자 도면 등 약 11개 페이지",
          },
        ],
      },
      {
        label: "전환",
        title: "운영 화면을 멈추지 않고 교체",
        steps: [
          {
            who: "판단·설득",
            text: "증상마다 고치는 대신 좌표 체계 개편이 필요하다고 보고, 고객사를 설득해 개발 시간을 확보했습니다.",
          },
          {
            who: "병행 구축",
            text: "기존(v1) 코드를 건드리지 않고 새 구조(v2)를 따로 만들어 검증했습니다.",
          },
          {
            who: "승격",
            text: "검증한 v2를 정식 경로로 올리고 v1은 legacy로 격리했습니다. 작업현황맵은 날짜 기준으로 v1·v2 데이터를 나눴습니다.",
          },
          {
            who: "데이터 이관",
            text: "기존 마크업 데이터의 변환 전략·MSSQL 변환 스크립트·포맷 명세를 정리해 백엔드에 넘겼습니다.",
          },
        ],
      },
      {
        label: "함께 풀린 것",
        title: "개편하며 함께 바로잡은 오차와 버그",
        lead: "기존 반경 계산은 미터를 경도 각도로 바꿀 때 적도 기준 상수(111,194 m/°)로만 나눠, cos(위도)를 곱하는 연산이 빠져 있었습니다. 거리를 Haversine으로 구하도록 바꾸면서 이 오차도 바로잡았습니다.",
        metrics: [
          {
            label: "500m 화학사고 피해반경 · 가로 방향 표시 오차",
            before: "18.5%",
            after: "0.1% 미만",
          },
          {
            label: "작업 반경(화기·방사선) · 가로 방향 표시 오차",
            before: "0.44%",
            after: "제거",
          },
        ],
        rows: [
          {
            label: "드래그 후 위치 튐",
            items:
              "원인을 네 단계로 좁혀, React가 같은 transform 값은 DOM에 다시 쓰지 않아 Moveable이 남긴 값이 남는 것을 찾고 useLayoutEffect로 다시 지정",
          },
          {
            label: "업로드 도면",
            items:
              "GPS 정보가 없는 자유 도면은 크기로 항상 같은 합성 좌표 범위를 만들어, 무한 로딩 없이 저장·불러오기 위치가 맞게 함",
          },
        ],
      },
      { title: "도식", label: "도식 · 반경 오차", diagram: "gps" },
    ],
    visual: "gps",
    kicker: "정유 공정 작업 관리 플랫폼 SI",
    title: "GPS 좌표 체계 통합으로 도면 기능의 유지보수성 개선",
    focus: "구조 개선",
    period: "2026.04 – 2026.06",
    stack: ["Next.js", "TypeScript"],
    summary:
      "지도 도면 교체 같은 새 요구사항에 유연하게 대응하도록, 기능마다 달랐던 도면 좌표를 GPS 하나로 통일하고 변환을 한 곳으로 모았습니다.",
    context:
      "같은 도면 위 위치를 기능마다 다른 단위로 저장하고 변환도 따로 해, 도면이 바뀌면 여러 곳을 함께 고쳐야 했습니다.",
    decision: [
      "앱 안의 좌표를 GPS로 통일하고 GPS ↔ 픽셀 변환을 훅 하나로 모았습니다.",
      "기존 코드를 둔 채 새 구조를 병행 구축·검증한 뒤 정식 경로로 올렸습니다.",
    ],
    result: [
      "기준 좌표가 바뀌어도 한 곳만 고치는 구조",
      "500m 화학사고 피해반경의 가로 방향 표시 오차 18.5% → 0.1% 미만",
    ],
  },
  {
    id: "gis-tiles",
    sections: [
      {
        label: "문제",
        title: "통째로 받아야 보이던 대용량 커스텀 지도",
        problem:
          "실서비스는 Google 위성 지도 외에 공장 도면·그림 같은 커스텀 지도도 배경으로 씁니다. 이 이미지는 원본 한 장을 다 받아 디코드해야 화면이 나타났고, 지점마다 한 장씩 있는 360° 파노라마 사진도 같았습니다.",
        metrics: [
          {
            label: "커스텀 지도(공장 도면) · 첫 화면 데이터",
            after: "16.86MB",
            note: "192메가픽셀 · 디코드·업로드로 3,453ms 정지",
            bad: true,
          },
          {
            label: "파노라마 사진 · 첫 화면 데이터",
            after: "34.32MB",
            note: "가로 11,904px 원본",
            bad: true,
          },
          {
            label: "모바일 기기 텍스처 상한",
            after: "8,192 · 4,096px",
            note: "원본이 상한을 넘어 표시되지 않음",
            bad: true,
          },
          {
            label: "파노라마 보관 상한 32장 · 8K 기준",
            after: "약 4.3GB",
            note: "오래 쓰면 브라우저 탭 종료",
            bad: true,
          },
        ],
      },
      { title: "도식", label: "도식 · 지도 타일", diagram: "gis-tiles" },
      {
        label: "커스텀 지도",
        title: "화면에 보이는 조각만 받는 커스텀 지도",
        lead: "커스텀 지도 이미지를 지도 표준 격자(XYZ)에 맞춰 256px 조각으로 미리 구워 두고, 화면에 보이는 조각만 받게 했습니다.",
        rows: [
          {
            label: "목록 파일",
            items:
              "화면은 조각 목록 파일 주소 하나만 지정하고, 조각 주소는 목록 위치 기준으로 해석해 저장 위치가 바뀌어도 화면 코드를 고치지 않음",
          },
          {
            label: "폴백",
            items:
              "대표 조각 한 장을 먼저 요청해 확인하고, 조각을 받을 수 없으면 기존 단일 이미지로 되돌아감",
          },
          {
            label: "초과 확대",
            items:
              "구워 둔 최대 단계를 넘겨 확대하면 화면이 비던 문제를, 상위 조각의 사분면을 잘라 확대해 그려 해결",
          },
          {
            label: "회전 보정",
            items:
              "지도 표준 좌표계로 구워 위성 영상과 같은 기준에 놓여, 배경을 위성에서 도면으로 바꿔도 같은 자리에 놓임",
          },
        ],
      },
      {
        label: "파노라마",
        title: "보고 있는 방향부터 채우는 파노라마",
        metrics: [
          {
            label: "첫 화면 데이터",
            before: "34.32MB",
            after: "390KB",
            note: "약 88배 감소",
          },
          {
            label: "첫 화면 표시",
            before: "655ms",
            after: "113ms",
            note: "약 5.8배 단축",
          },
          { label: "GPU 업로드 정지", before: "약 870ms", after: "없음" },
        ],
        rows: [
          {
            label: "방식",
            items:
              "저해상도 축소본으로 먼저 화면을 채우고, 512px 조각 48개 중 보는 방향의 조각을 프레임당 2장씩 받아 화질을 채움",
          },
          {
            label: "모바일",
            items:
              "원본이 기기 텍스처 상한을 넘어 보이지 않던 문제를 조각 단위 처리로 해소",
          },
          {
            label: "검은 화면",
            items:
              "원본 받기를 중단한 것이 실패로 판정돼 '이미지 없음' 안내가 덮이던 문제를, 조각·원본이 모두 실패할 때만 안내하도록 수정",
          },
        ],
        note: "3회 측정 중앙값",
      },
      {
        label: "메모리",
        title: "캐시를 늘리는 대신 없애기",
        problem:
          "이동을 매끄럽게 하려고 파노라마를 미리 받아 보관했는데, 오래 쓰면 브라우저 탭이 종료됐습니다.",
        rows: [
          {
            label: "원인",
            items:
              "메모리를 차지한 것은 압축을 푼 화소 데이터(8K 한 장 134MB)였고, 정리는 정상이라 누수가 아니라 보관 상한 자체가 과도했음",
          },
          {
            label: "기각한 안",
            items:
              "상한 축소(인접 지점이 최대 80개), 표시용 축소본(원본 화질이 요구사항), 서버 미리보기(별도 생성 절차 유지 비용)",
          },
          {
            label: "판단",
            items:
              "재전송은 브라우저 HTTP 캐시가 이미 막고 있어, 앱의 보관 계층은 압축 해제만 아끼는 한 겹이었음",
          },
          {
            label: "결과",
            items:
              "보관 계층을 없애 압축 해제 원본을 최대 1장만 들고 있게 해 탭 종료를 해소. 공개 API에서 보관 상한 옵션이 빠져 배포 때 따로 고지",
          },
        ],
      },
    ],
    kicker: "GIS Viewer",
    title: "타일링 기법으로 대용량 커스텀 지도·파노라마의 첫 화면 로딩 개선",
    focus: "성능 개선",
    period: "2026.06 – 2026.07",
    stack: ["Google Maps", "WebGL2", "Canvas", "TypeScript"],
    summary:
      "공장 도면 같은 커스텀 지도와 360° 파노라마를 타일로 나눠, 화면에 필요한 조각만 받게 했습니다.",
    context:
      "커스텀 지도는 16.86MB·192메가픽셀 원본 한 장을 다 받아야 화면이 나타났고, 모바일에서는 원본이 텍스처 상한을 넘어 보이지 않았습니다.",
    decision: [
      "커스텀 지도는 256px 지도 타일, 파노라마는 512px 시야 방향 타일로 나눴습니다.",
      "파노라마 보관 계층을 없애 메모리 상한 초과를 해소했습니다.",
    ],
    result: [
      "커스텀 지도 첫 화면 데이터 16.86MB → 28.6KB",
      "파노라마 첫 화면 데이터 34.32MB → 390KB",
    ],
  },
  {
    id: "gis-overlay",
    sections: [
      {
        label: "문제",
        title: "지도를 끌수록 마커 수만큼 쌓이는 비용",
        problem:
          "마커 레이어는 마커를 모두 DOM에 올리고, 지도가 움직이는 프레임마다 모든 마커의 화면 좌표를 다시 계산했습니다. 마커가 늘수록 지도를 끌 때 프레임이 떨어졌고, GPU 가속을 쓸 수 없는 현장 디바이스에서는 화면이 끊긴다는 보고도 들어왔습니다.",
        metrics: [
          { label: "마커 1,000개 · 지도 이동", after: "47fps" },
          { label: "마커 1만 개 · 지도 이동", after: "5.2fps", bad: true },
          {
            label: "마커 2만 개 · 지도 이동",
            after: "0.8fps",
            note: "한 프레임 최대 6.3초",
            bad: true,
          },
        ],
        rows: [
          {
            label: "재현",
            items:
              "CPU만 느리게 한 조건은 그리기를 여전히 GPU가 맡아 결과를 버리고, GPU를 끈 Chrome에서 같은 이동·확대를 스크립트로 재현해 측정",
          },
        ],
      },
      {
        label: "대량 마커",
        title: "화면 밖 마커는 지우지 않고 계산만 건너뛰기",
        lead: "이동 비용이 전체 마커 수가 아니라 화면 안 마커 수에 비례하도록 바꿨습니다.",
        metrics: [
          {
            label: "마커 2만 개 · 지도 이동",
            before: "0.8fps",
            after: "11.3fps",
          },
          {
            label: "마커 1만 개 · 지도 이동",
            before: "약 5fps",
            after: "24.7fps",
            note: "끊김 프레임 0",
          },
          { label: "가장 느린 화면 갱신", before: "6,300ms", after: "134ms" },
          { label: "메모리", before: "224MB", after: "149MB" },
        ],
        rows: [
          {
            label: "기각",
            items:
              "화면 밖 마커를 DOM에서 지우면 3.5fps로 오히려 느려짐 — 지도 위치를 감시하는 동안 표시 계층 전체가 매번 다시 구성됨",
          },
          {
            label: "채택",
            items:
              "마커는 두고 좌표 계산만 건너뛰어 감춤. 지도가 멈추고 140ms 뒤 화면에서 600px 밖 마커만 실제로 제거",
          },
        ],
        note: "확대한 상태에서 지도를 끄는 동안 측정",
      },
      {
        label: "이동 fast-path",
        title: "만 개를 하나씩 옮기는 대신 통째로 옮기기",
        metrics: [
          {
            label: "이동 한 프레임의 DOM 쓰기",
            before: "10,000회",
            after: "3회",
            note: "마커 수와 무관",
          },
          {
            label: "마커 1만 개 이동 · GPU 환경",
            before: "4.6fps",
            after: "7.5~8.6fps",
            note: "약 1.8배",
          },
        ],
        rows: [
          {
            label: "판정",
            items:
              "화면 중심과 가로 100px 떨어진 두 점을 다시 계산해 이동량이 1px 이내로 같을 때만 컨테이너째 옮기고, 확대·회전이 섞이면 전체를 다시 계산",
          },
          {
            label: "겹침 순서",
            items:
              "컨테이너를 연결선 아래·위 둘로 나눠 마커와 연결선의 겹침 순서를 지킴",
          },
          {
            label: "한계",
            items:
              "GPU 가속을 지원하지 않는 디바이스에서는 FPS가 오르지 않아, 그리기 단계의 비용은 지도 확대 동작 개선에서 따로 다룸",
          },
        ],
      },
      {
        label: "리플로우",
        title: "모든 지도 이동에 숨어 있던 레이아웃 재계산",
        metrics: [
          {
            label: "연결선 경로의 레이아웃 재계산",
            before: "1,050ms",
            after: "33µs",
            note: "모든 지도 이동에 적용",
          },
        ],
        rows: [
          {
            label: "기각 ① 그림자",
            items:
              "기본 마커 테두리는 번짐 없는 1px 선이라 소프트웨어로 그려도 비용이 낮았음",
          },
          {
            label: "기각 ② 화면 밖 계산",
            items: "계산 대상을 1,419개 → 1,044개로 26% 줄여도 FPS 변화 없음",
          },
          {
            label: "찾은 원인",
            items:
              "연결선 경로가 화면 갱신마다 표시 영역 너비를 읽어, 브라우저가 레이아웃을 즉시 다시 계산(강제 리플로우)하고 있었음",
          },
          {
            label: "처방",
            items:
              "크기가 실제로 바뀔 때만 값을 갱신해 갱신 경로에서 조회를 없앰",
          },
        ],
      },
      {
        label: "개요 LOD",
        title: "멀리 볼 때는 대표 지점만 그리기",
        problem:
          "줌을 낮춘 개요 화면에서는 파노라마 촬영 지점 마커 약 1,350개가 모두 화면 안에 들어와 화면 밖 계산 생략이 소용없었고, 마커 등 오버레이가 비용의 약 40%를 차지했습니다.",
        figure: "gis-lod",
        rows: [
          {
            label: "규칙",
            items:
              "줌 18 미만에서는 화면 약 44px 칸마다 지점 하나만 남기고, 줌 18 이상은 전부 표시",
          },
          {
            label: "예외",
            items: "현재 지점·항공 촬영 지점·사용자가 고른 지점은 항상 남김",
          },
          {
            label: "결과",
            items:
              "줌 16에서 1,350개 → 101개. GPU 가속을 지원하지 않는 디바이스의 개요 화면 이동 8.2fps → 12.8fps로, 오버레이를 모두 끈 상한(13.5fps)에 근접",
          },
        ],
      },
      {
        label: "돌아보기",
        title: "빗나간 가설과 남은 과제",
        rows: [
          {
            label: "가설",
            items:
              "코드만 보고 세운 가설 두 개(그림자·화면 밖 계산)가 모두 빗나가, 측정을 먼저 하는 절차를 명문화할 필요를 기록",
          },
          {
            label: "기록",
            items:
              "효과가 없던 시도와 잘못된 조건의 결과도 남겨, 다음 병목을 짚는 근거로 삼음",
          },
          {
            label: "남은 과제",
            items:
              "유지 범위 600px·판정 여유 20%는 실측 없이 정한 값이고, 현장에서 충분한 FPS 기준도 아직 확인하지 않음",
          },
        ],
      },
    ],
    kicker: "GIS Viewer",
    title: "지도 이동(pan) 시 프레임 드랍 개선 — 마커 2만 개 0.8 → 11.3fps",
    focus: "성능 개선",
    period: "2026.07",
    stack: ["React", "TypeScript", "Chrome DevTools Protocol", "SwiftShader"],
    summary:
      "마커가 많을수록 지도를 끌 때 프레임이 떨어지던 문제를 화면 밖 계산 생략·통째 이동·리플로우 제거·개요 LOD로 개선했습니다.",
    context:
      "마커 레이어가 지도 이동 중 프레임마다 모든 마커를 다시 계산해, 마커가 늘수록 지도를 끌 때 화면이 끊겼습니다.",
    decision: [
      "화면 밖 마커는 계산만 건너뛰고, 단순 이동은 컨테이너째 옮겼습니다.",
      "지도 이동마다 일어나던 강제 리플로우를 없앴습니다.",
      "멀리 본 개요 화면에서는 파노라마 지점 마커 1,350개 가운데 칸마다 대표 하나만 남겨 101개만 그렸습니다(LOD).",
    ],
    result: [
      "마커 2만 개 지도 이동 0.8fps → 11.3fps",
      "마커 2만 개 기준 가장 느린 화면 갱신 6,300ms → 134ms",
      "GPU 가속을 지원하지 않는 디바이스의 개요 화면 이동 8.2fps → 12.8fps",
    ],
  },
  {
    id: "gis-lowpower",
    sections: [
      {
        label: "문제",
        title: "멈춰 있으면 60fps, 움직이면 끊기는 지도",
        problem:
          "GPU 가속을 지원하지 않는 디바이스에서는 화면을 그리고 합치는 일까지 CPU가 맡습니다. 지도가 멈춰 있을 때는 60fps였지만, 끌거나 확대하는 동안에는 프레임이 떨어졌습니다.",
        metrics: [
          {
            label: "빈 곳을 끌 때 · 실제 화면 FPS",
            after: "9.5fps",
            note: "메인 스레드 기준으로는 58.8fps",
            bad: true,
          },
          { label: "지도 확대 동작 중", after: "약 20fps", bad: true },
          {
            label: "회전된 화면(-60°) 이동",
            after: "14.5fps",
            note: "마커·파노라마를 모두 끈 상태",
            bad: true,
          },
        ],
        rows: [
          {
            label: "측정",
            items:
              "메인 스레드 기준으로는 문제없어 보여, 실제로 화면에 그려진 프레임 수를 다시 재 병목을 그리기 단계로 좁힘",
          },
        ],
      },
      {
        label: "벡터·래스터",
        title: "기기가 그리는 지도와 서버가 그려 둔 지도",
        figure: "gis-raster",
        rows: [
          {
            label: "벡터 지도",
            items:
              "도로·건물 모양 데이터를 받아 기기가 직접 그림. GPU 가속을 지원하지 않으면 그리기까지 CPU가 맡아, 끌거나 확대할 때 느려짐",
          },
          {
            label: "래스터 지도",
            items:
              "서버가 미리 그려 둔 이미지 타일을 받아 붙이기만 함. 글자·도로명도 이미지에 들어 있음",
          },
          {
            label: "선례",
            items:
              "구글맵·네이버지도가 같은 환경에서도 부드러운 이유를 래스터 타일로 보고, Google Maps SDK의 래스터 모드를 그대로 씀",
          },
          {
            label: "회전",
            items:
              "Google 지도의 회전은 벡터 지도에서만 동작해, 래스터에서는 어댑터의 CSS 회전으로 대신함",
          },
        ],
      },
      {
        label: "판별·전환",
        title: "가속이 없으면 표현을 한 단계 낮추기",
        lead: "그리는 비용은 계산을 줄여서는 낮출 수 없습니다. 무엇을, 어떻게, 언제 그릴지를 바꾸고, 그 대가로 잃는 표현도 함께 기록했습니다.",
        rows: [
          {
            label: "자동 판별",
            items:
              "WebGL 생성 실패 → 성능 저하 감수 옵션 없이만 생성 실패 → 렌더러 이름 순으로 판별. 이름을 가리는 브라우저에서도 판별되고, 불확실하면 벡터 지도를 유지",
          },
          {
            label: "배경 전환",
            items:
              "판별되면 기기가 직접 그리는 벡터 지도 대신 서버가 그려 둔 래스터 지도로 자동 전환",
          },
          {
            label: "안내",
            items:
              "WebGL2가 아예 없으면 파노라마를 무한 로딩 대신 안내 문구로 알림",
          },
          {
            label: "흐림 효과",
            items:
              "패널 뒤 흐림 효과 4곳이 요구사항이 아님을 확인하고 전역에서 제거 — 조건부로 두면 화면 두 벌을 관리해야 함",
          },
        ],
      },
      {
        label: "확대",
        title: "확대 동작 중에는 늘려 보여 주고, 멈춘 뒤 한 번만 그리기",
        metrics: [
          {
            label: "지도 확대 동작 중 FPS",
            before: "약 20fps",
            after: "약 59fps",
          },
        ],
        rows: [
          {
            label: "지연 반영",
            items:
              "확대 중에는 지도를 사진처럼 늘려 보여 주고, 200ms 동안 입력이 없으면 실제 확대를 한 번만 반영",
          },
          {
            label: "이중 확대",
            items:
              "정착 시 애니메이션이 있는 명령을 써서 확대가 두 번 겹치던 문제를, 즉시 반영 명령과 전환 효과 해제로 해결",
          },
          {
            label: "트랙패드",
            items:
              "90ms 간격 거르기가 관성 신호를 4~7단계로 통과시켜 배율이 튀던 문제를, 신호 세기·방향·연속성으로 판정하도록 교체",
          },
          {
            label: "hover 차단",
            items:
              "드래그하는 동안 마우스가 지나가는 마커마다 강조 효과를 다시 그리던 비용을 막음",
          },
        ],
        note: "GPU를 쓸 수 있는 환경은 기존 실시간 갱신을 유지합니다.",
      },
      {
        label: "고속 모드",
        title: "회전을 포기하면 이동이 약 3배 빨라진다",
        metrics: [
          {
            label: "정북 고정 · 지도 이동",
            before: "약 15fps",
            after: "46.5~49fps",
            note: "약 3배",
          },
          { label: "정북 고정 · 확대 동작 중", after: "약 2.5배" },
        ],
        rows: [
          {
            label: "원인",
            items:
              "회전된 화면은 프레임마다 모든 픽셀을 보간하고, 모서리를 채우려 지도를 약 1.9배 키워 그림. 각도만 0으로 바꿔도 14.5 → 37fps로 회복",
          },
          {
            label: "대가",
            items:
              "부지 도면에 맞춰 돌려 둔 화면이 정북으로 고정돼 부지가 비스듬히 보임",
          },
          {
            label: "결정",
            items:
              "성능과 표현 중 무엇을 우선할지는 사용 환경마다 달라, 정북 고정을 기본 꺼짐 옵션으로 두고 서비스가 고르게 함",
          },
        ],
        note: "GPU를 끈 브라우저에서 실제 화면 FPS로 측정",
      },
    ],
    kicker: "GIS Viewer",
    title:
      "GPU 가속을 지원하지 않는 디바이스에서 지도 확대 동작 중 FPS 약 3배 개선 (20 → 59fps)",
    focus: "성능 개선",
    period: "2026.07",
    stack: ["WebGL", "Google Maps", "Pointer·Wheel 이벤트"],
    summary:
      "GPU 가속을 지원하지 않는 디바이스에서는 서버가 그려 둔 래스터 지도를 쓰고, 확대 동작 중에는 다시 그리기를 미뤄 FPS를 약 3배 높였습니다.",
    context:
      "GPU 가속을 지원하지 않는 디바이스에서는 지도를 그리는 일까지 CPU가 맡아, 멈춰 있으면 60fps였지만 끌거나 확대하는 동안 프레임이 떨어졌습니다.",
    decision: [
      "GPU 가속을 지원하지 않는다고 판별되면, 기기가 도로·건물 모양을 직접 그리는 벡터 지도 대신 서버가 그려 둔 이미지 타일을 붙이기만 하는 래스터 지도로 바꿨습니다.",
      "확대 동작 중에는 지금 화면을 늘려 보여 주고, 멈춘 뒤 한 번만 다시 그리게 했습니다.",
    ],
    result: [
      "지도 확대 동작 중 FPS 약 20fps → 59fps",
      "정북 고정 모드에서 지도 이동 약 15fps → 46.5~49fps",
    ],
  },
  {
    id: "gis-adapter",
    sections: [
      {
        label: "설계",
        title: "특정 지도 API에 묶이지 않는 구조",
        problem:
          "사업장에 따라 외부 접속이 막혀 있고, 지도 API의 요금·약관도 바뀝니다. 제품 수명이 이런 조건보다 길어, 뷰어에 연동된 지도 API를 교체할 수 있어야 했습니다.",
        rows: [
          {
            label: "기준 좌표",
            items:
              "설비·파노라마·항공 영상·3D 모델이 모두 실제 좌표를 가져, 도면 내부 좌표 대신 위도·경도를 기준으로 삼음",
          },
          {
            label: "어댑터",
            items:
              "제품 코드가 지도 API 객체를 직접 다루지 않도록, 뷰어가 실제로 쓰는 동작 30여 개(도형·지점·선·화면 이동·배경 교체)만 어댑터 인터페이스로 정의",
          },
          {
            label: "좌표만 전달",
            items:
              "어댑터 아래로는 좌표만 내려, 지도 API별 구현마다 지리 정보 형식을 해석하는 코드가 중복되지 않게 함",
          },
          {
            label: "회전된 도면",
            items:
              "도면 네 귀퉁이의 실제 좌표로 회전각·축척을 정해 정북 기준 지도 위에 겹침",
          },
        ],
      },
      {
        label: "검증",
        title: "두 번째 지도 API를 붙여 분리를 확인",
        lead: "어댑터가 맞게 설계됐는지는 두 번째 지도 API를 실제로 붙여 봐야 압니다. 외부 접속이 막힌 환경을 가정해 오픈소스 지도(MapLibre) 어댑터를 만들고, 카메라·좌표 변환·표시·편집·이벤트를 1:1로 맞췄습니다.",
        rows: [
          {
            label: "확대 단계",
            items:
              "타일 기준이 256px·512px로 달라 자동 맞춤이 대상 구역을 화면의 1.89배로 확대하던 문제를, 어댑터의 확대 단계 입출력 보정으로 흡수",
          },
          {
            label: "도면 배경",
            items:
              "벡터 도면을 그래픽 메모리에 올릴 수 없어, 투명 지도 뒤 이미지로 두고 확대가 멈추면 현재 해상도로 다시 변환",
          },
          {
            label: "준비 시점",
            items:
              "준비 전에도 화면 범위를 반환해 설비 묶음이 빈 채 고정되던 문제를, 준비 완료 시점을 기록해 해결",
          },
          {
            label: "배경 없는 모드",
            items:
              "도면 한 장만 배경으로 두는 모드를 두어, 통신이 제한된 현장에서도 배경 전송 없이 좌표 기반 표시를 유지",
          },
        ],
      },
    ],
    kicker: "GIS Viewer",
    title: "뷰어에 연동된 지도 API를 교체할 수 있는 어댑터 구조 설계",
    focus: "설계",
    stack: ["Google Maps", "MapLibre", "GeoJSON", "TypeScript"],
    summary:
      "위도·경도를 기준 좌표로 삼고 지도 API를 어댑터 뒤로 분리한 뒤, 두 번째 지도 API를 실제로 붙여 분리가 성립하는지 확인했습니다.",
    context:
      "사업장마다 외부 접속 여부가 다르고 지도 API의 요금·약관도 바뀝니다.",
    decision: [
      "뷰어가 실제로 쓰는 동작만 어댑터 인터페이스로 정의하고, 어댑터 아래로는 좌표만 전달했습니다.",
    ],
    result: [
      "MapLibre 어댑터를 붙이며 확대 단계 기준 차이 등 세 문제를 어댑터에서 흡수",
    ],
  },
  {
    id: "gis-equipment",
    sections: [
      {
        label: "문제",
        title: "위치 좌표가 없던 설비 데이터",
        problem:
          "지도 위에 설비를 표시하려면 설비마다 위도·경도가 필요했지만, 기존 설비 데이터에는 위치 좌표가 없었습니다. 설비 위치를 담고 있는 자료는 CAD 도면 파일뿐이었습니다.",
        rows: [
          {
            label: "설비번호 레이어",
            items:
              "도면의 설비번호 라벨 레이어(EQUP-T)에 설비번호 문자열과 도면 좌표(mm 실척)가 함께 들어 있음 — 라벨 3,084개",
          },
          {
            label: "도면의 GPS 기준",
            items: "도면을 지도에 얹을 때 쓰는 네 모서리의 GPS 좌표",
          },
          {
            label: "방법",
            items:
              "라벨이 도면 안 어디쯤인지 비율로 구하고, 네 모서리 GPS 사이 같은 비율 지점을 그 설비의 위도·경도로 삼음",
          },
          {
            label: "적용",
            items:
              "설비번호별 좌표를 기존 설비 데이터에 붙여 지도에 마커로 표시",
          },
        ],
      },
      { title: "도식", label: "도식 · 좌표 변환", diagram: "gis-georef" },
      {
        label: "DXF 읽기",
        title: "SVG가 아니라 DXF에서 설비번호와 위치 읽기",
        compare: {
          before: {
            title: "SVG — QCAD로 변환한 화면용 도면",
            items: [
              "글자가 모두 외곽선(path)으로 바뀌어 문자열 0개",
              "설비번호를 읽으려면 OCR이 필요",
            ],
          },
          after: {
            title: "DXF — CAD 원본 데이터",
            items: [
              "설비번호 레이어에 글자 객체(TEXT) 3,084개",
              "문자열·좌표·정렬 방식이 그대로 남음",
            ],
          },
        },
        rows: [
          {
            label: "스크립트",
            items:
              "DXF의 그룹 코드(1 문자열, 10·20 삽입점, 11·21 정렬점, 72·73 정렬 방식)를 직접 읽는 Python 추출 스크립트 작성",
          },
          {
            label: "정리",
            items:
              "DXF 특수 표기(%%u 등)를 걷어내고, 'NNN동' 같은 건물 라벨은 설비에서 제외",
          },
          {
            label: "중복",
            items:
              "같은 번호가 여러 곳에 적힌 28종 중 완전히 겹친 1건만 병합하고, 실제로 다른 위치는 모두 유지",
          },
        ],
      },
      {
        label: "GPS 변환",
        title: "라벨 중심을 네 모서리 GPS 사이 비율로 옮기기",
        lead: "도면 좌표를 도면 전체 대비 비율로 바꾼 뒤, 네 모서리 GPS를 같은 비율로 보간해 위도·경도를 구했습니다.",
        rows: [
          {
            label: "기준점 보정",
            items:
              "정렬 방식이 라벨마다 달라 기준점이 글자 왼쪽 아래·중앙으로 섞여 있어, 글자 높이에 비례한 보정으로 모두 글자 중심에 맞춤",
          },
          {
            label: "보정 계수",
            items:
              "SVG 글리프 2,093개로 글자 폭(높이의 1.028배)과 세로 중심(높이의 0.488배)을 재서 산출",
          },
          {
            label: "기각",
            items:
              "설비 윤곽(EQUP-S) 중심에 맞추는 방식은 매칭 오차가 커서 버리고, DXF 값만으로 계산",
          },
          {
            label: "같은 변환",
            items:
              "뷰어가 도면을 지도에 얹는 변환과 같은 식을 써, 도면 위 라벨 자리와 지도 위 마커 자리가 일치",
          },
          {
            label: "GPS 기준",
            items:
              "DXF가 mm 실척이라 도면의 실제 크기(2,113m × 1,512m)를 알 수 있어, 중심·회전각과 함께 네 모서리 좌표를 계산",
          },
        ],
      },
      {
        label: "검증·적용",
        title: "도면에 겹쳐 확인하고 기존 데이터에 적용",
        rows: [
          {
            label: "검증 페이지",
            items:
              "스크립트가 도면을 배경으로 추출한 설비 점·번호를 겹쳐 보고 번호로 검색하는 HTML 검증 페이지를 함께 생성",
          },
          {
            label: "적용",
            items:
              "설비번호별 좌표를 기존 설비 데이터에 붙이고, 구역 경계와 대조(point-in-polygon)해 설비마다 소속 구역을 부여",
          },
          {
            label: "도면 변환",
            items:
              "화면용 도면은 QCAD 명령줄 도구(dwg2svg)로 변환. 레이어만 뽑으면 viewBox가 줄어 위치가 어긋나, 원본 viewBox로 되돌려 맞춤",
          },
          {
            label: "확장",
            items:
              "한 시트에 함께 그려진 다른 두 도면도 영역을 나눠, 같은 함수를 재사용한 스크립트로 도면과 설비 좌표를 추출",
          },
        ],
      },
    ],
    figure: "gis-georef",
    kicker: "GIS Viewer",
    title:
      "CAD 도면 파일에서 설비 3천여 개의 GPS 좌표를 추출해 위치 정보가 없던 설비 데이터에 적용",
    focus: "데이터 구축",
    period: "2026.06",
    stack: ["DXF", "Python", "QCAD"],
    summary:
      "설비 데이터에 위치 좌표가 없어, CAD 도면 파일의 설비번호 라벨과 도면의 GPS 기준으로 설비별 위도·경도를 구해 적용했습니다.",
    context:
      "지도에 설비를 표시해야 했지만 기존 설비 데이터에는 위치 좌표가 없었습니다.",
    decision: [
      "DXF 원본에서 설비번호 라벨의 문자열과 좌표를 읽었습니다.",
      "라벨의 도면 좌표를 네 모서리 GPS 사이 비율로 옮겨 위도·경도를 구했습니다.",
    ],
    result: [
      "설비번호 라벨 3,084개에서 설비별 GPS 좌표 추출",
      "기존 설비 데이터에 좌표를 적용해 지도에 표시",
    ],
  },
  // 3D 뷰어 — 사내 Task Backlog 티켓(SDViewer 2026.03~04 솔루션 조사, GIS 2026.05~06 파노라마 뷰어 구현)의 사실만
  {
    id: "gis-3d",
    sections: [
      {
        label: "3D 모델",
        title: "NWD 3D 모델을 웹에서 여는 세 가지 방법",
        problem:
          "3D 모델은 Autodesk Navisworks의 NWD 파일이라 웹에서 바로 열 수 없었습니다. 바이너리 형식을 해석하는 로더를 직접 만들려면 리버스 엔지니어링이 필요해, 기존 솔루션으로 변환하는 경로를 비교했습니다.",
        rows: [
          {
            label: "Navisworks",
            items:
              "Navisworks에서 IFC로 내보낸 뒤 web-ifc·@thatopen/components로 표시. 월 $145(연 $1,145)에 IFC 내보내기 플러그인 €500. 파일을 로컬에 둘 수 있지만 변환은 한 건씩 손으로 해야 함",
          },
          {
            label: "APS 변환 API",
            items:
              "Autodesk Platform Services의 Model Derivative API로 SVF·SVF2로 바꿔 Autodesk Viewer SDK로 표시하거나, SVF를 glTF로 바꿔 Three.js로 표시. 변환 1회 약 $4.5이고 용량에 따른 차이 없음. 일괄 변환이 되지만 변환 전·후 파일이 APS 클라우드에 저장됨",
          },
          {
            label: "HOOPS SDK",
            items:
              "공급사에 직접 문의해 라이선스 비용 확인 — Exchange 단독 연 $6.5만, Community 포함 연 $10만(정가)",
          },
        ],
        note: "비용은 2026년 3월 조사 기준",
      },
      {
        label: "판단",
        title: "비용은 APS, 대용량이면 SVF2와 Autodesk Viewer SDK",
        rows: [
          {
            label: "비용",
            items: "비용 면에서는 APS 변환 API를 쓰는 방안이 가장 낫다고 정리",
          },
          {
            label: "파이프라인",
            items:
              "모델이 대용량이고 개발 공수를 줄이는 것이 우선이면 NWD → SVF2 → Autodesk Viewer SDK 파이프라인을 제안",
          },
          {
            label: "요금 재확인",
            items:
              "'토큰 하나로 2회 변환'이라는 정보가 틀렸음을 확인하고, 변환 1회 1.5토큰(토큰당 $3)으로 비용을 바로잡음",
          },
          {
            label: "SDK 범위",
            items:
              "Autodesk Viewer SDK로 구성 요소 강조, 요소 id에 연결한 사용자 정의 데이터 표시·관리, HTML 마크업, 모델 계층 구조 표시가 되는지 확인. 원본 파일은 고칠 수 없어 메타데이터 편집은 사용자 정의 데이터로 관리해야 함",
          },
        ],
      },
      {
        label: "파노라마",
        title: "로드뷰 라이브러리 비교와 촬영 데이터 요건",
        rows: [
          {
            label: "three.js",
            items:
              "구현 난이도는 높지만 구조·UX를 자유롭게 바꿀 수 있고, 커뮤니티가 활발해 장기 유지보수에 유리",
          },
          {
            label: "Photo Sphere Viewer",
            items:
              "three.js 기반 파노라마 전용 라이브러리. 렌더링·시점 이동·핫스팟을 기본 제공해 빨리 만들 수 있지만 대용량 처리에 한계",
          },
          {
            label: "Marzipano",
            items:
              "대용량 처리에 특화됐지만 최근 업데이트가 없고 커뮤니티가 작음",
          },
          {
            label: "선택 기준",
            items:
              "빠른 MVP는 Photo Sphere Viewer, 커스터마이징·확장성은 three.js, 고해상도 대용량은 Marzipano로 상황별 기준을 정리",
          },
          {
            label: "데이터 요건",
            items:
              "지점마다 스티칭을 마친 360° 파노라마, 지점 ID, 위도·경도, 이미지 기준 방향(위치 비율 또는 각도)",
          },
        ],
      },
      {
        label: "핫스팟",
        title: "실제 거리로 맞춘 파노라마 핫스팟",
        lead: "파노라마 지점과 설비가 모두 GPS 좌표를 가져, 핫스팟의 크기와 위치를 실제 수평 거리에 맞춰 원근대로 보정했습니다.",
        rows: [
          {
            label: "이동",
            items:
              "연결된 지점(파란 화살표), 반경 안의 같은 층 지점(회색 화살표), 스카이뷰 지점(비행기 아이콘)으로 나눠 표시",
          },
          {
            label: "반경",
            items:
              "근접 지점·설비를 띄울 반경을 5~50m 슬라이더로 조절하고, 미니맵에 반경을 함께 표시",
          },
          {
            label: "미리보기",
            items:
              "핫스팟에 마우스를 올리면 대상 지점의 이름·거리와 그 지점에서 보이는 설비 목록을 표시",
          },
          {
            label: "설비",
            items:
              "반경 안의 설비를 거리(m)·방향과 함께 띄우고, 누르면 오른쪽 사이드바에 설비 정보를 표시",
          },
          {
            label: "층",
            items:
              "지상 지점은 층(1F·2F) 정보를 가져 층 필터를 두고, 다른 층으로 가는 버튼은 화면 오른쪽에 고정",
          },
        ],
      },
      {
        label: "방향",
        title: "지금 어디서 어느 쪽을 보는지",
        rows: [
          {
            label: "방향 표시",
            items:
              "위쪽 눈금과 나침반으로 보는 방향을 표시하고, 나침반을 누르면 정북으로 회전",
          },
          {
            label: "정북 보정",
            items:
              "촬영 업체가 준 파노라마의 기준 방향에 오차가 있어 지점별 정북 보정 값(northOffset)으로 맞추고, 값이 바뀌어도 핫스팟이 어긋나지 않는지 확인",
          },
          {
            label: "미니맵",
            items:
              "현재 지점의 위치와 연결된 지점 사이의 선을 미니맵에 표시하고, 미니맵에서도 층 필터·보기 모드를 바꿈",
          },
          {
            label: "스카이뷰",
            items:
              "드론으로 찍은 스카이뷰 지점을 지상 지점과 나눠 따로 켜고 끄며, 스카이뷰 지점끼리 이어 이동",
          },
        ],
      },
    ],
    kicker: "GIS Viewer",
    title: "3D 모델·360° 파노라마 뷰어 솔루션 비교와 구현",
    focus: "기능 개발",
    period: "2026.03 – 2026.06",
    stack: ["Three.js", "NWD·SVF·glTF", "GPS 좌표"],
    summary:
      "3D 모델(NWD)을 웹에서 여는 방법을 비용·운영 조건으로 비교해 변환 경로를 제안하고, 360° 파노라마 뷰어는 실제 GPS 거리에 맞춘 핫스팟으로 구현했습니다.",
    context: [
      "3D 모델은 Navisworks NWD 파일이라 웹에서 바로 열 수 없었고, 형식을 직접 해석하려면 리버스 엔지니어링이 필요했습니다.",
      "파노라마 지점과 설비는 GPS 좌표만 가지고 있어, 360° 화면 안 어디에 어떤 크기로 띄울지 정해야 했습니다.",
    ],
    decision: [
      "NWD 변환 경로 세 가지(Navisworks + IFC, APS 변환 API, HOOPS SDK)를 비용·클라우드 저장·일괄 변환 여부로 비교했습니다.",
      "로드뷰 라이브러리 세 가지를 비교해 상황별 선택 기준과 촬영 데이터 요건을 정리했습니다.",
      "핫스팟의 크기·위치를 GPS 수평 거리로 보정하고, 연결·근접·스카이뷰 핫스팟과 5~50m 반경 조절을 구현했습니다.",
    ],
    result: [
      "비용 면에서는 APS 변환 API, 대용량·공수 절감이 우선이면 NWD → SVF2 → Autodesk Viewer SDK 경로를 제안",
      "파노라마 뷰어를 포함한 라이브러리를 GitHub Packages로 배포",
    ],
  },
  {
    id: "swagger",
    sections: [
      {
        label: "문제",
        title: "명세가 바뀔 때마다 두 사람의 시간이 들다",
        problem:
          "백엔드가 Swagger(OpenAPI) 명세를 갱신하면 프론트엔드는 타입과 API 클라이언트를 다시 만들고 무엇이 바뀌었는지 확인해야 했습니다. 한 번에 최소 4~5개 API가 바뀌었습니다.",
        metrics: [
          {
            label: "1회 동기화(API 4~5개) · 프론트·백엔드 합계",
            before: "30분",
            after: "5분 미만",
          },
        ],
        compare: {
          before: {
            title: "수동",
            items: [
              "명세가 바뀔 때마다 타입·API 클라이언트를 손으로 재생성",
              "바뀐 부분을 사람이 직접 비교·확인",
              "두 담당자의 시간이 매번 듦",
            ],
          },
          after: {
            title: "/swagger",
            items: [
              "커맨드 한 번으로 재생성과 변경점 확인",
              "사람은 결과를 검토해 반영",
              "프론트·백엔드가 같은 절차와 검증 방식을 씀",
            ],
          },
        },
      },
      { title: "도식", label: "도식", diagram: "swagger" },
      {
        label: "정착",
        title: "도구를 팀의 절차로 정착시키기",
        steps: [
          {
            who: "도입",
            text: "swagger-typescript-api 기반 타입 생성·코드 작성 절차를 프로젝트에 도입했습니다.",
          },
          {
            who: "커맨드",
            text: "재생성과 변경점 확인을 한 번에 수행하는 Claude Code 커스텀 커맨드의 프롬프트를 정의했습니다.",
          },
          {
            who: "점진 전환",
            text: "주요 도메인부터 전환하고, 남은 도메인은 규모별 단계로 나눠 기존 개발 영향을 줄였습니다.",
          },
          {
            who: "합의",
            text: "백엔드 담당자와 생성 절차·검증 방식을 합의해 두 직군이 같은 프로세스를 쓰게 했습니다.",
          },
          {
            who: "보완",
            text: "동기화·생성 과정에서 나온 이슈를 운영 절차에 반영해 계속 보완했습니다.",
          },
        ],
      },
      {
        label: "설계·진단",
        title: "생성 도구를 기존 인증에 붙이고, 함정은 절차로",
        rows: [
          {
            label: "인증 통합",
            items:
              "생성된 클라이언트를 기존 NextAuth 인증(baseURL·쿠키·Bearer 토큰)과 묶는 createApiClient 래퍼를 직접 작성해 38개 도메인 클라이언트에 적용",
          },
          {
            label: "점진 전환",
            items:
              "레거시 단일 파일을 도메인별 폴더로 옮기며 기존 이름·파라미터 타입을 유지해, 도면 API 전환 때 호출부 약 46곳을 깨뜨리지 않음",
          },
          {
            label: "alias churn",
            items:
              "실제 변경이 없어도 재생성 때마다 번호 alias(Result1 등)가 바뀌어 대량 diff가 생기는 원인을 진단",
          },
          {
            label: "도메인 스왑",
            items:
              "같은 이름이 다른 도메인 타입을 가리켜 TS 오류 없이 잘못 참조되는 함정을 export 줄 diff로 찾아내고, /swagger 커맨드 절차에 대응을 넣음",
          },
        ],
      },
    ],
    visual: "swagger",
    kicker: "정유 공정 작업 관리 플랫폼 SI",
    title: "Claude Code 커맨드로 API 연동 코드 자동화",
    focus: "AI 활용",
    period: "2026.02 – 2026.06",
    stack: ["swagger-typescript-api", "Claude Code", "React Query"],
    summary:
      "Swagger 명세가 바뀔 때마다 손으로 하던 타입 재생성·변경점 확인을 Claude Code 커스텀 커맨드(/swagger)로 자동화했습니다.",
    context:
      "백엔드가 Swagger(OpenAPI) 명세를 갱신하면 프론트엔드는 타입과 API 클라이언트를 다시 만들고 무엇이 바뀌었는지 확인해야 했습니다. 한 번에 최소 4~5개 API가 바뀌었고, 두 담당자의 시간이 매번 들었습니다.",
    decision: [
      "swagger-typescript-api 기반 타입 생성·코드 작성 절차를 프로젝트에 도입했습니다.",
      "재생성과 변경점 확인을 한 번에 수행하는 커스텀 커맨드의 프롬프트를 정의했습니다.",
      "주요 도메인부터 점진 전환하고, 남은 도메인은 규모별 단계로 나눠 기존 개발 영향을 줄였습니다.",
      "백엔드 담당자와 생성 절차·검증 방식을 합의해 두 직군이 같은 프로세스를 쓰도록 정착시켰습니다.",
    ],
    verification: [
      "동기화·생성 과정에서 나온 이슈를 운영 절차에 반영해 계속 보완했습니다.",
    ],
    result: ["1회 동기화(API 4~5개) 기준 프론트·백엔드 합계 30분 → 5분 미만"],
    posts: [
      {
        label:
          "Swagger 문서 기반 타입 자동 생성으로 프론트엔드 API 연동 자동화하기",
        href: post(
          "Swagger문서기반타입자동생성으로프론트엔드API연동자동화하기feat.swagger-typescript-api",
        ),
      },
    ],
  },
  {
    id: "agent",
    sections: [
      {
        label: "문제",
        title: "구성 요소를 하나하나 정의하던 템플릿",
        problem:
          "템플릿은 페이지 → 그리드 → 패널 → 섹션 → 행 → 필드로 이어지는 깊은 계층이고, 필드마다 18종이 넘는 컴포넌트와 수십 개의 속성이 있습니다. 설정 창을 하나하나 열어 정의하다 보니 설계 오류가 잦고 최소 2시간이 걸렸습니다.",
        metrics: [
          {
            label: "템플릿 구성 시간",
            before: "최소 2시간",
            after: "10분 사례",
            note: "템플릿 규모별 변동",
          },
        ],
        compare: {
          before: {
            title: "수동 정의",
            items: ["구성 요소를 하나하나 직접 정의", "설계 오류가 잦음"],
          },
          after: {
            title: "AI 빌더",
            items: [
              '"이름·상태·담당자 필드를 가진 패널을 만들어 줘" 같은 요청으로 에이전트가 템플릿을 편집',
              "작업 결과가 화면과 서비스 데이터에 함께 반영",
            ],
          },
        },
      },
      { title: "도식", label: "도식", diagram: "agent" },
      {
        label: "구현",
        title: "에이전트의 작업을 제품 구조에 맞추기",
        rows: [
          {
            label: "실시간 반영",
            items:
              "에이전트가 바꾼 상태를 AG-UI SSE 이벤트(STATE_SNAPSHOT)로 받아, 패널·필드가 추가되는 모습이 화면에 바로 보이게 함",
          },
          {
            label: "저장",
            items:
              "에이전트는 DB를 모르므로, 저장 때 페이지부터 필드까지 계층 순서대로 API를 호출해 임시 ID를 실제 ID로 바꾸고, 일부 실패 시 성공한 항목은 건너뛰고 다시 시도",
          },
          {
            label: "자동 포커스",
            items:
              "AI가 작업한 위치로 화면이 따라가게 해, 25개 액션 중 1개에만 있던 이동을 생성·수정·삭제·복제·이동 전체로 넓힘",
          },
          {
            label: "AI 표식",
            items:
              "별도 플래그 없이 임시 ID 접두사로 AI가 만든 패널·필드에 'AI' 칩을 붙이고, 저장되면 자연스럽게 사라지게 함",
          },
        ],
      },
      {
        label: "안정화",
        title: "LLM은 의미를, 클라이언트는 구조를",
        lead: "QA에서 나온 오류는 대부분 AI가 보낸 값과 서비스가 기대하는 값의 차이였습니다. LLM이 알아야 할 지식은 프롬프트에, LLM이 통제하기 어려운 구조 변환은 코드에 맡겼습니다.",
        rows: [
          {
            label: "프롬프트",
            items:
              "옵션값을 실제 UI 상수 표기(Bar·Month 등)로 전수 교정하고 색상 팔레트 HEX를 명시. 'A를 B로 변경 = A 제거 + B 추가' 규칙을 예시와 함께 추가",
          },
          {
            label: "전처리",
            items:
              "조회·수정 API의 구조 차이를 보정하고, 서버의 현재 값과 깊은 병합(deep merge)해 AI가 보내지 않은 속성이 지워지지 않게 함",
          },
          {
            label: "공존",
            items:
              "AI 패널이 열려도 기존 편집 Drawer·Modal이 가려지지 않게 하고, 에이전트가 실행 중일 때만 화면을 막고 열린 Drawer를 닫음",
          },
          {
            label: "인수인계",
            items:
              "구조·상태 동기화·저장 단계·프롬프트·해결한 이슈를 정리한 인수인계 문서를 남김",
          },
        ],
      },
    ],
    visual: "agent",
    figure: "agent-arch",
    kicker: "노코드 데이터 관리 플랫폼",
    title: "AI 에이전트 연동으로 템플릿 구성 시간 단축",
    focus: "AI 활용",
    period: "2026.03 – 2026.04",
    stack: ["Next.js 14", "CopilotKit", "AG-UI", "SSE", "React Query"],
    summary:
      "템플릿 구성 요소를 하나하나 정의하던 작업을, 요청 명령으로 에이전트가 수행하는 작업으로 바꿨습니다.",
    context:
      "템플릿 설계·구축은 구성 요소를 수동으로 정의하는 작업이라 설계 오류가 잦고 최소 2시간이 걸렸습니다.",
    decision: [
      "템플릿 편집기와 AI 에이전트를 연결해, 에이전트의 작업 결과가 화면과 서비스 데이터에 모두 반영되게 했습니다.",
      "결과가 프론트엔드 코드의 구조·규격에 맞게 처리되도록 API 호출 → 화면 갱신 → 템플릿 저장 흐름을 이었습니다.",
      "생성 결과의 형식 차이로 생기는 오류를 줄이려고 프롬프트와 데이터 처리 로직을 함께 보완했습니다.",
    ],
    result: [
      "최소 2시간 걸리던 구성을 요청 명령 10분으로 완성한 사례까지 개선 (템플릿 규모별 변동)",
    ],
  },
  {
    id: "bowtie",
    sections: [
      {
        label: "개요",
        title: "위협에서 영향까지, 직접 편집하는 위험 분석 도식",
        layout: "top",
        shots: [
          {
            src: "/projects/bowtie/diagram.png",
            width: 1600,
            height: 845,
            alt: "Bowtie 다이어그램 편집 화면",
            caption:
              "정점사건을 가운데 두고 왼쪽에 위협·예방 장벽, 오른쪽에 경감 장벽·영향을 놓는다",
          },
        ],
        rows: [
          {
            label: "Bowtie",
            items:
              "정점사건으로 이어지는 위협과 이를 막는 장벽, 장벽이 약해지는 요인까지 나비넥타이 모양으로 보여 주는 산업안전 위험 분석 기법",
          },
          {
            label: "배경",
            items:
              "위험 분석 자료가 정적인 문서·표로만 관리돼, 인과 관계와 장벽 상태를 한눈에 보기 어려웠습니다.",
          },
        ],
      },
      {
        label: "요구사항",
        title: "요구사항을 처음부터 끝까지 맡아 완성",
        metrics: [
          { label: "Bowtie 관련 커밋 (2024.10 – 2026.04)", after: "약 67건" },
          { label: "다이어그램 컴포넌트 파일", after: "41개" },
          { label: "커스텀 노드 · 엣지", after: "9종 · 3종" },
        ],
        rows: [
          {
            label: "편집",
            items:
              "노드·엣지 추가·삭제, 더블클릭 편집 모달, 악화 요인의 무한 중첩",
          },
          {
            label: "연결",
            items:
              "사이드바 문서를 끌어다 놓아 연결, 노드 순서 변경, 재귀 연결 차단",
          },
          {
            label: "동시 편집",
            items:
              "편집 중인 노드를 잠그고 회색으로 표시해 다른 사용자와의 충돌 방지",
          },
          {
            label: "출력·확장",
            items:
              "위험 등급(A~E) 색상, PNG·PDF 내보내기·인쇄, IPS 점검 현황·대시보드, 다른 프로젝트 이식 가이드",
          },
        ],
      },
      {
        label: "드래그 앤 드롭",
        title: "가장 어려웠던 드래그 앤 드롭",
        steps: [
          {
            who: "사이드바 → 캔버스",
            text: "React Flow 밖 사이드바에서 시작한 드래그를 캔버스 위 드롭으로 받아, 놓은 위치에서 가장 가까운 엣지·노드에 연결했습니다.",
          },
          {
            who: "드롭 대상 판정",
            text: "마우스 좌표와 노드·엣지의 getBoundingClientRect() 겹침으로 대상을 찾고, 엣지 위 보조선이 실제 좌표와 어긋나는 문제를 보정했습니다.",
          },
          {
            who: "상태 분리",
            text: "드롭 표시는 React Flow 노드·엣지 data로, '드래그 중' 여부는 Recoil 전역 상태로 옮겨 드래그 중 hover 오작동을 막았습니다.",
          },
          {
            who: "순서 변경",
            text: "노드 사이에 투명한 보조 노드(FakeLine)를 넣어 드롭 대상으로 삼고, 놓은 자리에 맞춰 순서를 바꿨습니다.",
          },
          {
            who: "제약·피드백",
            text: "예방·경감 영역을 구분하고 자기 하위로의 연결을 막았으며, '드롭 가능·불가·금지' 세 단계로 보여 주고 드래그가 취소되면 상태를 초기화했습니다.",
          },
        ],
      },
    ],
    kicker: "정유 공정 작업 관리 플랫폼 SI",
    title: "Bowtie 위험 분석 편집기를 처음부터 끝까지 개발",
    focus: "기능 개발",
    period: "2024.10 – 2026.04",
    stack: ["React Flow", "TypeScript", "Recoil", "Drag and Drop API"],
    summary:
      "정적 문서로만 관리되던 위험 분석 자료를, 사용자가 끌어다 놓으며 직접 편집하는 Bowtie 다이어그램으로 요구사항부터 끝까지 단독 구현했습니다.",
    context:
      "위험 분석 자료가 정적인 문서·표로만 관리돼, 인과 관계와 장벽 상태를 한눈에 보기 어려웠습니다.",
    decision: [
      "React Flow로 편집 캔버스를 만들고, 드래그 앤 드롭 연결·순서 변경·재귀 연결 차단을 직접 구현했습니다.",
    ],
    result: ["위험 분석 자료를 직접 편집 가능한 다이어그램으로 전환"],
  },
  {
    id: "stream",
    sections: [
      {
        label: "배경",
        title: "AI가 안전 분석 초안을 제안하도록",
        rows: [
          {
            label: "문제",
            items:
              "작업 안전 분석(JSA)은 작업 단계별 위험 요인과 안전 조치를 손으로 써야 해, 작성자 숙련도에 따라 품질 차이가 컸습니다.",
          },
          {
            label: "만든 기능",
            items:
              "작업 방법 추천, 위험성 평가표 생성, JSA 요약·AI 총평, 사망사고 사례집 검색, 작업허가서·감사 AI 리뷰, AI 사용량 통계",
          },
          {
            label: "역할",
            items:
              "AI 기능 프론트엔드를 단독으로 설계·구현·유지보수하며, 1년 넘게 바뀐 AI 백엔드 명세를 계속 반영",
          },
        ],
      },
      {
        label: "스트리밍",
        title: "axios 대신 fetch 스트림으로 데이터 계층 만들기",
        problem:
          "AI 서버는 결과를 SSE(Server-Sent Events)로 흘려보내는데, 기존 axios + React Query 패턴은 SSE를 지원하지 않았습니다.",
        steps: [
          {
            who: "수신",
            text: "fetch 응답의 body.getReader()로 SSE 청크를 이어 받았습니다.",
          },
          {
            who: "파싱",
            text: "TextDecoder로 디코딩해 버퍼에 쌓고 data: 단위로 나눴으며, 마지막 종료 신호(finalSuccess)는 결과에서 분리했습니다.",
          },
          {
            who: "Promise 래핑",
            text: "스트림 전체를 Promise 하나로 감싸 React Query mutation에서 그대로 쓰게 했습니다.",
          },
          {
            who: "종료 보장",
            text: "응답 실패·읽기 오류·세션 오류 등 모든 종료 경로를 실패 처리 하나로 모아, 한 번의 수정으로 5개 기능의 무한 로딩을 없앴습니다.",
          },
        ],
      },
      {
        label: "판단",
        title: "화려함보다 안정성 — 실시간 타이핑의 도입과 롤백",
        compare: {
          before: {
            title: "도입 (2025.11.08)",
            items: [
              "JSA 요약 결과를 토큰 단위로 타이핑하듯 표시",
              "스트림 훅(useAIStreamResult)을 범용으로 분리",
            ],
          },
          after: {
            title: "롤백 (2025.11.30)",
            items: [
              "스트리밍 안정성 문제와 서버 측 미지원으로 요약·리뷰를 일괄 조회로 복원",
              "스트림 훅은 실시간 표시가 필요한 감사 리뷰 경로의 참조로 보존",
            ],
          },
        },
        rows: [
          {
            label: "진행률",
            items: "JSA 생성·개정은 진행률 SSE를 받아 진행률 바로 보여 줌",
          },
        ],
      },
    ],
    kicker: "정유 공정 작업 관리 플랫폼 SI",
    title: "SSE 기반 실시간 스트림 데이터 상태 관리 및 UI 구현",
    focus: "AI 활용",
    period: "2024.09 – 2026.06",
    stack: ["Next.js", "React Query", "fetch", "SSE"],
    summary:
      "작업 안전 분석을 돕는 AI 기능들의 프론트엔드를 맡아, axios가 지원하지 않는 SSE 응답을 fetch 스트림으로 받는 데이터 계층을 직접 만들었습니다.",
    context:
      "AI 서버의 SSE 응답을 기존 axios + React Query 패턴으로는 다룰 수 없었습니다.",
    decision: [
      "fetch 스트림을 파싱해 Promise 하나로 감싸 React Query와 연결했습니다.",
      "실시간 타이핑은 안정성 문제로 롤백하고 일괄 조회로 되돌렸습니다.",
    ],
    result: [
      "모든 종료 경로를 실패 처리 하나로 모아 5개 기능의 무한 로딩 해결",
    ],
  },
  {
    id: "refactor",
    sections: [
      {
        label: "구조",
        title: "상태별 정적 페이지를 동적 페이지 하나로",
        problem:
          "여러 페이지가 같은 구조에서 상태값에 따라 일부 UI·로직만 달랐는데, 상태마다 정적 페이지를 하드코딩해 따로 관리하고 있었습니다.",
        compare: {
          before: {
            title: "개선 전",
            items: [
              "상태값마다 하드코딩된 정적 페이지를 따로 관리",
              "바꿀 때마다 여러 파일을 함께 수정",
              "수정 누락과 사이드 이펙트를 추적하기 어려움",
            ],
          },
          after: {
            title: "개선 후",
            items: [
              "공통 흐름을 동적 페이지 하나로 재설계",
              "페이지마다 다른 부분만 주입 (Template Method 패턴과 비슷한 분리)",
              "새 상태나 공통 요구사항 변경을 한 곳에서 대응",
            ],
          },
        },
        rows: [
          {
            label: "효과",
            items:
              "같은 코드를 상태마다 다시 쓰지 않아 재사용성이 높아지고, 수정 누락 위험이 줄었습니다.",
          },
        ],
      },
    ],
    figure: "refactor-inject",
    kicker: "정유 공정 작업 관리 플랫폼 SI",
    title: "하드코딩된 정적 페이지를 동적 페이지로 재설계해 재사용성 향상",
    focus: "구조 개선",
    stack: ["React", "TypeScript"],
    summary:
      "상태값마다 하드코딩된 작업허가서 정적 페이지를, 공통 흐름 하나에 상태별 차이만 주입하는 동적 페이지로 재설계해 소스코드 재사용성을 높였습니다.",
    context: [
      "여러 페이지가 같은 구조에서 상태값에 따라 일부 UI·로직만 달랐는데, 상태마다 정적 페이지를 하드코딩해 따로 관리하고 있었습니다.",
      "바꿀 때마다 여러 파일을 함께 고쳐야 했고, 수정 누락과 사이드 이펙트를 추적하기 어려웠습니다.",
    ],
    decision: [
      "공통 흐름을 컴포넌트 하나로 추출하고, 페이지마다 다른 부분만 주입하도록 다시 설계했습니다.",
      "Template Method 패턴과 비슷하게 공통 로직과 개별 로직을 나눴습니다.",
    ],
    result: [
      "새 상태가 생기거나 공통 요구사항이 바뀌어도 한 곳에서 대응하는 구조",
      "중복 코드를 없애 수정 누락 위험 감소",
    ],
  },
  {
    id: "handover",
    sections: [
      {
        label: "문서화",
        title: "이틀 걸리던 코드 파악을 줄이기",
        layout: "top",
        problem:
          "복잡한 로직의 유지보수를 넘겨받았을 때 코드베이스에 적응하는 데만 이틀이 걸렸습니다. 원인은 인수인계 절차 부재와 코드 가독성 부족이었습니다.",
        shots: [
          {
            src: "/projects/handover/validation-flow.png",
            width: 1800,
            height: 870,
            alt: "데이터별 유효성 검증 로직 흐름도",
            caption: "데이터별 유효성 검증 로직을 시각화한 자료 일부",
          },
        ],
        rows: [
          {
            label: "시각화·명세",
            items:
              "FigJam·Notion으로 로직 흐름을 시각화하고 명세 문서를 써 사내 DB에 공유했습니다.",
          },
          {
            label: "코드 스타일 가이드",
            items:
              "문서화가 개인 역량에 기대지 않도록 팀 코드 스타일 가이드를 정리해 배포했습니다.",
          },
          {
            label: "효과",
            items:
              "이후 담당자의 파악 시간이 크게 줄고, 신규 참여자의 러닝 커브가 완화됐습니다.",
          },
        ],
      },
    ],
    kicker: "정유 공정 작업 관리 플랫폼 SI",
    title: "인수인계 문서·코드 가이드로 코드 파악 시간 단축",
    focus: "협업 개선",
    stack: ["FigJam", "Notion"],
    summary:
      "복잡한 로직을 FigJam·Notion으로 시각화·명세하고, 팀 코드 스타일 가이드를 정리해 배포했습니다.",
    context: [
      "복잡한 로직의 유지보수를 넘겨받았을 때 코드베이스에 적응하는 데만 이틀이 걸렸습니다.",
      "원인은 인수인계 절차 부재와 코드 가독성 부족이었습니다.",
    ],
    decision: [
      "FigJam·Notion으로 로직 흐름을 시각화하고 명세 문서를 써 사내 DB에 공유했습니다.",
      "문서화가 개인 역량에 기대지 않도록, 모두가 같은 방식으로 코드를 쓰게 하는 프로젝트 코드 스타일 가이드를 정리해 배포했습니다.",
    ],
    result: [
      "이후 담당자가 해당 기능을 파악하는 시간이 크게 줄어듦",
      "팀 코드 일관성이 높아지고 신규 참여자의 러닝 커브가 완화됨",
    ],
    images: [
      {
        src: "/projects/handover/validation-flow.png",
        width: 1800,
        height: 870,
        alt: "데이터별 유효성 검증 로직 흐름도",
        caption: "데이터별 유효성 검증 로직을 시각화한 자료 일부",
      },
    ],
  },
  {
    id: "notion-process",
    kicker: "정유 공정 작업 관리 플랫폼 SI",
    title: "Notion 업무 보드로 진행 상황 공유 체계 구축",
    focus: "협업 개선",
    stack: ["Notion"],
    summary:
      "Redmine 요구사항을 프로젝트 리드가 구두로 전달하던 방식을, 팀원–업무–상태를 잇는 Notion 작업 관리 템플릿으로 바꿨습니다.",
    context: [
      "클라이언트 요구사항은 Redmine에서 관리했지만, 실제 개발 업무는 프로젝트 리드가 해석해 구두로 전달했습니다.",
      "Notion을 일부 썼지만 개인별로 따로 관리해 이슈가 팀 단위로 공유되지 않았습니다.",
      "프로젝트 리드가 진행 상황을 바로 확인하기 어려워 상태를 묻는 커뮤니케이션이 반복됐고, 전체 작업량과 우선순위도 한눈에 보이지 않았습니다.",
    ],
    decision: [
      "Notion 관계형 DB로 팀원–업무–상태를 연결한 작업 관리 템플릿을 설계해 팀 내부 프로세스로 도입했습니다.",
      "Task를 메모가 아닌 상태 기반 데이터로 정의하고, 진행·완료·대기 상태로 전체 업무 흐름을 관리했습니다.",
      "수식과 자동화로 버튼 한 번에 여러 Task 상태를 바꾸고, 특정 상태로 바뀌면 협업자에게 알림이 가게 했습니다.",
    ],
    result: [
      "프로젝트 리드가 따로 묻지 않아도 전체 진행 상황을 실시간으로 파악하는 구조",
      "상태 확인용 반복 커뮤니케이션 감소",
      "이슈 단위로 업무가 정리돼 우선순위 판단과 작업 계획 수립이 빨라짐",
    ],
    images: [
      {
        src: "/projects/notion-process/board.png",
        width: 910,
        height: 640,
        alt: "업무 상태 흐름도와 상태별 칸으로 나뉜 Notion 작업 보드",
        caption: "실제 사용 중인 업무 관리 템플릿 (업무명은 흐리게 처리)",
      },
    ],
    sections: [
      {
        label: "문제",
        title: "업무가 사람의 말과 개인 노트에 흩어져 있었다",
        problem:
          "클라이언트 요구사항은 Redmine에 있었지만, 실제 개발 업무는 프로젝트 리드가 해석해 구두로 전달했습니다.",
        compare: {
          before: {
            title: "도입 전",
            items: [
              "개인별 Notion에 흩어진 이슈",
              "진행 상황을 묻는 커뮤니케이션 반복",
              "전체 작업량과 우선순위가 한눈에 안 보임",
            ],
          },
          after: {
            title: "도입 후",
            items: [
              "팀원–업무–상태를 잇는 관계형 DB 템플릿",
              "Task를 상태 기반 데이터로 관리",
              "버튼 한 번에 상태 일괄 변경, 상태가 바뀌면 협업자에게 알림",
            ],
          },
        },
        rows: [
          {
            label: "효과",
            items: [
              "프로젝트 리드가 묻지 않아도 진행 상황을 실시간으로 파악",
              "이슈 단위로 정리돼 우선순위 판단과 작업 계획 수립이 빨라짐",
            ],
          },
        ],
      },
      {
        label: "템플릿",
        title: "상태 흐름을 그대로 칸으로",
        layout: "top",
        shots: [
          {
            src: "/projects/notion-process/board.png",
            width: 910,
            height: 640,
            alt: "업무 상태 흐름도와 상태별 칸으로 나뉜 Notion 작업 보드",
            caption: "실제 사용 중인 업무 관리 템플릿 (업무명은 흐리게 처리)",
          },
        ],
        rows: [
          {
            label: "상태 흐름",
            items:
              "개발 전 요구사항 정리 → 개발 예정 → 개발 중(프론트·백엔드 작업) → 테스트 → 프론트엔드 빌드 대기 → 배포 대기 → 배포 완료",
          },
          {
            label: "자동화",
            items:
              "일괄 빌드 완료·일괄 배포 완료 버튼으로 여러 Task 상태를 한 번에 바꿉니다.",
          },
        ],
      },
    ],
  },
  {
    id: "ux-proposals",
    kicker: "노코드 데이터 관리 플랫폼",
    title: "직접 써 보며 찾은 사용성 문제 3건 개선 제안",
    focus: "사용성 개선",
    period: "2026.04",
    stack: ["사용성 분석", "UX 원칙", "사례 분석"],
    summary:
      "서비스를 직접 쓰며 걸리는 지점을 찾아, UX 원칙과 다른 제품의 사례를 근거로 개선안 3건을 정리했습니다.",
    context: [
      "드로어 닫기 아이콘의 방향이 실제로 닫히는 방향과 반대였습니다.",
      "필드를 만들다 참조할 폴더가 없으면 모달을 닫고 Drive로 가야 했습니다.",
      "항목을 여러 개 만들 때마다 모달을 다시 열고 같은 입력을 반복해야 했습니다.",
    ],
    decision: [
      "닫기 아이콘을 드로어가 닫히는 방향으로 바꾸자고 제안했습니다.",
      "폴더 선택 모달 안에서 바로 새 폴더를 만드는 기능을 제안했습니다.",
      "생성 모달에 'Create more' 옵션을 두어, 켜면 생성 후에도 모달을 유지하고 입력값만 비우자고 제안했습니다.",
    ],
    result: [
      "폴더 지정 작업 6단계 이상 → 3단계 (기대 효과)",
      "5건 연속 생성 시 모달 열기 5회 → 1회 (기대 효과)",
    ],
    images: [
      {
        src: "/projects/ux-proposals/folder-after.png",
        width: 950,
        height: 806,
        alt: "폴더 선택 모달 하단의 새로운 폴더 버튼과 새 폴더 이름 입력 칸",
        caption: "제안 — '새로운 폴더'로 그 자리에서 만들고 이름을 입력",
      },
    ],
    posts: [
      {
        label: "블로그: [UX 개선안] 1. 드로어 닫기 아이콘 방향 불일치 개선",
        href: "https://amaran-th.vercel.app/UX%EA%B0%9C%EC%84%A0%EC%95%881.%EB%93%9C%EB%A1%9C%EC%96%B4%EB%8B%AB%EA%B8%B0%EC%95%84%EC%9D%B4%EC%BD%98%EB%B0%A9%ED%96%A5%EB%B6%88%EC%9D%BC%EC%B9%98%EA%B0%9C%EC%84%A0",
      },
      {
        label: "블로그: [UX 개선안] 2. 인라인 폴더 생성 기능 지원 제안",
        href: "https://amaran-th.vercel.app/UX%EA%B0%9C%EC%84%A0%EC%95%882.%EC%BB%A8%ED%85%8D%EC%8A%A4%ED%8A%B8%EC%9D%B4%ED%83%88%EC%9D%84%EB%A7%89%EA%B8%B0%EC%9C%84%ED%95%9C%EC%9D%B8%EB%9D%BC%EC%9D%B8%ED%8F%B4%EB%8D%94%EC%83%9D%EC%84%B1%EA%B8%B0%EB%8A%A5%EC%A7%80%EC%9B%90%EC%A0%9C%EC%95%88",
      },
      {
        label: "블로그: [UX 개선안] 3. 연속 생성 패턴 도입 제안",
        href: "https://amaran-th.vercel.app/UX%EA%B0%9C%EC%84%A0%EC%95%883.%EC%97%B0%EC%86%8D%EC%83%9D%EC%84%B1ContinuousCreation%ED%8C%A8%ED%84%B4%EB%8F%84%EC%9E%85%EC%A0%9C%EC%95%88",
      },
    ],
    sections: [
      {
        label: "방법",
        title: "걸리는 지점을 근거와 함께 제안하기",
        lead: "서비스를 직접 쓰며 걸리는 지점을 기록하고, 같은 형식으로 정리해 블로그 시리즈로 공유했습니다.",
        steps: [
          {
            who: "관찰",
            text: "어느 화면에서 무엇을 하다 어디서 막히는지 기록",
          },
          {
            who: "원인",
            text: "UX 원칙(Norman의 실행 간극·자연스러운 대응, Jakob's Law, 피츠의 법칙 등)으로 왜 불편한지 설명",
          },
          {
            who: "사례",
            text: "Notion·Jira·GitHub·OS 파일 대화상자 등 다른 제품이 같은 문제를 어떻게 푸는지 비교",
          },
          {
            who: "제안",
            text: "바꿀 UI와 동작, 적용 범위, 권한·오류·접근성 같은 고려사항, 기대 효과까지 정리",
          },
        ],
      },
      {
        label: "아이콘",
        title: "닫기 아이콘이 반대 방향을 가리킨다",
        shots: [
          {
            src: "/projects/ux-proposals/drawer.png",
            width: 1026,
            height: 1176,
            alt: "오른쪽 드로어의 닫기 아이콘과 열리고 닫히는 방향을 표시한 화면",
            caption:
              "드로어는 오른쪽으로 닫히는데 닫기 아이콘은 왼쪽(«)을 가리킨다",
          },
        ],
        rows: [
          {
            label: "문제",
            items:
              "오른쪽에서 열리는 설정 드로어는 오른쪽으로 닫히는데, 닫기 아이콘은 왼쪽(«)을 가리킵니다.",
          },
          {
            label: "근거",
            items:
              "아이콘이 가리키는 방향과 실제 움직임이 어긋나면 직관적 이해를 방해합니다(Norman의 자연스러운 대응). Notion·MUI Select도 닫기 아이콘이 패널이 사라지는 방향을 가리킵니다.",
          },
          {
            label: "제안",
            items:
              "«를 »로 바꾸고, 오른쪽에서 열리는 드로어 전체를 '닫기 아이콘 방향 = 퇴장 방향' 규칙으로 점검합니다.",
          },
          {
            label: "기대 효과",
            items:
              "아이콘 교체만으로 적용돼 로직 변경 없이 예측 가능성과 일관성을 높입니다.",
          },
        ],
      },
      {
        label: "폴더",
        title: "폴더가 없으면 하던 일을 버리고 나가야 한다",
        layout: "top",
        shots: [
          {
            src: "/projects/ux-proposals/folder-before.png",
            width: 950,
            height: 806,
            alt: "필드 추가 모달 위에 열린 폴더 선택 모달",
            caption: "기존 — 폴더가 없으면 모달을 닫고 Drive로 가야 한다",
          },
          {
            src: "/projects/ux-proposals/folder-after.png",
            width: 950,
            height: 806,
            alt: "폴더 선택 모달 하단의 새로운 폴더 버튼과 새 폴더 이름 입력 칸",
            caption: "제안 — '새로운 폴더'로 그 자리에서 만들고 이름을 입력",
          },
        ],
        rows: [
          {
            label: "문제",
            items:
              "파일 필드에 연결할 폴더가 없으면 모달을 닫고 Drive에서 폴더를 만든 뒤 돌아와야 해, 입력하던 필드 정보가 사라집니다.",
          },
          {
            label: "제안",
            items:
              "폴더 선택 모달에 '새로운 폴더' 버튼을 두어, 고른 폴더 아래에 바로 만들고 자동으로 선택합니다.",
          },
        ],
      },
      {
        label: "폴더 · 근거",
        title: "필드를 만들며 폴더를 고르는 것이 목표",
        metrics: [
          { label: "화면 전환", before: "2회 이상", after: "0회" },
          { label: "작업 단계", before: "6단계 이상", after: "3단계" },
        ],
        rows: [
          {
            label: "근거",
            items:
              "사용자의 목표는 '필드를 만들며 폴더를 지정하는 것'인데 시스템은 두 작업으로 나눕니다(Norman의 실행 간극). 화면을 오가면 맥락을 되찾는 비용도 듭니다.",
          },
          {
            label: "사례",
            items:
              "Notion의 새 페이지 생성, Chrome 북마크의 폴더 생성, OS 파일 대화상자의 'New Folder'처럼 선택 UI 안에서 만드는 것이 익숙한 패턴입니다.",
          },
          {
            label: "고려사항",
            items:
              "생성 권한이 없으면 숨기거나 비활성화하고, 중복 이름 같은 오류는 모달 안에 표시하며, 새 폴더를 트리에 바로 반영합니다.",
          },
        ],
        note: "수치는 제안 단계의 기대 효과입니다.",
      },
      {
        label: "연속 생성",
        title: "여러 개를 만들 때마다 모달을 다시 연다",
        layout: "top",
        shots: [
          {
            src: "/projects/ux-proposals/create-more-before.png",
            width: 1099,
            height: 694,
            alt: "필드를 연속으로 만들 때 모달과 필드 추가 버튼을 오가는 마우스 경로",
            caption: "기존 — 항목마다 모달을 다시 열어야 한다",
          },
          {
            src: "/projects/ux-proposals/create-more-after.png",
            width: 1098,
            height: 696,
            alt: "필드 추가 모달 하단의 Create more 체크박스",
            caption: "제안 — 'Create more'를 켜면 생성 후에도 모달이 열려 있다",
          },
        ],
        rows: [
          {
            label: "문제",
            items:
              "필드·템플릿 구성 요소를 여러 개 만들 때마다 멀리 있는 생성 버튼으로 돌아가 모달을 다시 열어야 합니다.",
          },
          {
            label: "제안",
            items:
              "'Create more'를 켜면 생성 후에도 모달을 유지하고 입력값만 비웁니다.",
          },
        ],
      },
      {
        label: "연속 생성 · 근거",
        title: "반복 입력이 많은 관리 도구의 표준 패턴",
        metrics: [
          { label: "5건 만들 때 모달 열기", before: "5회", after: "1회" },
          { label: "모달 ↔ 목록 전환", before: "4회", after: "0회" },
        ],
        rows: [
          {
            label: "근거",
            items:
              "멀리 있는 버튼을 매번 다시 조준하는 비용이 쌓이고(피츠의 법칙), 모달이 닫힐 때마다 몰입이 끊깁니다.",
          },
          {
            label: "사례",
            items:
              "Jira 'Create another', GitHub 'Create more', RealOffice 360 'Save and add another'",
          },
          {
            label: "정책",
            items:
              "기본값은 꺼짐으로 기존 경험을 지키고, 성공은 토스트로 알리며 실패하면 입력을 그대로 둡니다. 필드·구성 요소 추가처럼 반복이 잦은 화면부터 적용합니다.",
          },
        ],
        note: "수치는 제안 단계의 기대 효과입니다.",
      },
    ],
  },
];

/** 사례 외 실무 */
export const WORK_EXTRAS = [
  {
    title: "고객사 요청 대응",
    body: "Redmine으로 요청·오류를 접수·분류하고, 요구사항과 대응 결과를 개발에 반영했습니다.",
    stack: ["Redmine"],
  },
];

/**
 * 메인 '주요 프로젝트' 묶음. cover는 실제 캡처 경로, 없으면 art(일러스트 도식)를 그린다.
 * extras는 상세 페이지 없이 펼쳐 보는 항목.
 */
export type ProjectGroup = {
  id: string;
  title: string;
  tag: string;
  period: string;
  desc: string;
  projects: string[];
  extras?: { title: string; body: string }[];
  /** 묶음 전체의 기술 스택·팀 구성 */
  stack?: string[];
  team?: string;
  cover?: string;
  art?: "refinery" | "inhouse" | "gis";
};

export const PROJECT_GROUPS: ProjectGroup[] = [
  {
    id: "refinery",
    title: "정유 공정 작업 관리 플랫폼",
    tag: "SI · 주식회사 비멕스",
    period: "2024.09 – 2026.09(2년 1개월)",
    desc: "정유 공장의 작업허가·사고·변경관리·위험성 평가·교육·도면 업무를 다루는 공정안전관리 플랫폼입니다. 인턴(현장실습)부터 프론트엔드 개발·유지보수, 릴리스 운영, 고객사 대응을 맡았습니다.",
    team: "디자이너 1 · 프론트엔드 1 · 백엔드 2",
    stack: [
      "Next.js 13",
      "React",
      "TypeScript",
      "Recoil",
      "TanStack Query",
      "MUI",
      "React Flow",
    ],
    projects: [
      "gps",
      "swagger",
      "bowtie",
      "stream",
      "refactor",
      "handover",
      "notion-process",
    ],
    extras: WORK_EXTRAS,
    art: "refinery",
  },
  {
    id: "inhouse",
    title: "노코드 데이터 관리 플랫폼",
    tag: "자사 솔루션 · 주식회사 비멕스",
    period: "2026.03 – 2026.04(2개월)",
    desc: "산업 데이터를 관리하는 업무 화면(템플릿)을 사용자가 페이지·패널·필드를 조합해 직접 구성하는 노코드 플랫폼입니다. 템플릿 편집기에 자연어로 화면을 만드는 AI 빌더를 붙이고, 직접 써 보며 찾은 사용성 문제를 개선안으로 정리했습니다.",
    projects: ["agent", "ux-proposals"],
    art: "inhouse",
  },
  {
    id: "gis",
    title: "GIS Viewer",
    tag: "공간정보 뷰어 라이브러리 · 주식회사 비멕스",
    period: "2026.06 – 2026.08(3개월)",
    desc: "위성 지도·공정 도면·360° 파노라마·3D 모델 위에서 설비 지점과 데이터를 찾아보는 공간정보 뷰어 라이브러리입니다. 설계·개발을 맡았고, GPU 가속이 없는 현장 디바이스에서도 쓸 수 있도록 성능을 측정하며 개선했습니다.",
    projects: [
      "gis-tiles",
      "gis-overlay",
      "gis-lowpower",
      "gis-adapter",
      "gis-equipment",
      "gis-3d",
    ],
    extras: [
      {
        title: "파노라마 촬영 협력업체와 데이터 형식·일정 조율",
        body: "촬영 업체와 소통하며 파노라마 데이터 형식을 뷰어에 맞추고 작업 일정을 조율했습니다. 업체 엑셀(촬영 좌표·지점 연결 정보)은 받은 양식 그대로 파서에서 GeoJSON으로 바꿔 쓰고, 양식 표준화는 업체와 따로 협의했습니다.",
      },
    ],
    art: "gis",
  },
];

/**
 * 토이 프로젝트 한 줄 설명 (Playground Works의 path 기준).
 * 서비스 앱의 재치 있는 문구 대신, 처음 보는 사람이 무슨 도구인지 바로 알 수 있게 쓴다.
 */
/**
 * PDF 포트폴리오(`/pdf`, PPT 규격)의 2~11장에 넣을 실무 사례 — 적은 순서대로 한 장씩.
 * 성과(수치·결과)가 분명한 사례를 고른다. 장 내용은 각 사례의 `METRICS`·`sections[].metrics`·`context`·`decision`·`result`에서 만든다.
 * 1장(자기소개·기본 이력·보유 기술)과 마지막 장(커뮤니티 운영·토이 프로젝트)은 따로 고르지 않는다.
 */
export const DECK_PROJECTS = [
  "gps",
  "swagger",
  "bowtie",
  "stream",
  "refactor",
  "agent",
  "gis-tiles",
  "gis-overlay",
  "gis-lowpower",
  "gis-equipment",
];

/** PDF 포트폴리오 마지막 장에 보일 대표 토이 프로젝트(서비스 경로) — 적은 순서대로 */
export const DECK_TOYS = [
  "/bamti-interview",
  "/nemo-nemo-beam",
  "/voyager",
  "/knit-muffler",
  "/yearly-receipt",
];

/** 토이 프로젝트 한 줄 소개 — 서비스 사이트 부제(`apps/services/lib/tools.ts`의 `TOOLS[].desc`)와 같게 둔다 */
export const TOY_SUMMARIES: Record<string, string> = {
  "/knit-muffler": "한 코 한 코, 틀리지 말고 빠르게!",
  "/visual-novel-studio": "쉽게 만드는 나만의 비주얼노벨",
  "/stellar-forge": "핵융합 순서대로 원소를 합성하는 항성 시뮬레이션",
  "/yearly-receipt": "올해 목표, 얼마나 달성했나요? 영수증을 출력하시겠습니까?",
  "/nemo-nemo-beam": "픽셀아트의, 픽셀아트에 의한, 픽셀아트를 위한 에디터",
  "/asset-simulator": "내 작고 귀여운 돈, 잘 모이고 있나?",
  "/text-encoding": "'가'는 UTF-8로 EA B0 80",
  "/color-picker": "색상 스포이트와 나만의 컬러팔레트 만들기",
  "/monorism": "앞뒷면을 조합해 만드는 모자이크 아트",
  "/stage-lighting": "간단 무대 조명 시뮬레이터",
  "/char-counter": "간이 자소서 노트",
  "/voyager": "보이저 1호의 1광일 돌파 기념 연대기",
  "/bamti-interview": "면접관도 질문도 내가 정하는 셀프 모의 면접",
};

/** 회사 밖·이전 프로젝트 */
export type EarlyProject = {
  id: string;
  name: string;
  where: string;
  role: string;
  desc: string;
  /** 요점형 — story가 없을 때 쓴다 */
  points?: string[];
  /** 사례형(상황→판단과 실행→결과) */
  story?: Pick<CaseStudy, "context" | "decision" | "verification" | "result">;
  badge?: string;
  /** 수상 — 언제·무엇·어디서 (표지의 성과 줄) */
  award?: string;
  stack: string[];
  repos?: PostLink[];
  /** 배포된 서비스 주소 */
  site?: PostLink;
  /** 발표 영상 */
  videos?: PostLink[];
  posts?: PostLink[];
  images?: Shot[];
  /** 있으면 story·points 대신 이 장 구성으로 슬라이드를 만든다 */
  sections?: Section[];
};

/** 팀 프로젝트 — 최신순 */
export const EARLY_PROJECTS: EarlyProject[] = [
  {
    id: "safety-monitor",
    award:
      "2024.11 부산디지털혁신아카데미 해커톤(Dev-ton) 기술상 · 부산정보산업진흥원",
    sections: [
      {
        label: "배경",
        title: "왜 열화상과 음향인가",
        layout: "top",
        problem:
          "최근 3년 요양병원 환자안전사고의 79.9%가 낙상이었고, 중증·사망으로 이어지는 비율도 낙상에서 가장 높았습니다. 골든아워를 지키려면 사고를 빨리 알아채야 합니다.",
        shots: [
          {
            src: "/projects/safety-monitor/accident-stats.png",
            width: 1600,
            height: 490,
            alt: "요양병원 환자안전사고 유형과 사고 종류별 위해 정도 그래프",
            caption:
              "최근 3년 요양병원 환자안전사고 유형과 위해 정도 (발표 자료)",
          },
        ],
        rows: [
          {
            label: "RGB CCTV",
            items:
              "사람을 식별할 수 있어 사생활을 침해하고, 야간에는 쓰기 어렵습니다.",
          },
          {
            label: "mmWave 레이더",
            items:
              "측정 범위(약 4m)마다 장비가 필요해 비용이 크고, 포인트 클라우드는 사고 과정을 설명하지 못해 책임 분쟁의 증거로 쓰기 어렵습니다.",
          },
          {
            label: "해결 방향",
            items:
              "열화상 카메라로 사고 상황을 녹화하고, 음향으로 넓은 지역과 카메라 사각지대를 살핍니다.",
          },
        ],
      },
      {
        label: "서비스",
        title: "감지부터 기록까지 — 서비스가 돌아가는 방식",
        steps: [
          {
            who: "수집",
            text: "병실에 단 열화상 카메라와 마이크가 라즈베리파이로 영상과 음향을 모읍니다.",
          },
          {
            who: "탐지",
            text: "AI 서버가 음향(EfficientNet-B0)과 열화상 동영상(Conv3D)의 분류 결과를 voting(Late Fusion)해 사고를 판단합니다.",
          },
          {
            who: "전달",
            text: "백엔드 서버가 병실 영상(약 4KB 이미지, 초당 10장)과 사고 알림을 WebSocket(STOMP)으로 웹에 보냅니다.",
          },
          {
            who: "기록",
            text: "사고가 감지되면 전후 30초 영상을 S3에 저장합니다.",
          },
          {
            who: "활용",
            text: "병원 관계자는 웹에서 실시간 모니터링·사고 영상·통계를 보고, 보호자는 SMS로 사고 알림을 받습니다.",
          },
        ],
        note: "AI 모델·백엔드·인프라는 팀원이, 웹 클라이언트는 본인이 맡았습니다.",
      },
      {
        label: "역할",
        title: "팀 시스템 안에서 맡은 부분",
        shots: [
          {
            src: "/projects/safety-monitor/roles.png",
            width: 1600,
            height: 1357,
            alt: "AI 서버·백엔드 서버·클라이언트로 나뉜 역할 분담도",
            caption: "역할 분담 (발표 자료) — 클라이언트 서비스 담당",
          },
        ],
        rows: [
          {
            label: "팀 구성",
            items: [
              "AI 모델 구축 1명",
              "API 개발·인프라 구축 1명",
              "기획·디자인·클라이언트 1명 (본인)",
            ],
          },
          {
            label: "내 담당",
            items: [
              "UI/UX 서비스 기획·디자인",
              "클라이언트 애플리케이션 구현",
              "프론트엔드 Dockerfile·GitHub Actions CI/CD 작성",
            ],
          },
          { label: "사용자", items: "병원 관계자(간호사·의사)와 보호자" },
        ],
      },
      {
        label: "기획",
        title: "두 사용자를 위한 두 가지 서비스",
        shots: [
          {
            src: "/projects/safety-monitor/design.png",
            width: 888,
            height: 626,
            alt: "Figma 화면 디자인 시안",
            caption: "Figma 디자인 시안",
          },
        ],
        rows: [
          {
            label: "관리자 서비스",
            items:
              "전국 요양병원 관리, 관리자 권한 부여, 병원별 안전사고 통계, 전국 안전사고 현황 조회",
          },
          {
            label: "운영 서비스",
            items:
              "안전사고 알림, 사고 영상 제공, 병실 실시간 스트리밍, 병실·환자·보호자 등록, 사후 보고서",
          },
          {
            label: "권한",
            items:
              "병원 관계자와 보호자가 볼 수 있는 데이터를 나누려고 권한을 '관리자'와 '일반 회원'으로 구분했습니다.",
          },
        ],
        note: "착수보고서의 기획 기준입니다.",
      },
      {
        label: "모니터링",
        title: "실시간 모니터링 화면",
        layout: "top",
        shots: [
          {
            src: "/projects/safety-monitor/monitoring-page.png",
            width: 1600,
            height: 585,
            alt: "병실별 열화상 영상과 사고 발생 알림이 보이는 실시간 모니터링 페이지",
            caption: "실시간 모니터링 페이지 — 왼쪽에 사고 발생 알림",
          },
        ],
        rows: [
          {
            label: "화면 구성",
            items:
              "병실별 열화상 영상을 큰 화면 하나와 작은 화면 네 개로 배치하고, 카메라 편집 버튼을 두었습니다.",
          },
          {
            label: "사고 알림",
            items:
              "사고가 나면 왼쪽에 'OOO호에서 사고가 발생했습니다' 알림이 쌓이고, 누르면 사고 대응 모달이 열립니다.",
          },
          {
            label: "실시간 수신",
            items:
              "열화상 이미지와 사고 알림을 STOMP 토픽으로 받아 바로 렌더링합니다.",
          },
        ],
      },
      {
        label: "스트리밍",
        title: "영상이 화면까지 오는 길",
        shots: [
          {
            src: "/projects/safety-monitor/streaming.png",
            width: 1600,
            height: 1226,
            alt: "카메라에서 클라이언트까지 이어지는 실시간 이미지 스트리밍 설계도",
            caption: "실시간 이미지 스트리밍 설계 (발표 자료)",
          },
        ],
        rows: [
          {
            label: "팀의 흐름",
            items:
              "카메라 → 라즈베리파이 → FastAPI 서버 → 백엔드 서버 → 클라이언트. 백엔드는 이미지를 임시 저장소(RabbitMQ)에 두었다가 사고가 감지되면 전후 30초 영상을 S3에 저장합니다.",
          },
          {
            label: "내 구현",
            items:
              "약 4KB 열화상 이미지(초당 10장)와 사고 알림을 WebSocket(STOMP) 토픽으로 구독해 모니터링 화면에 띄우고, S3 URL로 사고 영상을 불러옵니다.",
          },
        ],
      },
      {
        label: "사고 기록",
        title: "사고 영상 다시 보기와 원인 라벨링",
        shots: [
          {
            src: "/projects/safety-monitor/accident-video.png",
            width: 1285,
            height: 697,
            alt: "사고 영상 재생과 사고 원인 라벨링 모달",
            caption: "사고 영상 재생·라벨링 모달",
          },
        ],
        rows: [
          {
            label: "다시 보기",
            items: "사고 알림에서 S3에 저장된 사고 영상을 바로 재생합니다.",
          },
          {
            label: "라벨링",
            items:
              "같은 모달에서 사고 원인을 라벨링해, 사고 기록과 통계에 쓰이게 했습니다.",
          },
        ],
      },
      {
        label: "통계",
        title: "쌓인 사고 기록을 통계로",
        layout: "top",
        shots: [
          {
            src: "/projects/safety-monitor/stat-charts.png",
            width: 1600,
            height: 1105,
            alt: "연간·월간, 사고 원인별·총 건수별 사고 현황 그래프 4종",
            caption: "사고 발생 현황 그래프 4종",
          },
          {
            src: "/projects/safety-monitor/stat-page.png",
            width: 1600,
            height: 1258,
            alt: "국내 낙상사고 통계 조회 페이지",
            caption: "통계 조회 페이지",
          },
        ],
        rows: [
          {
            label: "그래프",
            items:
              "연간·월간 × 사고 원인별·총 건수별, 네 가지로 사고 현황을 봅니다.",
          },
          {
            label: "통계 페이지",
            items:
              "기간·연도·그룹화 기준을 골라 보고, 요약 수치와 사고 이력 표를 함께 보여 줍니다.",
          },
          {
            label: "목적",
            items:
              "사고 취약 지점을 파악해 예방 조치에 활용하는 것이 기획 목표였습니다.",
          },
        ],
      },
      {
        label: "성과",
        title: "팀 성과",
        metrics: [
          {
            label: "음향 분류 모델 F1",
            after: "0.9982",
            note: "EfficientNet-B0",
          },
          { label: "열화상 동영상 모델 F1", after: "0.9095", note: "Conv3D" },
          {
            label: "TensorRT 최적화 후 추론 속도",
            after: "7.4배 · 3.8배",
            note: "음향 · 열화상, 데이터 전송 간격(5초)보다 짧음",
          },
        ],
        rows: [
          {
            label: "수상",
            items:
              "2024.11 부산디지털혁신아카데미 해커톤(Dev-ton) 기술상 — 부산정보산업진흥원",
          },
          {
            label: "발표",
            items: "2024 전기 부산대학교 정보컴퓨터공학부 졸업과제 발표",
          },
          {
            label: "AI 데이터",
            items:
              "열화상 데이터는 공개 데이터셋이 부족해 팀이 직접 촬영했습니다.",
          },
        ],
        note: "AI 모델 수치는 AI 담당 팀원의 결과입니다.",
      },
    ],
    name: "Safe Catcher",
    where: "부산대학교 정보컴퓨터공학부 2024 전기 졸업과제 · 2024.05 – 11",
    role: "기획·디자인·프론트엔드 (AI 1 · 백엔드·인프라 1 · 기획·디자인·프론트엔드 1)",
    desc: "병실의 열화상 카메라와 마이크 입력을 받아 낙상 사고를 감지해, 병원 관계자에게 실시간 영상과 사고 알림을 발송하고 사고 영상·통계를 남기는 노인복지시설 안전사고 모니터링 플랫폼",
    story: {
      context: [
        "노인복지시설의 낙상은 빨리 알아채야 하지만, RGB CCTV는 환자의 사생활을 침해합니다.",
        "기존 mmWave 레이더는 측정 범위(약 4m)마다 장비가 필요해 비용이 크고, 포인트 클라우드로는 사고 과정을 설명하기 어려워 책임 분쟁의 증거로 쓰기 힘들었습니다.",
        "팀은 열화상 영상과 음향을 함께 쓰는 멀티모달 AI로 낙상을 감지하고, 사고 과정을 영상으로 남기는 플랫폼을 만들었습니다.",
      ],
      decision: [
        "웹 서비스 세부 요구사항을 기획하고, 모니터링·사고 기록·통계 화면의 UI/UX를 Figma로 디자인했습니다.",
        "TypeScript·React로 클라이언트를 개발했습니다. 병실 열화상 이미지(약 4KB, 초당 10장)와 사고 알림을 WebSocket(STOMP) 토픽으로 받아 실시간 모니터링 화면에 띄웠습니다.",
        "사고 알림에서 S3에 저장된 사고 영상을 다시 재생하고 사고 원인을 라벨링하는 모달을 만들었습니다.",
        "연간·월간, 사고 원인별·총 건수별 사고 현황을 보여 주는 통계 페이지를 만들고, 클라이언트 서비스를 배포했습니다.",
      ],
      result: [
        "2024 전기 정보컴퓨터공학부 졸업과제 발표",
        "부산디지털혁신아카데미 해커톤(Dev-ton) 기술상",
      ],
    },
    badge: "기술상",
    stack: [
      "React",
      "TypeScript",
      "Redux",
      "React Query",
      "MUI",
      "TailwindCSS",
      "WebSocket (STOMP)",
      "Figma",
    ],
    repos: [
      {
        label: "pnucse-capstone-2024/Capstone-2024-team-33",
        href: "https://github.com/pnucse-capstone-2024/Capstone-2024-team-33",
      },
    ],
    // 착수보고서·포스터·발표 자료 기준. 배포 주소가 보이는 브라우저 상단은 잘라 냈고, 팀원 이름이 든 장은 쓰지 않는다.
    images: [
      {
        src: "/projects/safety-monitor/monitoring-page.png",
        width: 1600,
        height: 585,
        alt: "병실별 열화상 영상과 사고 발생 알림이 보이는 실시간 모니터링 페이지",
        caption: "실시간 모니터링 페이지 — 왼쪽에 사고 발생 알림",
      },
      {
        src: "/projects/safety-monitor/accident-video.png",
        width: 1285,
        height: 697,
        alt: "사고 영상 재생과 사고 원인 라벨링 모달",
        caption: "사고 영상 재생·라벨링 모달",
      },
      {
        src: "/projects/safety-monitor/stat-page.png",
        width: 1600,
        height: 1258,
        alt: "국내 낙상사고 통계 조회 페이지",
        caption: "통계 조회 페이지",
      },
      {
        src: "/projects/safety-monitor/design.png",
        width: 888,
        height: 626,
        alt: "Figma 화면 디자인 시안",
        caption: "Figma 디자인 시안",
      },
    ],
  },
  {
    id: "mileage",
    name: "SW 활동 마일리지 사이트",
    where: "부산대학교 소프트웨어융합교육원 SW개발팀 조교 · 2024.02 – 08",
    role: "유지보수·기능 개발 · 웹사이트 QA",
    desc: "학생 SW 활동 마일리지 관리 웹사이트",
    points: [
      "HTML·CSS·JavaScript·PHP 기존 소스 유지보수",
      "마일리지 적립 기준과 계산 로직 설계, 관리 기능 구현",
      "공식 웹사이트 QA — 오류·개선 사항을 정리해 외주 업체에 전달·관리",
    ],
    // 이력서(조교 아르바이트 항목)에 적힌 사실만 쓴다. 화면 캡처·적립 기준 예시가 생기면 장에 더한다.
    sections: [
      {
        label: "개요",
        title: "SW개발팀 조교로 맡은 세 가지 일",
        lead: "부산대학교 소프트웨어융합교육원 SW개발팀에서 7개월간 조교로 일하며 웹사이트 두 곳과 교내 특강 운영을 맡았습니다.",
        rows: [
          {
            label: "마일리지 사이트",
            items: "학생 SW 활동 마일리지 관리 웹사이트 유지보수·기능 개발",
          },
          {
            label: "공식 웹사이트",
            items: "교육원 공식 웹사이트 기능 테스트·품질 관리",
          },
          { label: "SW 개발 특강", items: "교내 SW 개발 특강 운영·진행 보조" },
        ],
      },
      {
        label: "마일리지",
        title: "기존 소스 유지보수와 마일리지 로직 설계",
        lead: "HTML·CSS·JavaScript·PHP로 된 기존 소스코드를 유지보수하면서, 마일리지 기능을 설계하고 구현했습니다.",
        steps: [
          { who: "적립 기준", text: "마일리지 적립 기준을 설계했습니다." },
          {
            who: "계산 로직",
            text: "적립 기준에 맞춰 마일리지를 계산하는 로직을 설계했습니다.",
          },
          { who: "관리 기능", text: "마일리지 관리 기능을 구현했습니다." },
        ],
      },
      {
        label: "QA",
        title: "공식 웹사이트 QA와 외주 업체 소통",
        lead: "교육원 공식 웹사이트의 기능 테스트와 품질 관리를 맡았습니다.",
        steps: [
          {
            who: "기능 테스트",
            text: "공식 웹사이트의 기능을 테스트했습니다.",
          },
          {
            who: "정리",
            text: "테스트에서 발견한 오류와 개선 사항을 정리했습니다.",
          },
          {
            who: "전달·관리",
            text: "정리한 내용을 외주 개발업체에 전달하고 관리했습니다.",
          },
        ],
      },
    ],
    stack: ["PHP", "JavaScript", "HTML·CSS"],
  },
  {
    id: "doore",
    award:
      "2024.02 지역현안 Capstone Design 경진대회 최우수상 · 데이터기반 지역사회 문제해결형 AI인력양성사업단",
    name: "두레",
    where: "BDD 동아리 · 2023.11 – 2024.05",
    role: "기획 총괄 · 백엔드 (백엔드 5 · 프론트엔드 5 · 디자이너 2)",
    desc: "팀원들이 스터디·학습 자료로 팀의 '텃밭'(GitHub 잔디 모티브)을 함께 가꾸고, 다른 팀과 순위를 겨루는 팀 스터디 플랫폼",
    // 백엔드 기여는 저장소의 본인 커밋·이슈·PR(2024.01 – 05)에서 확인한 것만 쓴다.
    // 이후 다른 팀원이 구조를 바꿨을 수 있어, 도식은 본인이 작성한 시점의 코드 기준이다.
    sections: [
      {
        label: "기획",
        title: "기획 워크숍을 열어 12명이 같은 설계를 공유하도록",
        shots: [
          {
            src: "/projects/doore/storymap.jpg",
            width: 1400,
            height: 1050,
            alt: "포스트잇으로 완성한 사용자 스토리 맵",
            caption: "완성한 사용자 스토리 맵",
          },
        ],
        rows: [
          {
            label: "워크숍",
            items: [
              "9시간 분량의 기획 워크숍을 계획하고 진행을 이끎",
              "린 캔버스·브레인스토밍·사용자 스토리 맵 기법 도입",
            ],
          },
          {
            label: "공유",
            items:
              "넓은 벽면과 포스트잇을 활용해 도메인 규칙과 기획 내용을 팀 전체가 한눈에 파악할 수 있게 했습니다.",
          },
          {
            label: "협업 규칙",
            items: [
              "팀 일정 관리, 개발 초기 협업 규칙 정립",
              "GitHub Discussions로 기술 논의 문화 조성",
            ],
          },
        ],
      },
      {
        label: "ERD",
        title: "데이터 모델 설계와 백엔드 초기 셋팅",
        figure: "doore-erd",
        rows: [
          {
            label: "ERD",
            items: "9개 테이블의 데이터 모델을 설계했습니다.",
          },
          {
            label: "초기 프로젝트 셋팅",
            items: [
              "핵심 엔티티 및 BaseEntity를 작성",
              "application.yml, JUnit 의존성, 코드 스타일 파일로 초기 main 브랜치 구성",
            ],
          },
          {
            label: "컨벤션",
            items:
              "아키텍처·폴더 구조, 예외 처리 방식, GitHub·코드 컨벤션을 정했습니다.",
          },
        ],
        note: "2024.01 직접 작성한 schema.sql 기준. 공통 컬럼(id, is_deleted, created_at, updated_at)은 생략했습니다.",
      },
      {
        label: "로그인",
        title: "구글 소셜 로그인 · 회원가입 기능 구현",
        problem:
          "구글 계정을 통해 서비스에 인증할 수 있도록, 소셜 로그인 기능을 구현했습니다.",
        steps: [
          {
            who: "프론트엔드",
            text: "구글에서 받은 인가 코드를 POST /login/google로 보냅니다.",
          },
          {
            who: "GoogleClient",
            text: "인가 코드로 구글 액세스 토큰을 받고, 그 토큰으로 계정 프로필을 조회합니다.",
          },
          {
            who: "MemberCommandService",
            text: "google_id로 회원을 찾고, 없으면 프로필(이름·이메일·사진)로 새로 가입시킵니다.",
          },
          {
            who: "JwtTokenGenerator",
            text: "memberId를 담은 JWT(HS256)를 발급해 응답합니다. 만료·위조 토큰은 예외로 구분합니다.",
          },
        ],
        rows: [
          {
            label: "테스트·문서",
            items:
              "빌더 패턴과 Fixture로 LoginService·MemberCommandService·토큰 생성 테스트를 짜고, Spring REST Docs로 로그인 API 문서를 만들었습니다.",
          },
        ],
      },
      {
        label: "배포",
        title: "운영 서버와 배포 파이프라인",
        steps: [
          {
            who: "AWS",
            text: "VPC 서브넷과 RDS·EC2 보안 그룹을 만들고 운영 서버(RDS·EC2)를 세팅했습니다.",
          },
          {
            who: "GitHub Actions · 빌드",
            text: "MySQL 서비스 컨테이너를 띄워 Gradle 빌드·테스트를 돌리고, 결과 jar를 커밋 해시 이름으로 압축합니다.",
          },
          {
            who: "S3",
            text: "OIDC 역할로 AWS 자격 증명을 받아, 빌드 결과물을 S3에 올립니다.",
          },
          {
            who: "운영 EC2 · 배포",
            text: "self-hosted 러너가 커밋 해시를 넘겨 배포 스크립트(deploy.sh)를 실행합니다.",
          },
          {
            who: "Slack",
            text: "성공·실패와 관계없이 배포 결과를 Slack으로 알립니다.",
          },
        ],
        note: "운영 배포 워크플로(deploy_prod.yml) 직접 작성. 테스트 실패로 배포가 막혔을 때 테스트를 고쳐 복구했습니다.",
      },
      {
        label: "API",
        title: "팀원·스터디 조회 API",
        rows: [
          {
            label: "팀원 목록·검색",
            items: [
              "특정 팀의 팀원 목록 조회",
              "키워드를 넣으면 이름·이메일이 그 키워드로 시작하는 팀원만 조회(JPQL like)",
              "이름 순 정렬, 테스트와 REST Docs 문서 포함",
            ],
          },
          {
            label: "내 팀·스터디",
            items: [
              "내가 속한 팀 목록과 스터디 목록 조회 API",
              "스터디는 study·participant·team·crop·curriculum_item을 조인한 쿼리 하나로 조회(JdbcTemplate)",
            ],
          },
          {
            label: "기여 기록",
            items: "GitHub 저장소 기준 커밋 13 · PR 7 · 이슈 17 (2024.01 – 05)",
          },
        ],
      },
    ],
    badge: "최우수상",
    stack: [
      "Java 17",
      "Spring Boot",
      "Spring Data JPA",
      "MySQL",
      "Spring REST Docs",
      "GitHub Actions",
      "AWS EC2·RDS·S3",
    ],
    videos: [
      {
        label: "백엔드 발표 영상 (BDD 1기)",
        href: "https://www.youtube.com/watch?v=ayYHHOcu3Nk",
      },
    ],
    repos: [
      {
        label: "BDD-CLUB/01-doo-re-back",
        href: "https://github.com/BDD-CLUB/01-doo-re-back",
      },
    ],
    images: [
      {
        src: "/projects/doore/storymap-wip.jpg",
        width: 1400,
        height: 1050,
        alt: "사용자 스토리 맵을 작성하는 모습",
        caption: "사용자 스토리 맵 작성",
      },
      {
        src: "/projects/doore/storymap.jpg",
        width: 1400,
        height: 1050,
        alt: "포스트잇으로 완성한 사용자 스토리 맵",
        caption: "완성한 사용자 스토리 맵",
      },
    ],
  },
  {
    id: "kerdy",
    // 원래 발표 자료(Kerdy.pdf)의 장 구성을 따른다
    sections: [
      {
        label: "소개",
        title: "서비스 핵심 기능",
        rows: [
          { label: "필터링", items: "원하는 조건에 맞는 행사만 골라 조회" },
          {
            label: "관심 태그 알림",
            items: "관심 태그가 달린 행사가 새로 올라오면 푸시 알림",
          },
          {
            label: "프로필",
            items: "참여한 교육 활동·동아리 등 내 정보를 기입",
          },
          {
            label: "행사 게시판",
            items: "함께 갈 사람을 구하고, 행사 정보를 나누고, 후기를 남김",
          },
          { label: "쪽지", items: "다른 사용자와 쪽지를 주고받음" },
          {
            label: "관리자 페이지",
            items: "행사 정보·태그·사용자 신고 데이터를 관리",
          },
        ],
      },
      {
        label: "화면 1",
        title: "행사 찾기와 알림",
        shots: [
          {
            src: "/projects/kerdy/filter.jpg",
            width: 720,
            height: 1038,
            alt: "Kerdy 행사 필터 화면",
            caption: "필터링",
          },
          {
            src: "/projects/kerdy/events.jpg",
            width: 720,
            height: 1348,
            alt: "Kerdy 컨퍼런스 목록 화면",
            caption: "필터를 적용한 행사 목록",
          },
          {
            src: "/projects/kerdy/tag-alarm.jpg",
            width: 592,
            height: 590,
            alt: "Kerdy 알림 설정과 알림 보관함 화면",
            caption: "관심 태그 & 알림",
          },
          {
            src: "/projects/kerdy/profile.jpg",
            width: 270,
            height: 590,
            alt: "Kerdy 프로필 화면",
            caption: "프로필",
          },
        ],
      },
      {
        label: "화면 2",
        title: "함께 갈 사람 찾기와 관리",
        shots: [
          {
            src: "/projects/kerdy/board.jpg",
            width: 600,
            height: 590,
            alt: "Kerdy 행사 게시판 목록과 글 화면",
            caption: "행사 게시판",
          },
          {
            src: "/projects/kerdy/chat.jpg",
            width: 228,
            height: 588,
            alt: "Kerdy 쪽지 화면",
            caption: "사용자 간 쪽지",
          },
          {
            src: "/projects/kerdy/admin.jpg",
            width: 980,
            height: 556,
            alt: "Kerdy 관리자 페이지의 행사 등록 화면",
            caption: "관리자 페이지",
          },
        ],
      },
      {
        label: "ERD",
        title: "데이터 설계(ERD)",
        layout: "top",
        shots: [
          {
            src: "/projects/kerdy/erd.jpg",
            width: 1750,
            height: 930,
            alt: "Kerdy ERD",
          },
        ],
        rows: [
          {
            label: "회원",
            items: "member · member_activity · member_tag · fcm_token",
          },
          {
            label: "행사",
            items: "event · event_tag · event_member · comment",
          },
          {
            label: "알림·신고",
            items:
              "request_notification · update_notification · report · block",
          },
        ],
      },
      {
        label: "기술 선택",
        title: "주요 기술과 선택 이유",
        rows: [
          {
            label: "Java 11 · Spring Boot 2.7",
            items:
              "개발 기간이 2개월이라 Java 17·Spring Boot 3 대신 팀원 모두에게 익숙한 버전을 골랐습니다. 새 버전은 학습에 시간이 들고 레퍼런스가 적어 문제 해결이 늦어질 수 있었습니다.",
          },
          {
            label: "MySQL 8",
            items: "새 DBMS 대신 팀원 대부분이 써 본 DBMS를 골랐습니다.",
          },
          {
            label: "JPA",
            items: "간단한 메서드로 CRUD 쿼리를 만들어 생산성을 높였습니다.",
          },
          {
            label: "Spring REST Docs",
            items:
              "테스트를 기반으로 문서가 만들어져, Swagger보다 신뢰성이 높다고 보고 골랐습니다.",
          },
          {
            label: "IntelliJ http 파일",
            items:
              "IDE에서 바로 쓰고 팀원끼리 API 명세를 공유하기 쉬웠습니다. Postman은 공유에 유료 계정이 필요했습니다.",
          },
        ],
      },
      {
        label: "조회 성능",
        title: "동적 쿼리로 행사 조회 시간 단축",
        metrics: [
          {
            label: "행사 목록 조회 API 처리 시간",
            before: "423ms",
            after: "103ms",
            note: "행사 데이터 1,000여 개 기준",
          },
          {
            label: "필터링 테스트 커버리지",
            after: "95%",
            note: "필터 옵션 4가지의 모든 경우에 테스트 작성",
          },
        ],
        compare: {
          before: {
            title: "기존",
            items: ["모든 행사를 불러온 뒤 Java 코드로 필터링"],
          },
          after: {
            title: "개선",
            items: [
              "JPA Specification으로 필터 조건에 따른 동적 쿼리를 만들어, 쿼리 하나로 필요한 데이터만 조회",
            ],
          },
        },
        rows: [
          {
            label: "검색",
            items:
              "MySQL 전문 검색(Full Text Search)과 LIKE 구문을 직접 비교해, 서비스에 맞는 LIKE 검색을 도입",
          },
        ],
      },
      {
        label: "인프라",
        title: "서버 환경과 CI/CD 구축",
        layout: "top",
        shots: [
          {
            src: "/projects/kerdy/infra.png",
            width: 964,
            height: 760,
            alt: "Kerdy 서버 구성도 — 운영·개발 서버, MySQL, S3, CloudFront",
            caption: "서버 구성",
          },
          {
            src: "/projects/kerdy/cicd.png",
            width: 1294,
            height: 674,
            alt: "Kerdy CI/CD 흐름 — GitHub Actions, Docker Hub, self-hosted runner, Slack",
            caption: "CI/CD 워크플로",
          },
        ],
        rows: [
          {
            label: "서버",
            items:
              "초기 DB 서버와 개발 서버 구축. 운영·개발 서버는 EC2에 Nginx·Docker로 구성",
          },
          {
            label: "CI/CD",
            items:
              "PR을 만들면 빌드·테스트, 머지하면 Docker 이미지를 Docker Hub에 올리고 self-hosted runner가 EC2에서 받아 실행",
          },
          {
            label: "배포 알림",
            items: "빌드·배포에 약 7분이 걸려, 결과를 Slack으로 받게 함",
          },
        ],
      },
      {
        label: "이미지",
        title: "S3·CloudFront로 이미지 관리",
        layout: "top",
        shots: [
          {
            src: "/projects/kerdy/image-flow.png",
            width: 2030,
            height: 756,
            alt: "이미지 파일 저장과 조회 흐름 — Android, EC2(Spring), S3, CloudFront, MySQL",
          },
        ],
        rows: [
          {
            label: "저장",
            items:
              "서버가 이미지를 private S3에 저장하고, DB에는 파일명만 저장",
          },
          {
            label: "조회",
            items: "DB에서 파일명을 받아 CloudFront URL로 이미지에 접근",
          },
          {
            label: "정합성",
            items:
              "병렬 업로드 중 일부가 실패하면 롤백하고, DB에 없는 S3 이미지는 AWS Lambda로 주기적으로 삭제",
          },
        ],
      },
      {
        label: "협업",
        title: "문서화와 협업 환경",
        rows: [
          {
            label: "문서화",
            items:
              "학습한 개념과 도구 사용법을 GitHub Wiki·Notion에 정리해 공유하고, 어려운 백엔드 주제는 스터디로 함께 학습",
          },
          {
            label: "회의",
            items: [
              "매일 2시간 일찍 출근해 전날 회의록과 핵심 논의 사항을 정리",
              "매일 아침 30분 데일리 스크럼으로 일정 추정, GitHub 칸반보드·마일스톤 활용",
            ],
          },
          {
            label: "리뷰 알림",
            items:
              "Slack으로 일일이 PR 리뷰를 요청하던 방식을 Slack GitHub 앱의 PR·코멘트 멘션 알림으로 바꿈",
          },
          {
            label: "관리자 페이지",
            items:
              "React로 관리자용 웹 페이지를 만들어 팀원이 행사 정보를 쉽게 관리, 관리 실수가 눈에 띄게 줄어듦",
          },
        ],
      },
      {
        label: "홍보",
        title: "출시 2개월 만에 실사용자 250여 명",
        lead: "컨퍼런스에 관심 있는 개발자를 겨냥해 SNS 홍보 계정을 운영하고 Velog에 글을 썼습니다.",
        metrics: [
          { label: "출시 2개월 실사용자", after: "250여 명" },
          { label: "최대 DAU", after: "133명" },
          { label: "총 설치 수", after: "286", note: "2023.10.17 기준" },
          { label: "Velog 트렌딩", after: "2위" },
        ],
        shots: [
          {
            src: "/projects/kerdy/insta.jpg",
            width: 444,
            height: 560,
            alt: "Kerdy 인스타그램 홍보 계정",
            caption: "인스타그램 홍보 계정",
          },
          {
            src: "/projects/kerdy/velog.jpg",
            width: 1032,
            height: 560,
            alt: "Velog 트렌딩 2위에 오른 Kerdy 소개 글",
            caption: "Velog 트렌딩 2위",
          },
          {
            src: "/projects/kerdy/stats.jpg",
            width: 402,
            height: 608,
            alt: "Kerdy 총 설치 수와 일간 사용자 그래프",
            caption: "설치 수·사용자 추이",
          },
        ],
      },
    ],
    name: "Kerdy",
    where: "우아한테크코스 5기 · 2023.06 – 11",
    role: "백엔드·관리자 페이지 개발, 기획부터 배포·출시 후 홍보까지 참여 (Android 3 · 백엔드 4)",
    desc: "IT 컨퍼런스·대회 정보를 모아 보고, 함께 참여할 동료 개발자를 구하는 모바일 네트워킹 앱",
    points: [
      "행사 목록 조회·필터링·검색 API 구현, JPA Specification 동적 쿼리로 조회 시간 423ms → 103ms",
      "필터 옵션 4가지의 모든 경우에 테스트 작성, 커버리지 95%",
      "초기 DB·개발 서버 구축, GitHub Actions·Docker로 CI/CD 구성",
      "S3·CloudFront 이미지 관리, 병렬 업로드 롤백과 Lambda 정리 작업으로 DB와 저장소 정합성 유지",
      "React 관리자 페이지 제작, 출시 후 SNS·Velog 홍보로 2개월 만에 실사용자 250여 명",
    ],
    badge: "출시 2개월 실사용자 250여 명 · 최대 DAU 133명",
    stack: [
      "Java 11",
      "Spring Boot",
      "JPA",
      "MySQL",
      "Spring REST Docs",
      "AWS EC2·S3·CloudFront",
      "AWS Lambda",
      "GitHub Actions",
      "Docker",
      "React",
    ],
    repos: [
      {
        label: "팀 저장소 · woowacourse-teams/2023-emmsale",
        href: "https://github.com/woowacourse-teams/2023-emmsale",
      },
    ],
    images: [
      {
        src: "/projects/kerdy/main.png",
        width: 968,
        height: 860,
        alt: "Kerdy 대표 이미지 — 프로필·행사 목록·행사 상세 화면",
        caption: "개발자 행사 정보부터 동행 요청까지",
      },
    ],
    posts: [
      {
        label: "행사 검색 기능 구현하기",
        href: post("kerdy-행사-검색-기능-구현하기"),
      },
      {
        label: "Image 처리 작업 성능 개선기",
        href: post("kerdy-image-처리-작업-성능-개선기"),
      },
      {
        label: "AWS Lambda로 S3에만 남은 파일 제거하기",
        href: post("aws-aws-lambda로-주기적으로-s3에만-저장된-파일-제거하기"),
      },
    ],
  },
  {
    id: "coding-hell",
    sections: [
      {
        label: "문제 도출과 기획",
        title: "블록 코딩 기반 프로그래밍 언어 학습 게임",
        problem:
          "대부분의 블록 코딩 기반 코딩 학습 게임은 실제 소스코드와 형태가 다르기 때문에, 프로그래밍 언어 문법을 학습하는 데 한계가 있습니다.",
        shots: [
          {
            src: "/projects/coding-hell/sketch.png",
            width: 445,
            height: 292,
            alt: "코드 창과 캐릭터를 그린 초기 기획 스케치",
            caption: "초기 기획 스케치",
          },
          {
            src: "/projects/coding-hell/minimap.png",
            width: 1052,
            height: 694,
            alt: "스테이지를 고르는 미니맵 화면",
            caption: "스테이지 선택 화면(미니맵)",
          },
        ],
        rows: [
          {
            label: "솔루션 제안",
            items:
              "조작하기 간단한 블록코딩 기법을 활용해 프로그래밍 언어 문법을 학습할 수 있는 게임을 만들자.",
          },
          {
            label: "스토리",
            items:
              "'코딩 지옥'에서 깨어난 주인공이 스테이지를 진행하며 수집한 코드 조각을 활용해 코드를 완성하고 코딩지옥에서 벌어지는 문제를 해결합니다.",
          },
          {
            label: "기획",
            items:
              "주인공의 휴대폰에 나타난 C언어 소스코드의 빈칸에 알맞은 코드 조각을 채우면, 실제 소스 코드의 실행 결과가 게임 속 상황에 반영됩니다.",
          },
          {
            label: "구현",
            items:
              "JavaScript 기반 웹 게임 프레임워크 Phaser3을 활용해 게임 로직을 구현하였습니다.",
          },
        ],
      },
      {
        label: "소개1",
        title: "다양한 학습 방식",
        layout: "top",
        shots: [
          {
            src: "/projects/coding-hell/stage3-ask.png",
            width: 648,
            height: 353,
            alt: "빵집 NPC가 빵을 25개를 주문하는 장면",
            caption: "① 빵집 NPC가 빵을 25개를 주문하는 장면",
          },
          {
            src: "/projects/coding-hell/stage3-code.png",
            width: 313,
            height: 483,
            alt: "for 문의 빈칸을 채우는 코드 창",
            caption: "② 코드 조각을 드래그해 for 문을 완성하기",
          },
          {
            src: "/projects/coding-hell/stage3-done.png",
            width: 648,
            height: 352,
            alt: "빵이 가득 찬 빵집과 성공 대사",
            caption: "③ 코드 실행 결과가 화면에 반영",
          },
        ],
        rows: [
          {
            label: "예시 시나리오",
            items:
              "빵집 NPC의 부탁을 받아 반복문 문법을 학습하는 스테이지입니다. 미션을 완수하면 다음 커리큘럼의 스테이지로 이동합니다.",
          },
          {
            label: "코드 조각 조합하기",
            items:
              "코드 조각을 조합해 C 코드를 완성하면 서버의 웹 컴파일러(Ubuntu gcc)의 실행 결과에 따라 스테이지 이벤트가 달라집니다.",
          },
        ],
      },
      {
        label: "소개2",
        title: "다양한 학습 방식",
        layout: "top",
        shots: [
          {
            src: "/projects/coding-hell/stage1-quiz.png",
            width: 648,
            height: 353,
            alt: "값과 자료형을 연결하는 스테이지 1 퀴즈",
            caption: "스테이지 1 — 자료형 퀴즈",
          },
          {
            src: "/projects/coding-hell/stage2-quest.png",
            width: 498,
            height: 272,
            alt: "온도에 따라 날씨를 알려 주는 조건문 퀘스트",
            caption: "날씨 퀘스트 — 조건문",
          },
          {
            src: "/projects/coding-hell/stage5.png",
            width: 581,
            height: 316,
            alt: "도서관 배경의 스테이지 5 화면",
            caption: "스테이지 5 — 도서관",
          },
        ],
        rows: [
          {
            label: "퀴즈",
            items:
              "스테이지 사이에 간단한 퀴즈를 넣어 개념을 쉽게 이해하도록 했습니다.",
          },
          {
            label: "퀘스트",
            items:
              "NPC의 부탁을 코드로 풀며 자료형·조건문·반복문 같은 개념을 차례로 익힙니다.",
          },
        ],
      },
      {
        label: "맡은 일",
        title: "프로젝트에서의 역할",
        shots: [
          {
            src: "/projects/coding-hell/compile-log.png",
            width: 648,
            height: 150,
            alt: "웹에서 보낸 C 코드를 서버가 컴파일·실행한 로그",
            caption: "웹 컴파일 서버 로그",
          },
          {
            src: "/projects/coding-hell/login.png",
            width: 648,
            height: 408,
            alt: "로그인 페이지",
            caption: "로그인·회원가입",
          },
        ],
        rows: [
          {
            label: "팀장",
            items:
              "브레인스토밍을 이끌어 콘셉트·플롯을 잡고, 첫 한 달은 백엔드·프론트엔드로 나눠 기반을 만들었습니다. 이후에는 팀원 모두가 게임 개발과 리소스 제작을 함께했습니다.",
          },
          {
            label: "백엔드",
            items: [
              "팀원 1명과 함께 C 코드를 컴파일·실행하는 웹 컴파일러 구현, Linux 환경 점검",
              "MySQL 회원가입·로그인, 입력 문자 제한",
            ],
          },
          {
            label: "게임",
            items: "스테이지 선택 화면(미니맵), 튜토리얼, 스테이지 5 등",
          },
        ],
      },
      {
        label: "피드백",
        title: "테스트 플레이 피드백으로 다듬기",
        shots: [
          {
            src: "/projects/coding-hell/controls.png",
            width: 572,
            height: 289,
            alt: "튜토리얼의 조작키 설명 화면",
            caption: "조작키 설명 — 튜토리얼",
          },
        ],
        rows: [
          {
            label: "튜토리얼 보완",
            items:
              "프로그래밍을 처음 접한 테스터에게 '게임 진행에 필요한 설명이 부족하다'는 지적을 받아, 튜토리얼과 도움말 문구를 보완했습니다.",
          },
          {
            label: "버그 수정",
            items: "테스트 플레이에서 제보받은 버그를 고쳤습니다.",
          },
          {
            label: "평가",
            items:
              '"난이도는 어려웠지만 소재가 흥미로웠고 게임이 재미있었어요"',
          },
          {
            label: "수상",
            items:
              "2021.10 언택트창의미래설계디딤돌사업 우수상 — 부산대학교 혁신사업단",
          },
        ],
      },
    ],
    award:
      "2021.10 언택트창의미래설계디딤돌사업 우수상 · 부산대학교 혁신사업단",
    name: "코딩지옥",
    where: "언택트 창의미래설계 디딤돌 사업 · 2021.07 – 08",
    role: "팀장 · 4인 팀 (게임 개발과 리소스 제작은 모두 함께)",
    desc: "C 코드의 빈칸을 직접 채워 NPC의 문제를 해결하며 C언어를 익히는 픽셀아트 웹 게임",
    // 결과보고서·발표 자료 기준. 첫 한 달 이후 게임 개발·리소스 제작은 팀 전체가 함께했다.
    badge: "우수상",
    stack: ["JavaScript", "Phaser 3", "Express", "MySQL", "gcc"],
    repos: [
      {
        label: "amaran-th/coding-hell-game",
        href: "https://github.com/amaran-th/coding-hell-game",
      },
    ],
    // 결과 발표 PPT의 게임 화면 중 본인이 맡은 부분 위주. 팀원 이름·사진이 든 장은 쓰지 않는다.
    images: [
      {
        src: "/projects/coding-hell/title.png",
        width: 753,
        height: 470,
        alt: "코딩지옥 게임 타이틀 화면",
        caption: "게임 타이틀 화면",
      },
    ],
  },
];

/** 지식 공유·커뮤니티 활동 — 최근 순 */
export type CommunityItem = {
  name: string;
  period: string;
  /** 대표 아이콘(정사각형에 가깝게) */
  icon?: { src: string; alt: string };
  /** 처음 보는 사람을 위한 한 줄 소개 */
  about?: string;
  points: string[];
  /** 접었다 펴는 YouTube 영상 */
  video?: { id: string; title: string };
  links?: PostLink[];
  /** 연재 글 묶음 — [이름|1|2|3|4] 버튼 그룹으로 보인다 */
  series?: { label: string; links: PostLink[] };
};

export const COMMUNITY: CommunityItem[] = [
  {
    name: "장작 — 목표 달성 모임 운영",
    period: "2025.03 – 12(10개월)",
    icon: { src: "/career/jangjak.png", alt: "장작 로고" },
    points: [
      "업무 외 개인 목표(기술 습득·프로젝트)를 위해 주 1회 3시간 각자 할 일에 집중하는 모임을 만들어 분기 단위로 3회(10개월) 운영",
      "매월 목표 달성 현황을 공유하며 서로 동기를 주고받는 환경 조성",
    ],
    links: [
      {
        label: "블로그: 동기부여 소모임 ‘장작’ 운영 회고",
        href: "https://amaran-th.vercel.app/%EC%86%8C%EB%AA%A8%EC%9E%84%20%E2%80%98%EC%9E%A5%EC%9E%91%E2%80%99%20%EC%9A%B4%EC%98%81%20%ED%9A%8C%EA%B3%A0",
      },
    ],
  },
  {
    name: "BDD 개발 동아리 창설·운영",
    period: "2023.09 – 2025.02(1년 6개월)",
    icon: { src: "/career/bdd.png", alt: "BDD 로고" },
    points: [
      "교내 개발자·디자이너 40여 명이 모인 개발 동아리를 만들어 운영",
      "팀 블로그·세미나로 학습 공유 문화를, 현업 선배 커피챗으로 교내 개발자 네트워크를 활성화",
      "주 1회 글쓰기 스터디, 초심자용 스프링 스터디 운영",
    ],
    video: {
      id: "ayYHHOcu3Nk",
      title: "[BDD 1기 세미나] DooRe 백엔드 발표 영상",
    },
    links: [
      {
        label: "블로그: 개발 소모임 커뮤니티 BDD를 만들게 된 과정",
        href: "https://amaran-th.vercel.app/bdd-%EA%B0%9C%EB%B0%9C-%EC%86%8C%EB%AA%A8%EC%9E%84-%EC%BB%A4%EB%AE%A4%EB%8B%88%ED%8B%B0-bdd%EB%A5%BC-%EB%A7%8C%EB%93%A4%EA%B2%8C-%EB%90%9C-%EA%B3%BC%EC%A0%95",
      },
      { label: "BDD YouTube 채널", href: "https://www.youtube.com/@BDD_CLUB" },
    ],
  },
  {
    name: "초록 스터디 1기 운영",
    period: "2023.11 – 12(2개월)",
    icon: { src: "/career/cholog.png", alt: "초록 캐릭터 로고" },
    points: [
      "부산대학교 운영진으로서 실습과 미션 기반 스프링 기초 스터디를 운영. 상호 코드 리뷰 문화 도입",
      "주차마다 미니 강의·실습·학습 테스트·미션 제출·코드 리뷰·피드백 작성으로 진행",
    ],
    links: [{ label: "초록 공식 사이트", href: "https://cho-log.github.io/" }],
    series: {
      label: "운영 일지",
      links: [
        {
          label: "1",
          href: "https://amaran-th.vercel.app/bdd-%EC%8A%A4%ED%94%84%EB%A7%81-%EC%8A%A4%ED%84%B0%EB%94%94-%EC%9A%B4%EC%98%81-%EC%9D%BC%EC%A7%80-1",
        },
        {
          label: "2",
          href: "https://amaran-th.vercel.app/bdd-%EC%8A%A4%ED%94%84%EB%A7%81-%EC%8A%A4%ED%84%B0%EB%94%94-%EC%9A%B4%EC%98%81-%EC%9D%BC%EC%A7%80-2",
        },
        {
          label: "3",
          href: "https://amaran-th.vercel.app/bdd-%EC%8A%A4%ED%94%84%EB%A7%81-%EC%8A%A4%ED%84%B0%EB%94%94-%EC%9A%B4%EC%98%81-%EC%9D%BC%EC%A7%80-3",
        },
        {
          label: "4",
          href: "https://amaran-th.vercel.app/bdd-%EC%8A%A4%ED%94%84%EB%A7%81-%EC%8A%A4%ED%84%B0%EB%94%94-%EC%9A%B4%EC%98%81-%EC%9D%BC%EC%A7%80-4",
        },
      ],
    },
  },
];

/** 보유 기술 중 주력 — Career에서 강조해 보인다 */
export const CORE_SKILLS = new Set([
  "React",
  "TypeScript",
  "Next.js",
  "JavaScript",
  "Figma",
  "Notion",
  "Claude Code",
  "GitHub",
]);

export const SKILLS = [
  {
    group: "Frontend",
    items: [
      "React",
      "TypeScript",
      "Next.js",
      "JavaScript",
      "TanStack Query",
      "Recoil",
      "Jotai",
      "React Flow",
      "SVG",
      "Three.js",
      "Google Maps",
    ],
  },
  {
    group: "Backend",
    items: ["Java", "Spring", "JPA", "MySQL", "Redis", "SQL", "PHP"],
  },
  {
    group: "Infra",
    items: [
      "AWS EC2",
      "AWS Lambda",
      "AWS RDS",
      "AWS S3",
      "Docker",
      "GitHub Actions",
    ],
  },
  {
    group: "AI · Tools",
    items: [
      "Claude Code",
      "CopilotKit",
      "Figma",
      "FigJam",
      "Notion",
      "GitHub",
      "Redmine",
    ],
  },
];
