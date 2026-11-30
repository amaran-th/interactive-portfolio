import Image from "next/image";
import type { DiagramId, Section, Shot } from "../data";
import type { Project } from "../projects";
import {
  CoordDiagram,
  FlowDiagram,
  GeorefDiagram,
  LodDiagram,
  TilesDiagram,
} from "./diagrams";
import { ErdFigure } from "./figures";
import type { SlideData, SlideLook } from "./SlideFrame";

/** 본문 장의 너비(세로 띠·좌우 여백 제외)와 화면 캡처 높이 */
const BODY_W = 960 - 8 - 88;
const SHOT_H = 300;
const CAPTION_GAP = 16;

/** 슬라이드 상단 머리말 */
export function slideHeader(p: Project) {
  return p.group === "work"
    ? `${p.kicker} — ${p.title}`
    : `${p.title} — ${p.kicker}`;
}

/**
 * 프로젝트 하나를 슬라이드 목록으로 만든다(PPT 양식).
 * 표지 → (목차) → 장마다 "번호 제목 → 문제 도출 → 자료 + 라벨 행" → 도식 → 남은 화면.
 * 모든 장은 정적이라 PDF로 그대로 옮길 수 있다.
 */
/** 원래 발표 자료(없으면 서비스 디자인)의 양식 */
const LOOK_OF: Record<string, SlideLook> = {
  "safety-monitor": "grad",
  "coding-hell": "didim",
  doore: "doore",
  kerdy: "kerdy",
};
export const lookOf = (p: Project): SlideLook => LOOK_OF[p.id] ?? "aigen";

export function buildSlides(p: Project): SlideData[] {
  const out: SlideData[] = [];
  const used = new Set<string>();
  p.sections?.forEach((s) => s.shots?.forEach((x) => used.add(x.src)));
  // 장 구성이 있으면 첫 이미지는 표지에만 쓴다
  if (p.sections && p.images?.[0]) used.add(p.images[0].src);
  const take = () => {
    const s = (p.images ?? []).find((x) => !used.has(x.src));
    if (s) used.add(s.src);
    return s;
  };

  out.push({
    label: "표지",
    theme: "cover",
    // 장 구성이 있으면 대표 화면(첫 이미지)을 표지에 다시 쓴다
    node: <Cover p={p} shot={p.sections ? p.images?.[0] : take()} />,
  });

  const sections = p.sections ?? [
    ...fallbackSections(p, take),
    ...fallbackDiagrams(p),
  ];
  // 번호는 밝은 본문 장에만 붙인다(어두운 도식 장은 앞 장의 보충 자료)
  const numbered = sections.filter((s) => !s.diagram);
  if (numbered.length >= 3)
    out.push({
      label: "목차",
      title: "목차",
      node: <Agenda items={numbered.map((s) => s.title)} />,
    });

  sections.forEach((s, k) => {
    if (s.diagram) {
      out.push({
        label: s.label ?? "도식",
        theme: "dark",
        node: diagramNode(s.diagram),
      });
      return;
    }
    const n = numbered.indexOf(s);
    out.push({
      label: s.label ?? String(k + 1).padStart(2, "0"),
      title: s.title,
      num: numbered.length > 1 ? n + 1 : undefined,
      node: <SectionBody s={s} />,
    });
  });

  const rest = (p.images ?? []).filter((x) => !used.has(x.src));
  const pages = packShots(rest);
  pages.forEach(({ shots, height }, k) =>
    out.push({
      label: pages.length > 1 ? `화면 ${k + 1}` : "화면",
      title: "화면",
      node: (
        <div className="flex flex-1 items-center justify-center gap-4">
          {shots.map((s) => (
            <figure key={s.src} className="flex flex-col items-center gap-2">
              <Image
                src={s.src}
                alt={s.alt}
                width={s.width}
                height={s.height}
                sizes={`${Math.round((s.width / s.height) * height * 2)}px`}
                className="rounded-md border border-(--s-line) bg-(--s-card)"
                style={{ height, width: "auto" }}
              />
              {s.caption ? <Caption>{s.caption}</Caption> : null}
            </figure>
          ))}
        </div>
      ),
    }),
  );

  return out;
}

