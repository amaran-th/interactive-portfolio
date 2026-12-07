import { test } from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_SETTINGS,
  defaultSettings,
  buildSteps,
  countQuestions,
  formatDuration,
  interviewerPhoto,
  parseSettings,
  pickMimeType,
  rankVoiceName,
  recordingFileName,
  cameraUse,
  roomPhoto,
  photoDeskLine,
  resolveAiVoice,
  type Settings,
} from "./interview.ts";

const base: Settings = {
  ...DEFAULT_SETTINGS,
  categories: [
    {
      id: "a",
      name: "A",
      questions: [
        { id: "a1", text: "a1", followUps: ["a1-f1", " ", "a1-f2"] },
        { id: "a2", text: "  ", followUps: ["버려짐"] },
        { id: "a3", text: "a3", followUps: [] },
      ],
    },
    { id: "e", name: "빈", questions: [] },
    { id: "b", name: "B", questions: [{ id: "b1", text: "b1", followUps: [] }] },
  ],
};

test("순차 진행은 빈 질문을 빼고 꼬리 질문을 본 질문 바로 뒤에 둔다", () => {
  const steps = buildSteps(base);
  assert.deepEqual(
    steps.map((s) => s.text),
    ["a1", "a1-f1", "a1-f2", "a3", "b1"],
  );
  assert.deepEqual(
    steps.map((s) => [s.number, s.followUp]),
    [[1, false], [1, true], [1, true], [2, false], [3, false]],
  );
  assert.equal(steps[4].category, "B");
});

test("랜덤 진행도 꼬리 질문은 본 질문에 붙어 다닌다", () => {
  let i = 0;
  const rand = () => [0.0, 0.0, 0.99][i++ % 3];
  const steps = buildSteps({ ...base, order: "random", keepCategoryOrder: false }, rand);
  const a1 = steps.findIndex((s) => s.text === "a1");
  assert.equal(steps[a1 + 1].text, "a1-f1");
  assert.equal(steps[a1 + 2].text, "a1-f2");
  assert.equal(steps.filter((s) => !s.followUp).length, 3);
});

test("카테고리 순서를 지키는 랜덤은 B가 항상 마지막", () => {
  for (let k = 0; k < 10; k++) {
    const steps = buildSteps({ ...base, order: "random", keepCategoryOrder: true });
    assert.equal(steps.at(-1)?.text, "b1");
  }
});

test("개수 제한은 본 질문 기준으로 자른다", () => {
  const steps = buildSteps({ ...base, limit: 1 });
  assert.deepEqual(
    steps.map((s) => s.text),
    ["a1", "a1-f1", "a1-f2"],
  );
  assert.equal(countQuestions(base), 3);
});

test("저장값 복원은 이상한 값을 기본값으로 바꾼다", () => {
  const s = parseSettings({
    room: "space",
    interviewer: { name: "아주아주아주아주긴이름입니다요", gender: "x", age: "30s" },
    voice: { rate: 9 },
    order: "random",
    limit: -3,
    categories: [{ name: "C", questions: [{ text: "q", followUps: [1, "f"] }] }],
  });
  assert.equal(s.room, "bamti");
  assert.equal(roomPhoto("bamti"), null);
  assert.equal(roomPhoto("cafe"), "/bamti-interview/room/cafe.jpg");
  assert.equal(s.interviewer.name.length, 12);
  assert.equal(s.interviewer.gender, "male");
  assert.equal(s.interviewer.age, "30s");
  assert.equal(s.voice.rate, 2);
  assert.equal(s.order, "random");
  assert.equal(s.limit, 0);
  assert.deepEqual(s.categories[0].questions[0].followUps, ["f"]);
  assert.deepEqual(parseSettings(null), DEFAULT_SETTINGS);
});

test("시간·파일 이름·녹화 형식", () => {
  assert.equal(formatDuration(0), "00:00");
  assert.equal(formatDuration(65_400), "01:05");
  assert.equal(formatDuration(3_723_000), "62:03");
  assert.equal(recordingFileName(new Date(2026, 11, 7, 9, 5), "video/webm"), "밤티면접_20261207_0905.webm");
  assert.equal(recordingFileName(new Date(2026, 0, 1, 0, 0), "video/mp4"), "밤티면접_20260101_0000.mp4");
  assert.equal(pickMimeType((t) => t === "video/webm"), "video/webm");
  assert.equal(pickMimeType(() => false), "");
});

test("면접관 사진은 성별·나잇대·표정으로 고른다", () => {
  assert.equal(interviewerPhoto(DEFAULT_SETTINGS.interviewer), "/bamti-interview/interviewer/male-40s-neutral.png");
  assert.equal(interviewerPhoto({ gender: "female", age: "30s", expression: "kind" }), "/bamti-interview/interviewer/female-30s-kind.png");
  assert.equal(parseSettings({ interviewer: { age: "20s", expression: "angry" } }).interviewer.age, "40s");
});

test("목소리 고르기", () => {
  const v = DEFAULT_SETTINGS.voice;
  assert.equal(resolveAiVoice(v, "female"), "F1");
  assert.equal(resolveAiVoice({ ...v, aiVoice: "M3" }, "female"), "M3");
  assert.equal(parseSettings({ voice: { engine: "ai", aiVoice: "X9" } }).voice.aiVoice, "");
  assert.equal(parseSettings({ voice: { engine: "ai", aiVoice: "F4" } }).voice.engine, "ai");
  const names = ["Yuna", "Google 한국의", "Microsoft SunHi Online (Natural) - Korean (Korea)", "Yuna (향상됨)"];
  assert.deepEqual(
    [...names].sort((a, b) => rankVoiceName(a) - rankVoiceName(b)),
    ["Microsoft SunHi Online (Natural) - Korean (Korea)", "Yuna (향상됨)", "Google 한국의", "Yuna"],
  );
});

test("cameraUse: 카메라·마이크를 꺼 두면 녹화·내 모습 보기도 꺼진다", () => {
  assert.deepEqual(cameraUse({ useCamera: false, record: true, showSelfView: true }), { record: false, selfView: false });
  assert.deepEqual(cameraUse({ useCamera: true, record: true, showSelfView: false }), { record: true, selfView: false });
  assert.equal(parseSettings({}).useCamera, false);
});

test("일본어판은 기본 질문·면접관 이름이 일본어다", () => {
  const ja = defaultSettings("ja");
  assert.equal(ja.interviewer.name, "栗田バムティ");
  assert.equal(ja.categories[0].name, "自己紹介");
  assert.equal(parseSettings(null, "ja").categories[0].name, "自己紹介");
  assert.equal(parseSettings({ room: "cafe" }, "ja").categories[0].questions[0].text, "1分程度で自己紹介をお願いします。");
  assert.match(recordingFileName(new Date(2026, 11, 7, 9, 5), "video/webm", "ja"), /^バムティ面接_20261207_0905\.webm$/);
});

test("사진 속 책상은 프리셋 사진에만 쓰고, 밤티·직접 올린 사진은 그림 책상", () => {
  assert.equal(photoDeskLine({ room: "bamti", customRoom: false }, false), null);
  assert.equal(photoDeskLine({ room: "cafe", customRoom: true }, true), null);
  assert.equal(typeof photoDeskLine({ room: "cafe", customRoom: true }, false), "number");
  assert.equal(typeof photoDeskLine({ room: "meeting", customRoom: false }, true), "number");
});
