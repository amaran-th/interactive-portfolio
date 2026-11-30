import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildDeck,
  caseFigure,
  caseMetrics,
  remainingOutcomes,
} from "./build.ts";
import { CASES, DECK_PROJECTS, METRICS, PROJECT_GROUPS } from "../data.ts";
import { FLOWS } from "../slides/flows.ts";

const deck = buildDeck({
  cases: CASES,
  groups: PROJECT_GROUPS,
  metrics: METRICS,
  ids: DECK_PROJECTS,
  flows: FLOWS,
  toys: [],
});

test("1장 + 사례 10장 + 마지막 장 = 12장", () => {
  assert.equal(DECK_PROJECTS.length, 10);
  assert.equal(deck.total, 12);
  assert.deepEqual(
    deck.projects.map((p) => p.no),
    [2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  );
});

test("모든 사례 장에 성과(수치 또는 결과)가 하나 이상 있다", () => {
  for (const p of deck.projects)
    assert.ok(p.metrics.length + p.outcomes.length > 0, p.id);
});

test("없는 사례 id는 빌드에서 막는다", () => {
  assert.throws(() =>
    buildDeck({
      cases: CASES,
      groups: PROJECT_GROUPS,
      metrics: METRICS,
      ids: ["nope"],
      toys: [],
    }),
  );
});

test("대표 수치(METRICS)가 먼저 오고, 문제 상황 수치는 넣지 않는다", () => {
  const gps = CASES.find((c) => c.id === "gps")!;
  const m = caseMetrics(gps, METRICS);
  assert.equal(m[0].after, "1곳");
  const tiles = caseMetrics(
    CASES.find((c) => c.id === "gis-tiles")!,
    METRICS,
  );
  assert.ok(
    tiles.every((x) => x.before),
    "gis-tiles 문제 장의 단일 수치 제외",
  );
  assert.ok(tiles.length <= 3);
});

test("같은 라벨·같은 전후 값은 한 번만", () => {
  const agent = caseMetrics(
    CASES.find((c) => c.id === "agent")!,
    METRICS,
  );
  assert.equal(agent.length, 1);
});

test("수치 카드의 숫자를 모두 담은 결과 문장은 뺀다", () => {
  const ms = [{ label: "x", before: "30분", after: "5분 미만" }];
  assert.deepEqual(
    remainingOutcomes(["합계 30분 → 5분 미만", "절차 정착"], ms),
    ["절차 정착"],
  );
});

test("같은 묶음 장은 덱 안 순서와 수를 안다", () => {
  const pos = (id: string) => {
    const p = deck.projects.find((x) => x.id === id)!;
    return [p.groupId, p.groupPos, p.groupCount];
  };
  assert.deepEqual(pos("gps"), ["refinery", 1, 5]);
  assert.deepEqual(pos("refactor"), ["refinery", 5, 5]);
  assert.deepEqual(pos("agent"), ["inhouse", 1, 1]);
  assert.deepEqual(pos("gis-equipment"), ["gis", 4, 4]);
});

test("모든 사례 장에 그림이 있고, 사례에 맞는 종류를 고른다", () => {
  const kinds = Object.fromEntries(
    deck.projects.map((p) => [
      p.id,
      p.figure?.kind === "svg" ? `svg:${p.figure.id}` : p.figure?.kind,
    ]),
  );
  for (const p of deck.projects) assert.ok(p.figure, p.id);
  assert.deepEqual(kinds, {
    gps: "compare",
    swagger: "flow",
    bowtie: "shot",
    stream: "steps",
    refactor: "svg:refactor-inject",
    agent: "svg:agent-arch",
    "gis-tiles": "tiles",
    "gis-overlay": "svg:gis-lod",
    "gis-lowpower": "svg:gis-raster",
    "gis-equipment": "svg:gis-georef",
  });
});

test("사례에 정한 그림이 캡처·흐름 도식보다 먼저", () => {
  const c = CASES.find((x) => x.id === "agent")!;
  assert.equal(caseFigure({ ...c, figure: undefined }, FLOWS)?.kind, "flow");
  assert.deepEqual(caseFigure(c, FLOWS), { kind: "svg", id: "agent-arch" });
});
