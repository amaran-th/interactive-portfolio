// 밤티 면접 시뮬레이션의 설정 데이터와 질문 순서 계산 — DOM·React 없이 테스트한다.

import type { Lang } from "./lang";

export type Gender = "female" | "male";
export type AgeGroup = "30s" | "40s" | "50s";
export type Expression = "neutral" | "kind";
/** bamti는 사진 없이 그린 기본 회의실 그림 */
export type RoomId = "bamti" | "meeting" | "executive" | "cafe" | "startup";
export type QuestionOrder = "sequential" | "random";

export type Question = {
  id: string;
  text: string;
  /** 본 질문 바로 뒤에 이어서 묻는 꼬리 질문 */
  followUps: string[];
};

export type Category = {
  id: string;
  name: string;
  questions: Question[];
};

export type Settings = {
  room: RoomId;
  /** true면 프리셋 대신 업로드한 배경을 쓴다 */
  customRoom: boolean;
  interviewer: {
    name: string;
    /** 명찰 윗줄에 붙는 직함 */
    title: string;
    gender: Gender;
    age: AgeGroup;
    expression: Expression;
    /** true면 프리셋 대신 업로드한 사진을 쓴다 */
    customPhoto: boolean;
  };
  voice: {
    enabled: boolean;
    /** browser = 브라우저 음성 합성, ai = 기기 안에서 돌리는 Supertonic 3 */
    engine: "browser" | "ai";
    /** speechSynthesis 목소리 이름. 빈 문자열이면 자연스러운 한국어 목소리를 골라 쓴다 */
    voiceName: string;
    /** AI 목소리(M1~M5, F1~F5). 빈 문자열이면 면접관 성별에 맞춘다 */
    aiVoice: string;
    rate: number;
    pitch: number;
  };
  categories: Category[];
  order: QuestionOrder;
  /** 랜덤일 때 카테고리 순서는 지키고 카테고리 안에서만 섞는다 */
  keepCategoryOrder: boolean;
  /** 본 질문 개수 제한. 0이면 전부 */
  limit: number;
  showQuestionText: boolean;
  showTimer: boolean;
  /** 대사창 오른쪽 아래에 "2 / 5"처럼 몇 번째 질문인지 보여 준다 */
  showQuestionCount: boolean;
  /** 카메라·마이크를 쓸지 — 꺼져 있으면 녹화·내 모습 보기도 꺼진 것으로 본다 */
  useCamera: boolean;
  showSelfView: boolean;
  record: boolean;
  cameraId: string;
  micId: string;
};

/** 고르는 항목 — label은 한국어, ja는 일본어판 이름 */
type Option<T> = { id: T; label: string; ja: string };

export const GENDERS: Option<Gender>[] = [
  { id: "female", label: "여성", ja: "女性" },
  { id: "male", label: "남성", ja: "男性" },
];

export const AGES: Option<AgeGroup>[] = [
  { id: "30s", label: "30대", ja: "30代" },
  { id: "40s", label: "40대", ja: "40代" },
  { id: "50s", label: "50대", ja: "50代" },
];

export const EXPRESSIONS: Option<Expression>[] = [
  { id: "neutral", label: "무표정", ja: "無表情" },
  { id: "kind", label: "인자한 표정", ja: "やさしい表情" },
];

export const ROOMS: Option<RoomId>[] = [
  { id: "bamti", label: "밤티", ja: "バムティ" },
  { id: "meeting", label: "회의실", ja: "会議室" },
  { id: "executive", label: "임원실", ja: "役員室" },
  { id: "cafe", label: "카페", ja: "カフェ" },
  { id: "startup", label: "스타트업 사무실", ja: "スタートアップのオフィス" },
];

/** 항목 이름을 언어에 맞춰 */
export function optionLabel(o: { label: string; ja: string }, lang: Lang): string {
  return lang === "ja" ? o.ja : o.label;
}

let seq = 0;
/** 화면 안에서만 쓰는 짧은 id */
export function newId(prefix: string): string {
  seq += 1;
  return `${prefix}-${Date.now().toString(36)}-${seq.toString(36)}`;
}

