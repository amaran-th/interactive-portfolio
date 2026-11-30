/* eslint-disable @next/next/no-img-element -- 인쇄용 고정 크기 장이라 이미지를 그대로 쓴다 */
import { Check } from "lucide-react";
import { COMMUNITY, CORE_SKILLS, PROFILE, SKILLS, TIMELINE } from "../data";
import type { Shot } from "../data";
import type { Deck, DeckMetric, DeckProject } from "./build";

/**
 * PDF 포트폴리오 한 장 — 960×540 고정. 메인 사이트처럼 터콰이즈 물빛 위에 투명한 카드를 얹는다.
 * 인쇄(PDF)에 그대로 나오도록 애니메이션·backdrop-filter 없이 그라디언트로만 그린다.
 * 넘침 검사는 `data-deck-body`(본문 영역) 기준.
 */

const SEA =
  "linear-gradient(168deg, #11a3b8 0%, #0b93aa 30%, #08829b 62%, #066c84 100%)";
const SAND = "#ffe6b0";
const SITE = PROFILE.site.replace(/^https?:\/\//, "");

const card =
  "rounded-xl border border-white/20 bg-[rgba(2,52,64,0.42)] [box-shadow:inset_0_1px_0_rgba(255,255,255,0.12)]";

/** 수면에서 내려오는 고정 빛줄기 */
const RAYS = [
  { left: "6%", w: 90, h: 420, a: 16 },
  { left: "24%", w: 140, h: 520, a: 10 },
  { left: "47%", w: 70, h: 380, a: 6 },
  { left: "66%", w: 160, h: 560, a: 2 },
  { left: "86%", w: 100, h: 460, a: -5 },
];

function Frame({
  no,
  total,
  footer,
  children,
}: {
  no: number;
  total: number;
  footer?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div
      data-deck-slide
      className="relative flex h-[540px] w-[960px] flex-col overflow-hidden font-sans text-white [text-shadow:0_1px_2px_rgba(0,50,62,0.4)]"
      style={{ background: SEA }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-x-0 top-0 h-40"
          style={{
            background:
              "radial-gradient(55% 80px at 22% 0, rgba(235,255,255,0.24), transparent), radial-gradient(40% 70px at 72% 0, rgba(225,255,255,0.18), transparent)",
          }}
        />
        {RAYS.map((r) => (
          <div
            key={r.left}
            className="absolute -top-8 origin-top"
            style={{
              left: r.left,
              width: r.w,
              height: r.h,
              transform: `rotate(${r.a}deg)`,
              background:
                "linear-gradient(180deg, rgba(240,255,255,0.14), rgba(220,255,255,0.04) 50%, transparent)",
              maskImage:
                "linear-gradient(90deg, transparent, #000 35%, #000 65%, transparent)",
            }}
          />
        ))}
      </div>
      <div className="relative flex min-h-0 flex-1 flex-col px-12 pt-8 pb-6">
        <div data-deck-body className="flex min-h-0 flex-1 flex-col">
          {children}
        </div>
        <div className="mt-3 flex shrink-0 items-end justify-between gap-6 text-[11px] text-white/90">
          <div className="min-w-0">{footer}</div>
          <span className="shrink-0 font-mono">
            {String(no).padStart(2, "0")} / {total}
          </span>
        </div>
      </div>
    </div>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 text-[12px] font-bold text-[#b6f4f7]">{children}</p>
  );
}

function Bullets({ items, size = 12.5 }: { items: string[]; size?: number }) {
  return (
    <ul
      className="flex flex-col gap-1.5 leading-[1.55] break-keep text-white/90"
      style={{ fontSize: size }}
    >
      {items.map((t) => (
        <li key={t} className="flex gap-2">
          <span className="mt-[0.6em] size-1 shrink-0 rounded-full bg-[#b6f4f7]" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function Chips({
  items,
  core,
  small,
}: {
  items: string[];
  core?: Set<string>;
  /** 1장 보유 기술처럼 칩이 많을 때 */
  small?: boolean;
}) {
  return (
    <div className={`flex flex-wrap ${small ? "gap-[3px]" : "gap-1"}`}>
      {items.map((s) => (
        <span
          key={s}
          className={`rounded-full border py-px leading-[1.6] ${small ? "px-1.5 text-[10px]" : "px-2 text-[10.5px]"} ${
            core?.has(s)
              ? "border-white/60 bg-white/25 font-semibold text-white"
              : "border-white/25 bg-white/8 text-white/90"
          }`}
        >
          {s}
        </span>
      ))}
    </div>
  );
}

/* ───────── 1장 — 자기소개 · 기본 이력 · 보유 기술 ───────── */

/** 경력·수상만 최신순 — 학력·교육·자격은 위 4칸에 있다 */
const CAREER_LINES = TIMELINE.filter(
  (t) => t.kind === "work" || t.kind === "award",
).sort((a, b) => b.date.slice(0, 7).localeCompare(a.date.slice(0, 7)));

export function IntroSlide({ deck }: { deck: Deck }) {
  return (
    <Frame
      no={1}
      total={deck.total}
      footer={
        <span className="font-mono">
          {PROFILE.email} · {PROFILE.github.replace(/^https?:\/\//, "")} ·{" "}
          {PROFILE.blog.replace(/^https?:\/\//, "")} ·{" "}
          <a href={PROFILE.site}>{SITE}</a>
        </span>
      }
    >
      <div className="flex gap-8">
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[12px] font-semibold text-[#b6f4f7]">
            {PROFILE.handle}.
          </p>
          <p className="mt-2 text-[14px] font-medium text-white/90">
            {PROFILE.name} · {PROFILE.role}
          </p>
          <h1 className="mt-1 text-[32px] leading-[1.2] font-bold tracking-tight break-keep whitespace-pre-line">
            {PROFILE.headline}
          </h1>
          <p className="mt-3 text-[13px] leading-[1.65] break-keep text-white/90">
            {PROFILE.intro}
          </p>
        </div>
        <dl className="grid w-[330px] shrink-0 grid-cols-2 gap-2 self-start">
          {PROFILE.facts.map((f) => (
            <div key={f.label} className={`${card} px-3 py-2`}>
              <dt className="text-[10.5px] text-white/85">{f.label}</dt>
              <dd className="mt-0.5 text-[12.5px] leading-snug font-semibold break-keep">
                {f.value}
              </dd>
              <dd className="text-[10.5px] text-white/85">{f.note}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-4 grid min-h-0 flex-1 grid-cols-2 gap-3">
        <section className={`${card} px-4 py-3.5`}>
          <Heading>경력 · 수상</Heading>
          <ul className="flex flex-col gap-1 text-[11.5px] leading-snug">
            {CAREER_LINES.map((t) => (
              <li key={t.date + t.title} className="flex gap-3">
                <span className="w-[82px] shrink-0 font-mono text-[10.5px] whitespace-nowrap text-white/85">
                  {t.date}
                </span>
                <span className="min-w-0 break-keep">
                  {t.title}
                  <span className="text-white/80"> · {t.org}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section className={`${card} px-4 py-3.5`}>
          <Heading>보유 기술</Heading>
          <div className="flex flex-col gap-1.5">
            {SKILLS.map((s) => (
              <div key={s.group} className="flex gap-3">
                <span className="w-[58px] shrink-0 pt-0.5 font-mono text-[10px] text-white/85 uppercase">
                  {s.group}
                </span>
                <Chips items={s.items} core={CORE_SKILLS} small />
              </div>
            ))}
          </div>
        </section>
      </div>
    </Frame>
  );
}

/* ───────── 2~11장 — 실무 사례(성과 위주) ───────── */

function MetricCard({ m, big }: { m: DeckMetric; big?: boolean }) {
  return (
    <div className={`${card} flex flex-col px-4 py-3`}>
      {m.kicker ? (
        <span className="mb-0.5 text-[10.5px] font-semibold text-[#b6f4f7]">
          {m.kicker}
        </span>
      ) : null}
      <span className="text-[12.5px] leading-snug break-keep text-white/90">
        {m.label}
      </span>
      <span className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-1.5">
        {m.before ? (
          <>
            <span className="text-[16px] text-white/85">{m.before}</span>
            <span className="text-[14px] text-white/85">→</span>
          </>
        ) : null}
        <span
          className={`font-bold tracking-tight ${big ? "text-[38px]" : "text-[28px]"}`}
          style={{ color: SAND }}
        >
          {m.after}
        </span>
      </span>
      {m.note ? (
        <span className="mt-0.5 text-[11px] leading-snug break-keep text-white/90">
          {m.note}
        </span>
      ) : null}
    </div>
  );
}

function OutcomeCard({ text, big }: { text: string; big?: boolean }) {
  return (
    <div className={`${card} flex items-start gap-2.5 px-4 py-3.5`}>
      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#ffe6b0] text-[#06718a]">
        <Check className="size-3.5" strokeWidth={3} />
      </span>
      <span
        className={`leading-snug font-semibold break-keep ${big ? "text-[17px]" : "text-[14.5px]"}`}
      >
        {text}
      </span>
    </div>
  );
}

/** 실제 화면 캡처 — 흰 바탕 위에 원본 비율 그대로 */
function Capture({ shot }: { shot: Shot }) {
  return (
    <figure className="flex min-h-0 flex-col gap-1.5">
      <div className="overflow-hidden rounded-lg border border-white/50 bg-white [box-shadow:0_8px_24px_-10px_rgba(0,40,50,0.6)]">
        <img src={shot.src} alt={shot.alt} className="block h-auto w-full" />
      </div>
      {shot.caption ? (
        <figcaption className="text-[11px] leading-snug break-keep text-white/90">
          {shot.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function ProjectSlide({ p, total }: { p: DeckProject; total: number }) {
  // 수치가 있으면 수치 카드, 없으면 결과 문장을 카드로 — 카드가 1장뿐이면 왼쪽 열에 크게 둔다
  const cards = p.metrics.length
    ? p.metrics.map((m) => <MetricCard key={m.label} m={m} />)
    : p.outcomes.map((o) => <OutcomeCard key={o} text={o} />);
  const rest = p.metrics.length ? p.outcomes : [];
  const single = cards.length <= 1;
  // 글이 적은 장은 본문을 키워 빈 곳을 줄인다
  const chars = [...p.problem, ...p.actions, ...rest].join("").length;
  const size = p.shot ? 13 : chars < 200 ? 15 : chars < 340 ? 14 : 13;
  const capture = p.shot ? <Capture shot={p.shot} /> : null;

  const problem = (
    <section>
      <Heading>문제</Heading>
      <Bullets items={p.problem} size={size} />
    </section>
  );
  const actions = (
    <section>
      <Heading>한 일</Heading>
      <Bullets items={p.actions} size={size} />
    </section>
  );
  const results = rest.length ? (
    <section>
      <Heading>결과</Heading>
      <Bullets items={rest} size={size} />
    </section>
  ) : null;

  return (
    <Frame
      no={p.no}
      total={total}
      footer={
        <div className="flex items-center gap-3">
          <Chips items={p.stack} />
          <a
            href={`${PROFILE.site}/slides/${p.id}`}
            className="shrink-0 font-mono text-white/90"
          >
            자세히 · {SITE}/slides/{p.id}
          </a>
        </div>
      }
    >
      <div className="flex items-center justify-between gap-4 text-[12px]">
        <span className="text-white/85">
          <span
            className="mr-2 font-mono text-[13px] font-bold"
            style={{ color: SAND }}
          >
            {String(p.no).padStart(2, "0")}
          </span>
          {p.group}
          {p.period ? (
            <span className="font-mono text-white/85"> · {p.period}</span>
          ) : null}
        </span>
        <span className="rounded-full border border-white/40 bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold">
          {p.focus}
        </span>
      </div>
      <h2 className="mt-2 text-[26px] leading-[1.3] font-bold tracking-tight break-keep">
        {p.title}
      </h2>
      <p className="mt-1.5 text-[14px] leading-[1.6] break-keep text-white/90">
        {p.summary}
      </p>

      {single ? (
        <div className="mt-4 grid min-h-0 flex-1 grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-6">
          <div className="flex flex-col gap-4">
            {p.metrics.length ? (
              <MetricCard m={p.metrics[0]} big />
            ) : p.outcomes[0] ? (
              <OutcomeCard text={p.outcomes[0]} big />
            ) : null}
            {capture ?? problem}
          </div>
          <div className="flex flex-col gap-4">
            {capture ? problem : null}
            {actions}
            {results}
          </div>
        </div>
      ) : (
        <>
          <div
            className="mt-4 grid gap-3"
            style={{
              gridTemplateColumns: `repeat(${cards.length}, minmax(0, 1fr))`,
            }}
          >
            {cards}
          </div>
          {capture ? (
            <div className="mt-4 grid min-h-0 flex-1 grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-6">
              {capture}
              <div className="flex flex-col gap-3">
                {problem}
                {actions}
                {results}
              </div>
            </div>
          ) : (
            <div className="mt-4 grid min-h-0 flex-1 grid-cols-2 gap-6">
              <div className="flex flex-col gap-3">
                {problem}
                {results}
              </div>
              {actions}
            </div>
          )}
        </>
      )}
    </Frame>
  );
}

/* ───────── 마지막 장 — 커뮤니티 운영 · 토이 프로젝트 ───────── */

export function ExtrasSlide({ deck }: { deck: Deck }) {
  return (
    <Frame
      no={deck.total}
      total={deck.total}
      footer={
        <span>
          프로젝트별 상세 슬라이드와 인터랙션 기록 ·{" "}
          <a href={PROFILE.site} className="font-mono">
            {SITE}
          </a>
        </span>
      }
    >
      <div className="flex items-baseline gap-3">
        <span
          className="font-mono text-[13px] font-bold"
          style={{ color: SAND }}
        >
          {String(deck.total).padStart(2, "0")}
        </span>
        <h2 className="text-[24px] font-bold tracking-tight">기타 활동</h2>
      </div>
      <div className="mt-4 grid min-h-0 flex-1 grid-cols-[300px_minmax(0,1fr)] gap-5">
        <section className="flex flex-col">
          <Heading>커뮤니티 운영</Heading>
          <div className="flex flex-col gap-2">
            {COMMUNITY.map((c) => (
              <div key={c.name} className={`${card} px-3.5 py-2.5`}>
                <div className="flex items-center gap-2.5">
                  {c.icon ? (
                    <img
                      src={c.icon.src}
                      alt=""
                      className="size-7 shrink-0 rounded-md bg-white object-contain"
                    />
                  ) : null}
                  <div className="min-w-0">
                    <p className="text-[12.5px] leading-snug font-semibold break-keep">
                      {c.name}
                    </p>
                    <p className="font-mono text-[10px] text-white/85">
                      {c.period}
                    </p>
                  </div>
                </div>
                <p className="mt-1.5 text-[11px] leading-[1.55] break-keep text-white/90">
                  {c.points[0]}
                </p>
              </div>
            ))}
          </div>
        </section>
        <section className="flex min-w-0 flex-col">
          <Heading>토이 프로젝트 · feat. 바이브코딩</Heading>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-2">
            {deck.toys.map((t) => (
              <li key={t.path} className="flex gap-2.5">
                {t.thumbnail ? (
                  <img
                    src={t.thumbnail}
                    alt=""
                    className="size-12 shrink-0 rounded-lg border border-white/40 object-cover"
                  />
                ) : null}
                <div className="min-w-0">
                  <p className="text-[12px] leading-snug font-semibold">
                    {t.title}
                  </p>
                  <p className="text-[10.5px] leading-[1.5] break-keep text-white/85">
                    {t.summary}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Frame>
  );
}