/** 장 구성이 따로 없는 프로젝트: 기존 사례(상황→판단→검증→결과)를 PPT 장으로 옮긴다 */
function fallbackSections(p: Project, take: () => Shot | undefined): Section[] {
  const out: Section[] = [];
  if (p.story) {
    const ctx = p.story.context;
    const s1 = take();
    out.push({
      label: "문제와 해결",
      title: "문제와 해결",
      problem: Array.isArray(ctx) ? ctx.join(" ") : ctx,
      shots: s1 ? [s1] : undefined,
      rows: [{ label: "판단과 실행", items: p.story.decision }],
    });
    const rows = [
      ...(p.story.verification
        ? [{ label: "검증", items: p.story.verification }]
        : []),
      { label: "결과", items: p.story.result },
    ];
    const s2 = take();
    out.push({
      label: "결과",
      title: p.story.verification ? "검증과 결과" : "결과",
      shots: s2 ? [s2] : undefined,
      rows,
    });
  }
  if (p.points) {
    const s = take();
    out.push({
      label: "한 일",
      title: "맡은 일",
      shots: s ? [s] : undefined,
      rows: [{ label: "한 일", items: p.points }],
    });
  }
  return out;
}

/* ───────── 장 ───────── */

function Cover({ p, shot }: { p: Project; shot?: Shot }) {
  // 대표 이미지 자체가 표지 그림인 양식 — 그림자 없이 크게 놓는다
  const wide = lookOf(p) === "kerdy";
  const facts = [
    p.role ? { k: "역할", v: p.role } : null,
    p.highlight ? { k: "성과", v: p.highlight } : null,
    { k: "기술", v: p.stack.join(" · ") },
  ].filter((x): x is { k: string; v: string } => !!x);
  return (
    <>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-5 px-12">
        <p className="text-[13px] font-semibold text-(--c-accent)">
          {p.kicker}
          {p.period ? ` · ${p.period}` : ""}
        </p>
        <h3 className="text-[36px] leading-tight font-bold tracking-tight break-keep">
          {p.title}
        </h3>
        <p className="text-[16px] leading-relaxed break-keep text-(--c-text)">
          {p.summary}
        </p>
        <dl className="mt-2 flex flex-col gap-2 border-t border-(--c-line) pt-4">
          {facts.map((f) => (
            <div
              key={f.k}
              className="grid grid-cols-[3rem_1fr] gap-3 text-[13px]"
            >
              <dt className="font-semibold text-(--c-accent)">{f.k}</dt>
              <dd className="leading-snug break-keep text-(--c-text)">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
      {shot && wide ? (
        <div className="flex w-[50%] shrink-0 items-center justify-center p-4">
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes="480px"
            className="max-h-full w-full object-contain"
          />
        </div>
      ) : shot ? (
        <div className="flex w-[40%] shrink-0 items-center justify-center bg-(--c-panel) p-7">
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes="400px"
            className="max-h-full w-auto rounded-md object-contain shadow-2xl"
            style={{ maxHeight: 440 }}
          />
        </div>
      ) : null}
    </>
  );
}

function Agenda({ items }: { items: string[] }) {
  // 7개를 넘으면 두 열로 나눈다
  const two = items.length > 7;
  return (
    <ol
      className={`my-auto ${two ? "grid grid-flow-col grid-cols-2 gap-x-10" : "flex flex-col"}`}
      style={
        two
          ? { gridTemplateRows: `repeat(${Math.ceil(items.length / 2)}, auto)` }
          : undefined
      }
    >
      {items.map((t, i) => (
        <li
          key={`${i}-${t}`}
          className={`grid items-baseline border-b border-(--s-line) py-3.5 ${two ? "grid-cols-[3rem_1fr]" : "grid-cols-[4rem_1fr] last:border-b-0"}`}
        >
          <span className="text-[17px] font-bold text-(--s-accent)">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="text-[18px] font-bold break-keep">{t}</span>
        </li>
      ))}
    </ol>
  );
}

function SectionBody({ s }: { s: Section }) {
  const hasMedia = !!(s.shots?.length || s.figure);
  const hasRows = !!s.rows?.length;
  if (s.layout === "top") return <TopBody s={s} />;
  // 가로로 긴 캡처 여러 장은 세로로 쌓는다
  const stack =
    (s.shots?.length ?? 0) > 1 &&
    s.shots!.every((x) => x.width / x.height > 1.3);
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      {s.problem ? (
        <p className="text-[14.5px] leading-relaxed break-keep">
          <b className="font-bold">문제 도출: </b>
          {s.problem}
        </p>
      ) : null}
      {s.lead ? (
        <p className="text-[14.5px] leading-relaxed break-keep">{s.lead}</p>
      ) : null}
      {s.metrics ? <Metrics items={s.metrics} /> : null}
      {s.compare ? <Compare c={s.compare} /> : null}
      {s.steps ? <Steps steps={s.steps} /> : null}
      {hasMedia || hasRows ? (
        <div className="flex min-h-0 flex-1 items-center gap-7">
          {hasMedia ? (
            <div
              className={`flex h-full min-h-0 items-center justify-center gap-3 ${stack ? "flex-col" : ""} ${
                !hasRows
                  ? "flex-1"
                  : s.figure
                    ? "w-[60%] shrink-0"
                    : "w-[44%] shrink-0"
              }`}
            >
              {s.figure === "doore-erd" ? <ErdFigure /> : null}
              {s.shots?.map((x) => (
                <figure
                  key={x.src}
                  className={`flex min-w-0 flex-1 flex-col items-center justify-center gap-1.5 ${stack ? "min-h-0 w-full" : "h-full"}`}
                >
                  <Image
                    src={x.src}
                    alt={x.alt}
                    width={x.width}
                    height={x.height}
                    sizes="420px"
                    className="min-h-0 w-auto max-w-full rounded-md border border-(--s-line) bg-(--s-card) object-contain"
                  />
                  {x.caption ? <Caption>{x.caption}</Caption> : null}
                </figure>
              ))}
            </div>
          ) : null}
          {hasRows ? (
            <Rows rows={s.rows!} large={!hasMedia && !s.steps} />
          ) : null}
        </div>
      ) : null}
      {s.note ? (
        <p className="text-[11px] break-keep text-(--s-faint)">{s.note}</p>
      ) : null}
    </div>
  );
}

/** 큰 자료를 위에, 라벨 행을 아래에 — 가로로 긴 화면·도면에 쓴다 */
function TopBody({ s }: { s: Section }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3.5">
      {s.problem ? (
        <p className="text-[14.5px] leading-relaxed break-keep">
          <b className="font-bold">문제 도출: </b>
          {s.problem}
        </p>
      ) : null}
      {s.lead ? (
        <p className="text-[14.5px] leading-relaxed break-keep">{s.lead}</p>
      ) : null}
      {s.metrics ? <Metrics items={s.metrics} /> : null}
      <div className="flex min-h-0 flex-1 items-center justify-center gap-4">
        {s.shots?.map((x) => (
          <figure
            key={x.src}
            className="flex h-full min-w-0 flex-col items-center justify-center gap-1.5"
          >
            <Image
              src={x.src}
              alt={x.alt}
              width={x.width}
              height={x.height}
              sizes="860px"
              className="min-h-0 w-auto max-w-full rounded-md border border-(--s-line) bg-(--s-card) object-contain"
            />
            {x.caption ? <Caption>{x.caption}</Caption> : null}
          </figure>
        ))}
      </div>
      {s.rows ? (
        <dl
          className="grid gap-x-6 gap-y-2 border-t border-(--s-line) pt-3"
          style={{
            gridTemplateColumns: `repeat(${s.rows.length}, minmax(0, 1fr))`,
          }}
        >
          {s.rows.map((r) => (
            <div key={r.label} className="flex flex-col gap-1">
              <dt className="text-[13.5px] font-bold break-keep text-(--s-accent)">
                {r.label}
              </dt>
              <dd className="text-[12.5px] leading-snug break-keep">
                {Array.isArray(r.items) ? r.items.join(" ") : r.items}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
      {s.note ? (
        <p className="text-[11px] break-keep text-(--s-faint)">{s.note}</p>
      ) : null}
    </div>
  );
}

/** 수치판 — 개선 전(흐리게) → 개선 후(크게) */
function Metrics({ items }: { items: NonNullable<Section["metrics"]> }) {
  return (
    <div
      className="grid gap-3"
      style={{
        gridTemplateColumns: `repeat(${Math.min(items.length, 4)}, minmax(0, 1fr))`,
      }}
    >
      {items.map((m) => (
        <div
          key={m.label}
          className="flex flex-col gap-1 rounded-lg border border-(--s-line) bg-(--s-card) px-4 py-3"
        >
          <span className="text-[12px] leading-snug break-keep text-(--s-muted)">
            {m.label}
          </span>
          {m.before ? (
            <span className="text-[13px] text-(--s-faint) line-through decoration-(--s-line)">
              {m.before}
            </span>
          ) : null}
          <span
            className={`text-[22px] leading-tight font-bold tracking-tight ${m.bad ? "text-(--s-bad)" : "text-(--s-accent)"}`}
          >
            {m.after}
          </span>
          {m.note ? (
            <span className="text-[11px] leading-snug break-keep text-(--s-faint)">
              {m.note}
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}

/** 개편 전·후 대비 카드 */
function Compare({ c }: { c: NonNullable<Section["compare"]> }) {
  const card = (
    tone: "before" | "after",
    v: { title: string; items: string[] },
  ) => (
    <div
      className={`flex flex-col gap-2 rounded-lg border px-5 py-4 ${
        tone === "before"
          ? "border-(--s-before-line) bg-(--s-before-bg)"
          : "border-(--s-soft-line) bg-(--s-soft)"
      }`}
    >
      <p
        className={`text-[14px] font-bold ${tone === "before" ? "text-(--s-bad)" : "text-(--s-accent)"}`}
      >
        {v.title}
      </p>
      <ul className="flex flex-col gap-1.5">
        {v.items.map((t) => (
          <li
            key={t}
            className="flex gap-1.5 text-[13px] leading-snug break-keep"
          >
            <span className="text-(--s-faint)">-</span>
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-3">
      {card("before", c.before)}
      <span className="self-center text-[20px] text-(--s-arrow)">→</span>
      {card("after", c.after)}
    </div>
  );
}

function Rows({
  rows,
  large,
}: {
  rows: NonNullable<Section["rows"]>;
  /** 자료 없이 글만 있는 장 — 글자를 키운다 */
  large?: boolean;
}) {
  const text = large
    ? "text-[15.5px] leading-normal"
    : "text-[13px] leading-snug";
  return (
    <dl className="flex min-w-0 flex-1 flex-col justify-center">
      {rows.map((r) => (
        <div
          key={r.label}
          className={`grid gap-4 border-b border-(--s-line) first:pt-0 last:border-b-0 last:pb-0 ${large ? "grid-cols-[8rem_1fr] py-4" : "grid-cols-[6.5rem_1fr] py-3"}`}
        >
          <dt className="text-[15px] leading-snug font-bold break-keep">
            {r.label}
          </dt>
          <dd>
            {Array.isArray(r.items) ? (
              <ul className="flex flex-col gap-1">
                {r.items.map((t) => (
                  <li key={t} className={`flex gap-1.5 break-keep ${text}`}>
                    <span className="text-(--s-faint)">-</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={`break-keep ${text}`}>{r.items}</p>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** 단계 흐름(PPT의 "01 개발자 → 02 … " 형식) */
function Steps({ steps }: { steps: NonNullable<Section["steps"]> }) {
  return (
    <ol className="flex flex-col">
      {steps.map((s, i) => (
        <li key={s.who + i} className="flex flex-col">
          <div className="grid grid-cols-[11rem_1fr] items-center gap-5">
            <span className="flex h-9 items-center justify-center border border-(--s-soft-line) bg-(--s-soft) px-2 text-center text-[12.5px] leading-tight font-bold text-(--s-accent)">
              {String(i + 1).padStart(2, "0")} {s.who}
            </span>
            <span className="text-[13.5px] leading-snug break-keep">
              {s.text}
            </span>
          </div>
          {i < steps.length - 1 ? (
            <span className="w-[11rem] text-center text-[13px] leading-4 text-(--s-arrow)">
              ↓
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <figcaption className="text-center text-[11.5px] leading-snug break-keep text-(--s-caption)">
      {children}
    </figcaption>
  );
}

/* ───────── 화면 묶기 ───────── */

/**
 * 캡처를 같은 높이로 늘어놓아 슬라이드에 나눈다. 한 장에 다 안 들어가면 높이를 MIN_SHRINK까지 줄여
 * 담아 보고, 그래도 넘치면 다음 장으로 넘긴다. 마지막 장이 한 장짜리로 남지 않게 한다.
 */
const MIN_SHRINK = 0.72;
function fitHeight(shots: Shot[]) {
  const ratio = shots.reduce((a, s) => a + s.width / s.height, 0);
  return Math.min(SHOT_H, (BODY_W - CAPTION_GAP * (shots.length - 1)) / ratio);
}
function packShots(shots: Shot[]): { shots: Shot[]; height: number }[] {
  const pages: Shot[][] = [];
  let cur: Shot[] = [];
  for (const s of shots) {
    if (cur.length && fitHeight([...cur, s]) < SHOT_H * MIN_SHRINK) {
      pages.push(cur);
      cur = [];
    }
    cur.push(s);
  }
  if (cur.length) pages.push(cur);
  const last = pages.at(-1);
  const prev = pages.at(-2);
  if (last && prev && last.length === 1 && prev.length > 2)
    last.unshift(prev.pop()!);
  return pages.map((p) => ({ shots: p, height: Math.floor(fitHeight(p)) }));
}

/* ───────── 기존 도식(어두운 장) ───────── */

/** 장 구성이 없는 프로젝트의 기존 도식 */
function fallbackDiagrams(p: Project): Section[] {
  const ids: Record<string, DiagramId[]> = {
    gps: ["gps"],
    gis: ["gis-tiles", "gis-lod"],
    swagger: ["swagger"],
    agent: ["agent"],
  };
  return (p.visual ? ids[p.visual] : []).map((d) => ({
    title: "도식",
    label: "도식",
    diagram: d,
  }));
}

function diagramNode(id: DiagramId): React.ReactNode {
  switch (id) {
    case "gps":
      return <CoordDiagram />;
    case "gis-tiles":
      return <TilesDiagram />;
    case "gis-lod":
      return <LodDiagram />;
    case "gis-georef":
      return <GeorefDiagram />;
    case "swagger":
      return (
        <FlowDiagram
          title="/swagger 커맨드 한 번의 흐름"
          steps={[
            { label: "백엔드가 Swagger(OpenAPI) 명세 갱신" },
            {
              label: "/swagger 실행",
              sub: "Claude Code 커스텀 커맨드",
              tone: "accent",
            },
            {
              label: "타입·API 클라이언트 재생성",
              sub: "swagger-typescript-api",
              tone: "accent",
            },
            { label: "변경점 확인", tone: "accent" },
            {
              label: "검토 후 반영",
              sub: "프론트·백엔드가 합의한 같은 검증 방식",
              tone: "human",
            },
          ]}
          metric="API 동기화 작업 시간"
          before={{ label: "수동", value: "30분" }}
          after={{ label: "/swagger", value: "5분 미만" }}
        />
      );
    case "agent":
      return (
        <FlowDiagram
          title="요청 명령 하나가 템플릿이 되기까지"
          steps={[
            { label: "사용자가 요청 명령 입력", tone: "human" },
            {
              label: "AI 에이전트 작업",
              sub: "CopilotKit · @ag-ui/client",
              tone: "accent",
            },
            {
              label: "API 호출 → 화면 갱신",
              sub: "프론트엔드 구조·규격에 맞게 변환",
              tone: "accent",
            },
            {
              label: "템플릿 저장",
              sub: "화면과 서비스 데이터에 함께 반영",
              tone: "accent",
            },
          ]}
          metric="템플릿 구성 시간"
          before={{ label: "수동 정의", value: "2시간+" }}
          after={{ label: "에이전트", value: "10분 사례" }}
        />
      );
  }
}