export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: "c-intro",
    name: "자기소개",
    questions: [
      {
        id: "q-intro",
        text: "1분 동안 자기소개 부탁드립니다.",
        followUps: ["방금 말씀하신 강점을 보여 준 경험이 있나요?"],
      },
      { id: "q-motive", text: "우리 회사에 지원한 이유는 무엇인가요?", followUps: [] },
    ],
  },
  {
    id: "c-exp",
    name: "경험",
    questions: [
      {
        id: "q-hard",
        text: "가장 힘들었던 프로젝트와 그 일을 어떻게 해결했는지 말씀해 주세요.",
        followUps: ["다시 한다면 무엇을 다르게 하시겠어요?"],
      },
      { id: "q-conflict", text: "팀원과 의견이 부딪혔던 경험이 있나요?", followUps: [] },
    ],
  },
  {
    id: "c-end",
    name: "마무리",
    questions: [{ id: "q-last", text: "마지막으로 하고 싶은 말이 있나요?", followUps: [] }],
  },
];

export const DEFAULT_CATEGORIES_JA: Category[] = [
  {
    id: "c-intro",
    name: "自己紹介",
    questions: [
      {
        id: "q-intro",
        text: "1分程度で自己紹介をお願いします。",
        followUps: ["今お話しされた強みが発揮された経験はありますか？"],
      },
      { id: "q-motive", text: "当社を志望した理由を教えてください。", followUps: [] },
    ],
  },
  {
    id: "c-exp",
    name: "経験",
    questions: [
      {
        id: "q-hard",
        text: "これまでで一番大変だったプロジェクトと、それをどう解決したかを教えてください。",
        followUps: ["もう一度やるとしたら、何を変えますか？"],
      },
      { id: "q-conflict", text: "チームメンバーと意見がぶつかった経験はありますか？", followUps: [] },
    ],
  },
  {
    id: "c-end",
    name: "締めくくり",
    questions: [{ id: "q-last", text: "最後に、何か伝えておきたいことはありますか？", followUps: [] }],
  },
];

export const DEFAULT_SETTINGS: Settings = {
  room: "bamti",
  customRoom: false,
  interviewer: {
    name: "김밤티",
    title: "인사팀장",
    gender: "male",
    age: "40s",
    expression: "neutral",
    customPhoto: false,
  },
  voice: { enabled: true, engine: "browser", voiceName: "", aiVoice: "", rate: 1, pitch: 1 },
  categories: DEFAULT_CATEGORIES,
  order: "sequential",
  keepCategoryOrder: true,
  limit: 0,
  showQuestionText: true,
  showTimer: true,
  showQuestionCount: true,
  useCamera: false,
  showSelfView: true,
  record: true,
  cameraId: "",
  micId: "",
};

/** 언어별 기본 설정 — 일본어판은 질문·면접관 이름·직함만 다르다 */
export function defaultSettings(lang: Lang = "ko"): Settings {
  if (lang === "ko") return DEFAULT_SETTINGS;
  return {
    ...DEFAULT_SETTINGS,
    interviewer: { ...DEFAULT_SETTINGS.interviewer, name: "栗田バムティ", title: "人事部長" },
    categories: DEFAULT_CATEGORIES_JA,
  };
}

// ── 저장값 복원 ─────────────────────────────────────────────

type Rec = Record<string, unknown>;
const isRec = (v: unknown): v is Rec => typeof v === "object" && v !== null && !Array.isArray(v);
const str = (v: unknown, d: string, max = 200) => (typeof v === "string" ? v.slice(0, max) : d);
const bool = (v: unknown, d: boolean) => (typeof v === "boolean" ? v : d);
const num = (v: unknown, d: number, min: number, max: number) =>
  typeof v === "number" && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : d;
const oneOf = <T extends string>(v: unknown, list: { id: T }[], d: T): T =>
  list.some((x) => x.id === v) ? (v as T) : d;

