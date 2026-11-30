/* eslint-disable @next/next/no-img-element -- 인쇄용 고정 크기 장이라 이미지를 그대로 쓴다 */
import { COMMUNITY, CORE_SKILLS, PROFILE, SKILLS, TIMELINE } from "../data";
import { GithubIcon } from "../icons";
import { withDuration } from "../period";
import { TileGrid } from "../slides/diagrams";
import { FIGURE_TITLES, LightFigure } from "../slides/figures";
import type { Deck, DeckFigure, DeckMetric, DeckProject } from "./build";

/**
 * PDF 포트폴리오 한 장 — 960×540 고정, 흰 바탕. 꾸밈보다 읽기 쉬운 위계를 우선하고, 상자·색을 아낀다.
 * - 프로젝트 묶음마다 색(`TONES`) 하나 — 위쪽 띠·묶음 이름·성과 수치·라벨에만 써서 같은 프로젝트 장끼리 묶어 보이게 한다.
 * - 사례 장: 머리줄(묶음 · n/m · 성격 · 기간) → 제목 → 요약 → 성과 수치 한 줄(상자 없음) → 문제·해결·결과 | 그림 하나.
 * - 그림(`DeckFigure`)은 캡처·흐름·지도 도식·전후 비교·단계·수치 막대 가운데 하나만, 상자 없이.
 * - 인쇄(PDF) 뷰어에서 상자처럼 보이는 그림자·투명도·필터·그라디언트를 쓰지 않는다.
 * 넘침 검사는 `data-deck-body`(본문 영역) 기준.
 */

type Tone = { main: string; tint: string; line: string };

/** 1장·마지막 장 */
const BASE: Tone = { main: "#0e7490", tint: "#ecfeff", line: "#a5f3fc" };
/** 묶음(`PROJECT_GROUPS` id)별 색 — 없는 묶음은 BASE */
const TONES: Record<string, Tone> = {
  refinery: { main: "#1d4ed8", tint: "#eff6ff", line: "#bfdbfe" },
  inhouse: { main: "#6d28d9", tint: "#f5f3ff", line: "#ddd6fe" },
  gis: { main: "#047857", tint: "#ecfdf5", line: "#a7f3d0" },
};
/** 1장 경력·수상 — 따로 묶고 제목 색으로도 가른다 */
const KIND_TONE = {
  work: { label: "경력", main: "#0369a1" },
  award: { label: "수상", main: "#b45309" },
} as const;

