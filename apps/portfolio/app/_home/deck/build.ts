import type {
  CaseStudy,
  DiagramId,
  FigureId,
  Focus,
  Metric,
  ProjectGroup,
  Section,
  Shot,
} from "../data";
import type { FlowSpec } from "../slides/flows";

/**
 * PDF 포트폴리오(`/pdf`) 덱 모델 — 1장 자기소개, 사례마다 한 장, 마지막 장 기타 활동.
 * 데이터는 인자로 받는 순수 함수라 `node --test`로 검사한다(`build.test.mts`).
 */

/** 성과 카드 한 칸 */
export type DeckMetric = {
  label: string;
  before?: string;
  after: string;
  note?: string;
  /** 사례 슬라이드의 어느 장에서 온 수치인지(예: 파노라마) */
  kicker?: string;
};

export type DeckProject = {
  id: string;
  /** 덱 안의 쪽 번호(2부터) */
  no: number;
  /** 묶음(`PROJECT_GROUPS`) id — 장의 색을 고른다. 묶음에 없으면 빈 문자열 */
  groupId: string;
  group: string;
  /** 덱 안에서 같은 묶음 장 가운데 몇 번째인지(1부터)와 그 수 */
  groupPos: number;
  groupCount: number;
  period?: string;
  focus: Focus;
  title: string;
  summary: string;
  /** 수치 성과 — 최대 3개 */
  metrics: DeckMetric[];
  /** 수치 카드에 담기지 않은 결과 */
  outcomes: string[];
  problem: string[];
  actions: string[];
  stack: string[];
  /** 장 오른쪽에 둘 그림(`caseFigure`) */
  figure?: DeckFigure;
};

/**
 * 사례 장의 그림 — 주제를 이해시키는 그림 하나(수치 막대는 쓰지 않는다). 고르는 순서(`caseFigure`):
 * 사례에 정한 설명 도식(`CaseStudy.figure`) → 실제 화면 캡처 → 장의 설명 도식(`Section.figure`)
 * → 단계 흐름 도식(`FLOWS`) → 타일 도식 → 장의 전·후 비교 또는 단계(앞에 있는 장 먼저).
 */
export type DeckFigure =
  | { kind: "svg"; id: FigureId }
  | { kind: "shot"; shot: Shot }
  | { kind: "flow"; flow: FlowSpec }
  | { kind: "tiles" }
  | { kind: "compare"; compare: NonNullable<Section["compare"]> }
  | { kind: "steps"; title: string; steps: NonNullable<Section["steps"]> };

export type DeckToy = {
  title: string;
  summary: string;
  thumbnail?: string;
  path: string;
};

export type DeckSource = {
  cases: CaseStudy[];
  groups: ProjectGroup[];
  metrics: Metric[];
  /** 넣을 사례 id — 적은 순서대로 한 장씩 */
  ids: string[];
  /** 단계 흐름 도식(`slides/flows.ts`의 `FLOWS`) */
  flows?: Partial<Record<DiagramId, FlowSpec>>;
  toys: DeckToy[];
};

export type Deck = {
  /** 전체 쪽 수 = 1 + 사례 수 + 1 */
  total: number;
  projects: DeckProject[];
  toys: DeckToy[];
};

const MAX_METRICS = 3;

const numbers = (text: string) => text.match(/\d[\d,.]*/g) ?? [];

/**
 * 사례의 수치 성과를 고른다.
 * 1) `METRICS`(메인 대표 수치) → 2) 장의 '개선 전 → 후' 수치 → 3) 전·후 없는 단일 수치(규모 등) 순으로,
 * 같은 라벨이나 같은 전·후 값은 한 번만, 최대 3개. 문제 상황 수치(`bad`)는 넣지 않는다.
 */
export function caseMetrics(c: CaseStudy, metrics: Metric[]): DeckMetric[] {
  const out: DeckMetric[] = [];
  const push = (m: DeckMetric) => {
    if (out.length >= MAX_METRICS) return;
    const dup = out.some(
      (o) =>
        o.label === m.label || (o.after === m.after && o.before === m.before),
    );
    if (!dup) out.push(m);
  };
  for (const m of metrics)
    if (m.case === c.id)
      push({
        label: m.label,
        before: m.before.text,
        after: m.after.text,
        note: m.context,
      });
  const local = (c.sections ?? []).flatMap((s) =>
    (s.metrics ?? [])
      .filter((m) => !m.bad)
      .map((m) => ({ ...m, section: s.label })),
  );
  for (const m of local)
    if (m.before)
      push({
        label: m.label,
        before: m.before,
        after: m.after,
        note: m.note,
        kicker: m.section && m.section !== "문제" ? m.section : undefined,
      });
  for (const m of local)
    if (!m.before) push({ label: m.label, after: m.after, note: m.note });
  return out;
}

/** 결과 문장 가운데 수치 카드의 숫자를 모두 담은 것(같은 성과를 되풀이한 문장)은 뺀다 */
export function remainingOutcomes(
  results: string[],
  metrics: DeckMetric[],
): string[] {
  return results.filter(
    (r) =>
      !metrics.some((m) => {
        const ns = [...numbers(m.after), ...numbers(m.before ?? "")];
        return ns.length > 0 && ns.every((n) => r.includes(n));
      }),
  );
}

export function caseFigure(
  c: CaseStudy,
  flows: Partial<Record<DiagramId, FlowSpec>> = {},
): DeckFigure | undefined {
  if (c.figure) return { kind: "svg", id: c.figure };
  const shot = c.images?.[0] ?? c.sections?.flatMap((s) => s.shots ?? [])[0];
  if (shot) return { kind: "shot", shot };
  const sections = c.sections ?? [];
  const drawn = sections.find((s) => s.figure)?.figure;
  if (drawn) return { kind: "svg", id: drawn };
  const diagrams = sections.flatMap((s) => (s.diagram ? [s.diagram] : []));
  for (const id of diagrams) {
    const flow = flows[id];
    if (flow) return { kind: "flow", flow };
  }
  if (diagrams.includes("gis-tiles")) return { kind: "tiles" };
  for (const s of sections) {
    if (s.compare) return { kind: "compare", compare: s.compare };
    if (s.steps) return { kind: "steps", title: s.title, steps: s.steps };
  }
  return undefined;
}

export function buildDeck(src: DeckSource): Deck {
  const groupOf = (id: string) =>
    src.groups.find((x) => x.projects.includes(id));
  const projects = src.ids.map((id, i): DeckProject => {
    const c = src.cases.find((x) => x.id === id);
    if (!c) throw new Error(`DECK_PROJECTS: 없는 사례 id "${id}"`);
    const g = groupOf(id);
    const same = src.ids.filter((x) => groupOf(x) === g);
    const metrics = caseMetrics(c, src.metrics);
    return {
      id,
      no: i + 2,
      groupId: g?.id ?? "",
      group: g?.title ?? c.kicker,
      groupPos: same.indexOf(id) + 1,
      groupCount: same.length,
      period: c.period ?? g?.period,
      focus: c.focus,
      title: c.title,
      summary: c.summary,
      metrics,
      outcomes: remainingOutcomes(c.result, metrics),
      problem: Array.isArray(c.context) ? c.context : [c.context],
      actions: c.decision,
      stack: c.stack,
      figure: caseFigure(c, src.flows),
    };
  });
  return {
    total: projects.length + 2,
    projects,
    toys: src.toys,
  };
}