function parseCategories(v: unknown, fallback: Category[]): Category[] {
  if (!Array.isArray(v)) return fallback;
  return v.filter(isRec).map((c) => ({
    id: str(c.id, newId("c"), 80),
    name: str(c.name, "", 40),
    questions: (Array.isArray(c.questions) ? c.questions : []).filter(isRec).map((q) => ({
      id: str(q.id, newId("q"), 80),
      text: str(q.text, "", 500),
      followUps: (Array.isArray(q.followUps) ? q.followUps : [])
        .filter((f): f is string => typeof f === "string")
        .map((f) => f.slice(0, 500)),
    })),
  }));
}

/** localStorage에서 읽은 값을 검사해 설정으로 되돌린다. 모르는 값은 기본값으로 채운다 */
export function parseSettings(raw: unknown, lang: Lang = "ko"): Settings {
  const d = defaultSettings(lang);
  if (!isRec(raw)) return d;
  const iv = isRec(raw.interviewer) ? raw.interviewer : {};
  const vo = isRec(raw.voice) ? raw.voice : {};
  return {
    room: oneOf(raw.room, ROOMS, d.room),
    customRoom: bool(raw.customRoom, d.customRoom),
    interviewer: {
      name: str(iv.name, d.interviewer.name, 12),
      title: str(iv.title, d.interviewer.title, 12),
      gender: oneOf(iv.gender, GENDERS, d.interviewer.gender),
      age: oneOf(iv.age, AGES, d.interviewer.age),
      expression: oneOf(iv.expression, EXPRESSIONS, d.interviewer.expression),
      customPhoto: bool(iv.customPhoto, d.interviewer.customPhoto),
    },
    voice: {
      enabled: bool(vo.enabled, d.voice.enabled),
      engine: vo.engine === "ai" ? "ai" : "browser",
      voiceName: str(vo.voiceName, d.voice.voiceName),
      aiVoice: typeof vo.aiVoice === "string" && /^[MF][1-5]$/.test(vo.aiVoice) ? vo.aiVoice : "",
      rate: num(vo.rate, d.voice.rate, 0.5, 2),
      pitch: num(vo.pitch, d.voice.pitch, 0, 2),
    },
    categories: parseCategories(raw.categories, d.categories),
    order: raw.order === "random" ? "random" : "sequential",
    keepCategoryOrder: bool(raw.keepCategoryOrder, d.keepCategoryOrder),
    limit: Math.round(num(raw.limit, d.limit, 0, 999)),
    showQuestionText: bool(raw.showQuestionText, d.showQuestionText),
    showTimer: bool(raw.showTimer, d.showTimer),
    showQuestionCount: bool(raw.showQuestionCount, d.showQuestionCount),
    useCamera: bool(raw.useCamera, d.useCamera),
    showSelfView: bool(raw.showSelfView, d.showSelfView),
    record: bool(raw.record, d.record),
    cameraId: str(raw.cameraId, ""),
    micId: str(raw.micId, ""),
  };
}

// ── 질문 순서 ──────────────────────────────────────────────

export type Step = {
  text: string;
  category: string;
  /** 본 질문 번호(1부터). 꼬리 질문은 본 질문 번호를 그대로 쓴다 */
  number: number;
  followUp: boolean;
};

function shuffle<T>(list: T[], rand: () => number): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** 빈 질문을 빼고 이번 면접에서 물을 순서를 만든다. 꼬리 질문은 항상 본 질문 바로 뒤에 온다 */
export function buildSteps(s: Settings, rand: () => number = Math.random): Step[] {
  const pool = s.categories
    .map((c) => ({
      name: c.name.trim(),
      questions: c.questions
        .filter((q) => q.text.trim())
        .map((q) => ({ ...q, category: c.name.trim() })),
    }))
    .filter((c) => c.questions.length > 0);

  let picked: (Question & { category: string })[];
  if (s.order === "sequential") picked = pool.flatMap((c) => c.questions);
  else if (s.keepCategoryOrder) picked = pool.flatMap((c) => shuffle(c.questions, rand));
  else picked = shuffle(pool.flatMap((c) => c.questions), rand);

  if (s.limit > 0) picked = picked.slice(0, s.limit);

  return picked.flatMap((q, i) => [
    { text: q.text.trim(), category: q.category, number: i + 1, followUp: false },
    ...q.followUps
      .map((f) => f.trim())
      .filter(Boolean)
      .map((f) => ({ text: f, category: q.category, number: i + 1, followUp: true })),
  ]);
}