const host = (url: string) => url.replace(/^https?:\/\//, "");
const SITE = host(PROFILE.site);
const pad = (n: number) => String(n).padStart(2, "0");

function Frame({
  no,
  total,
  tone,
  footer,
  children,
}: {
  no: number;
  total: number;
  tone: Tone;
  footer?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div
      data-deck-slide
      className="relative flex h-[540px] w-[960px] flex-col overflow-hidden bg-white font-sans text-slate-900"
    >
      <div className="h-1.5 shrink-0" style={{ background: tone.main }} />
      <div className="flex min-h-0 flex-1 flex-col px-12 pt-6 pb-4">
        <div data-deck-body className="flex min-h-0 flex-1 flex-col">
          {children}
        </div>
        <div className="mt-3 flex shrink-0 items-center justify-between gap-6 border-t border-slate-200 pt-2.5 text-[11px] text-slate-500">
          <div className="min-w-0">{footer}</div>
          <span className="shrink-0 font-mono">
            {pad(no)} / {total}
          </span>
        </div>
      </div>
    </div>
  );
}

/** 구역 제목 — `aside`는 오른쪽 끝(범례·링크) */
function Heading({
  tone,
  aside,
  children,
}: {
  tone: Tone;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-2 flex items-center justify-between gap-3">
      <p
        className="flex items-center gap-2 text-[13px] font-bold"
        style={{ color: tone.main }}
      >
        <span
          className="h-3.5 w-[3px] rounded-full"
          style={{ background: tone.main }}
        />
        {children}
      </p>
      {aside ? (
        <div className="flex items-center gap-3 text-[10.5px] text-slate-500">
          {aside}
        </div>
      ) : null}
    </div>
  );
}

/** 주력 기술은 묶음 색, 나머지는 회색 칩 */
function chipStyle(on: boolean | undefined, tone: Tone) {
  return on
    ? {
        className: "font-semibold",
        style: {
          background: tone.tint,
          borderColor: tone.line,
          color: tone.main,
        },
      }
    : { className: "border-slate-200 bg-slate-100 text-slate-600" };
}

function Chips({
  items,
  tone,
  core,
}: {
  items: string[];
  tone: Tone;
  core?: Set<string>;
}) {
  return (
    <div className="flex flex-wrap gap-1">
      {items.map((s) => {
        const c = chipStyle(core?.has(s), tone);
        return (
          <span
            key={s}
            className={`rounded border px-1.5 py-px text-[10.5px] leading-[1.6] ${c.className}`}
            style={c.style}
          >
            {s}
          </span>
        );
      })}
    </div>
  );
}

/* ───────── 1장 — 자기소개 · 기본 이력 · 보유 기술 ───────── */

/** 경력·수상을 따로, 각각 최신순 — 학력·교육·자격은 위 4칸에 있다 */
const linesOf = (kind: keyof typeof KIND_TONE) =>
  TIMELINE.filter((t) => t.kind === kind).sort((a, b) =>
    b.date.slice(0, 7).localeCompare(a.date.slice(0, 7)),
  );

export function IntroSlide({ deck }: { deck: Deck }) {
  const tone = BASE;
  return (
    <Frame
      no={1}
      total={deck.total}
      tone={tone}
      footer={
        <span className="font-mono">
          {PROFILE.email} · {host(PROFILE.github)} · {host(PROFILE.blog)} ·{" "}
          <a href={PROFILE.site} style={{ color: tone.main }}>
            {SITE}
          </a>
        </span>
      }
    >
      <div className="flex gap-8">
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-semibold text-slate-600">
            {PROFILE.name} · {PROFILE.role}
          </p>
          <h1 className="mt-1.5 text-[32px] leading-[1.22] font-bold tracking-tight break-keep whitespace-pre-line text-slate-900">
            {PROFILE.headline}
          </h1>
          <p className="mt-3 text-[13.5px] leading-[1.65] break-keep text-slate-600">
            {PROFILE.intro}
          </p>
        </div>
        <dl className="grid w-[340px] shrink-0 grid-cols-2 gap-2 self-start">
          {PROFILE.facts.map((f) => (
            <div
              key={f.label}
              className="rounded-lg border px-3 py-2"
              style={{ background: tone.tint, borderColor: tone.line }}
            >
              <dt className="text-[10.5px] font-semibold text-slate-500">
                {f.label}
              </dt>
              <dd className="mt-0.5 text-[13px] leading-snug font-bold break-keep text-slate-900">
                {f.value}
              </dd>
              <dd className="text-[10.5px] text-slate-500">{f.note}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-4 grid min-h-0 flex-1 grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] gap-7">
        <div className="flex flex-col gap-2.5">
          {(["work", "award"] as const).map((kind) => (
            <section key={kind}>
              <Heading tone={{ ...tone, main: KIND_TONE[kind].main }}>
                {KIND_TONE[kind].label}
              </Heading>
              <ul className="flex flex-col">
                {linesOf(kind).map((t) => (
                  <li
                    key={t.date + t.title}
                    className={`grid gap-2 border-t border-slate-100 py-[2px] ${
                      kind === "work"
                        ? "grid-cols-[142px_minmax(0,1fr)]"
                        : "grid-cols-[48px_minmax(0,1fr)]"
                    }`}
                  >
                    <span className="text-[10px] leading-[1.8] whitespace-nowrap text-slate-500 tabular-nums">
                      {withDuration(t.date)}
                    </span>
                    <span className="text-[11.5px] leading-snug break-keep">
                      <span className="font-medium text-slate-900">
                        {t.title}
                      </span>
                      <span className="text-[10.5px] text-slate-500">
                        {" "}
                        · {t.org}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <section>
          <Heading
            tone={tone}
            aside={[true, false].map((on) => {
              const c = chipStyle(on, tone);
              return (
                <span key={String(on)} className="flex items-center gap-1">
                  <span
                    className={`size-2.5 rounded-sm border ${c.className}`}
                    style={c.style}
                  />
                  {on ? "주력 기술" : "활용 가능"}
                </span>
              );
            })}
          >
            보유 기술
          </Heading>
          <div className="flex flex-col">
            {SKILLS.map((s) => (
              <div
                key={s.group}
                className="grid grid-cols-[62px_minmax(0,1fr)] gap-2 border-t border-slate-100 py-1"
              >
                <span className="pt-0.5 font-mono text-[10px] font-semibold text-slate-500 uppercase">
                  {s.group}
                </span>
                <Chips
                  items={[...s.items].sort(
                    (a, b) =>
                      Number(CORE_SKILLS.has(b)) - Number(CORE_SKILLS.has(a)),
                  )}
                  tone={tone}
                  core={CORE_SKILLS}
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </Frame>
  );
}

/* ───────── 2~11장 — 실무 사례(성과 위주) ───────── */

/** 성과 수치 — 상자 없이 한 줄에, 세로 선으로만 나눈다 */
function MetricRow({ items, tone }: { items: DeckMetric[]; tone: Tone }) {
  return (
    <div
      className="grid divide-x divide-slate-200"
      style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
    >
      {items.map((m) => (
        <div key={m.label} className="px-4 first:pl-0">
          <p className="text-[11.5px] leading-snug break-keep text-slate-500">
            {m.kicker ? `${m.kicker} · ` : ""}
            {m.label}
          </p>
          <p className="mt-0.5 flex flex-wrap items-baseline gap-x-1.5">
            {m.before ? (
              <>
                <span className="text-[14px] text-slate-400">{m.before}</span>
                <span className="text-[12px] text-slate-400">→</span>
              </>
            ) : null}
            <span
              className="text-[24px] leading-tight font-extrabold tracking-tight"
              style={{ color: tone.main }}
            >
              {m.after}
            </span>
          </p>
          {m.note ? (
            <p className="text-[10.5px] leading-snug break-keep text-slate-400">
              {m.note}
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}

/** 문제·해결·결과 — 왼쪽 라벨, 오른쪽 내용 */
function Part({
  label,
  items,
  size,
  tone,
  strong,
}: {
  label: string;
  items: string[];
  size: number;
  tone: Tone;
  /** 결과 — 굵게 */
  strong?: boolean;
}) {
  return (
    <div className="grid grid-cols-[38px_minmax(0,1fr)] gap-2.5">
      <span
        className="text-[12.5px] leading-[1.75] font-bold"
        style={{ color: tone.main }}
      >
        {label}
      </span>
      <ul
        className="flex flex-col gap-1 leading-[1.6] break-keep text-slate-700"
        style={{ fontSize: size }}
      >
        {items.map((t) => (
          <li key={t} className="flex gap-2">
            <span className="mt-[0.7em] size-1 shrink-0 rounded-full bg-slate-400" />
            <span
              className={strong ? "font-semibold text-slate-900" : undefined}
            >
              {t}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ───────── 사례 그림 — 장마다 하나, 상자 없이 ───────── */

function FigureTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 text-[11.5px] leading-snug font-bold break-keep text-slate-500">
      {children}
    </p>
  );
}

function Numbered({
  items,
  tone,
}: {
  items: { head: string; body?: string }[];
  tone: Tone;
}) {
  return (
    <ol className="flex flex-col gap-1.5">
      {items.map((it, i) => (
        <li
          key={it.head}
          className="grid grid-cols-[16px_minmax(0,1fr)] gap-1.5 text-[11.5px] leading-snug break-keep"
        >
          <span className="font-mono font-bold" style={{ color: tone.main }}>
            {i + 1}
          </span>
          <span className="text-slate-600">
            <b className="font-semibold text-slate-900">{it.head}</b>
            {it.body ? <> — {it.body}</> : null}
          </span>
        </li>
      ))}
    </ol>
  );
}

function Figure({ f, tone }: { f: DeckFigure; tone: Tone }) {
  switch (f.kind) {
    case "svg":
      return (
        <>
          <FigureTitle>{FIGURE_TITLES[f.id]}</FigureTitle>
          <div
            style={
              {
                "--fig-accent": tone.main,
                "--fig-tint": tone.tint,
              } as React.CSSProperties
            }
          >
            <LightFigure id={f.id} />
          </div>
        </>
      );
    case "shot":
      return (
        <figure className="flex flex-col gap-1.5">
          <img
            src={f.shot.src}
            alt={f.shot.alt}
            className="block h-auto w-full rounded border border-slate-200"
          />
          {f.shot.caption ? (
            <figcaption className="text-[10.5px] leading-snug break-keep text-slate-500">
              {f.shot.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    case "flow":
      return (
        <>
          <FigureTitle>{f.flow.title}</FigureTitle>
          <Numbered
            tone={tone}
            items={f.flow.steps.map((s) => ({ head: s.label, body: s.sub }))}
          />
        </>
      );
    case "steps":
      return (
        <>
          <FigureTitle>{f.title}</FigureTitle>
          <Numbered
            tone={tone}
            items={f.steps.map((s) => ({ head: s.who, body: s.text }))}
          />
        </>
      );
    case "compare":
      return (
        <div className="flex flex-col gap-3">
          {[
            { side: f.compare.before, after: false },
            { side: f.compare.after, after: true },
          ].map(({ side, after }) => (
            <div key={side.title}>
              <FigureTitle>
                <span style={after ? { color: tone.main } : undefined}>
                  {side.title}
                </span>
              </FigureTitle>
              <ul className="-mt-1 flex flex-col gap-1 text-[11.5px] leading-snug break-keep text-slate-700">
                {side.items.map((t) => (
                  <li key={t} className="flex gap-1.5">
                    <span className="text-slate-400">{after ? "→" : "·"}</span>
                    <span className={after ? "text-slate-900" : undefined}>
                      {t}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case "tiles":
      return (
        <>
          <FigureTitle>한 장 통째로 → 화면에 걸친 타일만</FigureTitle>
          <div className="grid grid-cols-2 gap-3">
            {[
              { tiled: false, label: "원본 이미지 한 장" },
              { tiled: true, label: "256px XYZ 타일" },
            ].map((x) => (
              <figure
                key={x.label}
                className="flex flex-col items-center gap-1"
              >
                <TileGrid tiled={x.tiled} className="h-[120px] w-auto" />
                <figcaption className="text-center text-[10.5px] text-slate-600">
                  {x.label}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-1.5 text-[10px] text-slate-400">
            흰 사각형이 화면 영역입니다. 칸 수는 설명용입니다.
          </p>
        </>
      );
  }
}

export function ProjectSlide({ p, total }: { p: DeckProject; total: number }) {
  const tone = TONES[p.groupId] ?? BASE;
  // 수치 카드에 담기지 않은 결과(수치가 없는 사례는 결과 전부)
  const results = p.outcomes;
  const chars = [...p.problem, ...p.actions, ...results].join("").length;
  const size = chars < 200 ? 13.5 : chars < 340 ? 13 : 12.5;
  const meta = [
    p.groupCount > 1 ? `${p.groupPos}/${p.groupCount}` : null,
    p.focus,
    withDuration(p.period),
  ].filter(Boolean);

  return (
    <Frame
      no={p.no}
      total={total}
      tone={tone}
      footer={
        <span>
          {p.stack.join(" · ")} ·{" "}
          <a
            href={`${PROFILE.site}/slides/${p.id}`}
            className="font-mono"
            style={{ color: tone.main }}
          >
            자세히 {SITE}/slides/{p.id}
          </a>
        </span>
      }
    >
      <p className="text-[12px]">
        <b style={{ color: tone.main }}>{p.group}</b>
        <span className="text-slate-500"> · {meta.join(" · ")}</span>
      </p>
      <h2 className="mt-1.5 text-[24px] leading-[1.3] font-bold tracking-tight break-keep text-slate-900">
        {p.title}
      </h2>
      <p className="mt-1 text-[13px] leading-[1.55] break-keep text-slate-600">
        {p.summary}
      </p>

      {p.metrics.length ? (
        <div className="mt-4">
          <MetricRow items={p.metrics} tone={tone} />
        </div>
      ) : null}

      <div className="mt-4 flex min-h-0 flex-1 gap-8 border-t border-slate-200 pt-3.5">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <Part label="문제" items={p.problem} size={size} tone={tone} />
          <Part label="해결" items={p.actions} size={size} tone={tone} />
          {results.length ? (
            <Part label="결과" items={results} size={size} tone={tone} strong />
          ) : null}
        </div>
        {p.figure ? (
          <div className="w-[330px] shrink-0 border-l border-slate-200 pl-6">
            <Figure f={p.figure} tone={tone} />
          </div>
        ) : null}
      </div>
    </Frame>
  );
}

/* ───────── 마지막 장 — 커뮤니티 운영 · 대표 토이 프로젝트 · 링크 ───────── */

export function ExtrasSlide({ deck }: { deck: Deck }) {
  const tone = BASE;
  const links = [
    {
      label: "GitHub",
      href: PROFILE.github,
      icon: <GithubIcon className="size-4" />,
    },
    { label: "기술 블로그", href: PROFILE.blog, icon: null },
  ];
  return (
    <Frame
      no={deck.total}
      total={deck.total}
      tone={tone}
      footer={
        <span>
          프로젝트별 상세 슬라이드와 인터랙션 기록 ·{" "}
          <a
            href={PROFILE.site}
            className="font-mono"
            style={{ color: tone.main }}
          >
            {SITE}
          </a>
        </span>
      }
    >
      <h2 className="text-[24px] leading-[1.3] font-bold tracking-tight text-slate-900">
        기타 활동
      </h2>
      <div className="mt-4 grid min-h-0 flex-1 grid-cols-[300px_minmax(0,1fr)] gap-10">
        <section>
          <Heading tone={tone}>커뮤니티 운영</Heading>
          <ul className="flex flex-col">
            {COMMUNITY.map((c) => (
              <li key={c.name} className="border-t border-slate-200 py-2.5">
                <div className="flex items-center gap-2.5">
                  {c.icon ? (
                    <img
                      src={c.icon.src}
                      alt=""
                      className="size-7 shrink-0 rounded-md border border-slate-200 object-contain"
                    />
                  ) : null}
                  <div className="min-w-0">
                    <p className="text-[12.5px] leading-snug font-bold break-keep text-slate-900">
                      {c.name}
                    </p>
                    <p className="font-mono text-[10px] text-slate-500">
                      {withDuration(c.period)}
                    </p>
                  </div>
                </div>
                <p className="mt-1 text-[11px] leading-[1.55] break-keep text-slate-600">
                  {c.points[0]}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex min-w-0 flex-col">
          <section>
            <Heading tone={tone} aside={<span>feat. 바이브코딩</span>}>
              토이 프로젝트
            </Heading>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-slate-200 pt-3">
              {deck.toys.map((t) => (
                <li key={t.path} className="flex gap-3">
                  {t.thumbnail ? (
                    <img
                      src={t.thumbnail}
                      alt=""
                      className="size-16 shrink-0 rounded-lg border border-slate-200 object-cover"
                    />
                  ) : null}
                  <div className="min-w-0">
                    <p className="text-[13px] leading-snug font-bold text-slate-900">
                      {t.title}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-[1.5] break-keep text-slate-600">
                      {t.summary}
                    </p>
                    <a
                      href={`${PROFILE.services}${t.path}`}
                      className="mt-0.5 block font-mono text-[10px] leading-snug break-all"
                      style={{ color: tone.main }}
                    >
                      {host(PROFILE.services)}
                      {t.path}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-auto">
            <Heading tone={tone}>링크</Heading>
            <ul className="flex flex-col border-t border-slate-200 pt-2">
              {links.map((l) => (
                <li
                  key={l.href}
                  className="grid grid-cols-[90px_minmax(0,1fr)] items-center gap-2 py-1 text-[12.5px]"
                >
                  <span className="flex items-center gap-1.5 font-semibold text-slate-900">
                    {l.icon}
                    {l.label}
                  </span>
                  <a
                    href={l.href}
                    className="font-mono"
                    style={{ color: tone.main }}
                  >
                    {host(l.href)}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </Frame>
  );
}
