import type { CaseStudy, Focus, Metric, ProjectGroup, Shot } from "../data";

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
  group: string;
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
  /** 실제 화면 캡처 — `images[0]`, 없으면 장(`sections[].shots`)의 첫 캡처 */
  shot?: Shot;
};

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

export function buildDeck(src: DeckSource): Deck {
  const projects = src.ids.map((id, i): DeckProject => {
    const c = src.cases.find((x) => x.id === id);
    if (!c) throw new Error(`DECK_PROJECTS: 없는 사례 id "${id}"`);
    const g = src.groups.find((x) => x.projects.includes(id));
    const metrics = caseMetrics(c, src.metrics);
    return {
      id,
      no: i + 2,
      group: g?.title ?? c.kicker,
      period: c.period ?? g?.period,
      focus: c.focus,
      title: c.title,
      summary: c.summary,
      metrics,
      outcomes: remainingOutcomes(c.result, metrics),
      problem: Array.isArray(c.context) ? c.context : [c.context],
      actions: c.decision,
      stack: c.stack,
      shot: c.images?.[0] ?? c.sections?.flatMap((s) => s.shots ?? [])[0],
    };
  });
  return { total: projects.length + 2, projects, toys: src.toys };
}