export function countQuestions(s: Settings): number {
  return s.categories.reduce((n, c) => n + c.questions.filter((q) => q.text.trim()).length, 0);
}

/** AI 목소리 이름. 정하지 않았으면 면접관 성별에 맞춘다 */
export function resolveAiVoice(voice: Settings["voice"], gender: Gender): string {
  return voice.aiVoice || (gender === "female" ? "F1" : "M1");
}

/** 브라우저 목소리 가운데 자연스러운 것부터 — 엣지의 Natural, 구글, 애플의 고품질 목소리 */
export function rankVoiceName(name: string): number {
  if (/natural|neural/i.test(name)) return 0;
  if (/premium|enhanced|향상|고품질|拡張|高品質/i.test(name)) return 1;
  if (/online/i.test(name)) return 2;
  if (/google/i.test(name)) return 3;
  return 4;
}

// ── 표시 ──────────────────────────────────────────────────

/** 밀리초 → "MM:SS". 한 시간을 넘으면 분이 60 이상으로 늘어난다 */
export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = String(Math.floor(total / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return `${m}:${s}`;
}

/** "밤티면접_20261207_1530.webm"(일본어판은 "バムティ面接_…") */
export function recordingFileName(date: Date, mime: string, lang: Lang = "ko"): string {
  const p = (n: number) => String(n).padStart(2, "0");
  const ext = mime.includes("mp4") ? "mp4" : "webm";
  return `${lang === "ja" ? "バムティ面接" : "밤티면접"}_${date.getFullYear()}${p(date.getMonth() + 1)}${p(date.getDate())}_${p(date.getHours())}${p(date.getMinutes())}.${ext}`;
}

/** 브라우저가 녹화할 수 있는 첫 형식. 하나도 없으면 빈 문자열(브라우저 기본값) */
export function pickMimeType(isSupported: (t: string) => boolean): string {
  const list = [
    "video/mp4;codecs=avc1,mp4a",
    "video/webm;codecs=vp9,opus",
    "video/webm;codecs=vp8,opus",
    "video/webm",
    "video/mp4",
  ];
  return list.find((t) => isSupported(t)) ?? "";
}

// ── 이미지 경로 ────────────────────────────────────────────
// 사진은 public/bamti-interview/ 아래에 둔다. 파일이 없으면 화면이 자리 표시 틀을 그린다.

const BASE = "/bamti-interview";

/** 면접관 프리셋 사진 — 성별 × 나잇대 × 표정 12장 */
export function interviewerPhoto(i: Pick<Settings["interviewer"], "gender" | "age" | "expression">): string {
  return `${BASE}/interviewer/${i.gender}-${i.age}-${i.expression}.png`;
}

/** 배경 사진 경로 — 밤티 배경은 사진 없이 그림으로 그리므로 null */
export function roomPhoto(room: RoomId): string | null {
  return room === "bamti" ? null : `${BASE}/room/${room}.jpg`;
}

/** 배경 사진 속 책상 앞 모서리 높이(사진 위에서부터 비율) — 사진에 책상이 있으면 그 책상을 쓴다 */
const ROOM_DESK: Record<RoomId, number | null> = { bamti: null, meeting: 0.83, executive: 0.92, cafe: 0.89, startup: 0.89 };

/** 지금 배경에서 쓸 사진 속 책상 모서리 높이. 그림 책상을 그려야 하면(밤티·직접 올린 사진) null */
export function photoDeskLine(s: Pick<Settings, "room" | "customRoom">, hasCustomPhoto: boolean): number | null {
  if (s.customRoom && hasCustomPhoto) return null;
  return ROOM_DESK[s.room];
}

/** 실제로 켜지는 녹화·내 모습 보기 — 카메라·마이크를 꺼 두면 둘 다 꺼진다 */
export function cameraUse(s: Pick<Settings, "useCamera" | "record" | "showSelfView">) {
  return { record: s.useCamera && s.record, selfView: s.useCamera && s.showSelfView };
}
