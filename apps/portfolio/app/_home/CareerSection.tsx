import { ScanSearch } from "lucide-react";
import { COMMUNITY, CORE_SKILLS, PROFILE, SKILLS, TIMELINE } from "./data";
import { withDuration } from "./period";
import { Chip, Section, SectionTitle } from "./ui";
import VideoToggle from "./VideoToggle";

const KIND = {
  work: { label: "경력", dot: "bg-sky-400" },
  edu: { label: "교육", dot: "bg-violet-400" },
  award: { label: "수상", dot: "bg-amber-300" },
  cert: { label: "자격증/어학", dot: "bg-emerald-400" },
} as const;

/** 타임라인 — 시작 시점 기준 최신순 */
const TIMELINE_DESC = [...TIMELINE].sort((a, b) =>
  b.date.slice(0, 7).localeCompare(a.date.slice(0, 7)),
);

/** 왼쪽 제목 아래 하위 앵커 */
const ANCHORS = [
  { id: "career-timeline", label: "타임라인" },
  { id: "skills", label: "보유 기술" },
  { id: "community", label: "커뮤니티 운영 경험" },
];

/**
 * 메인의 이력 섹션 — 핵심 이력 4칸 + 2열(타임라인 | 보유 기술·커뮤니티 운영 경험).
 * 타임라인의 `ref`는 같은 페이지의 프로젝트 앵커라 `<a href="#…">`로 이동한다(hashchange로 슬라이드가 열린다).
 */
export default function CareerSection() {
  return (
    <Section
      id="career"
      eyebrow="Career"
      title="이력"
      desc="경력·교육·수상·자격과 보유 기술, 커뮤니티 운영 경험"
      anchors={ANCHORS}
    >
      <dl className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {PROFILE.facts.map((f) => (
          <div
            key={f.label}
            className="rounded-xl border border-white/10 glass p-4"
          >
            <dt className="text-xs text-gray-500">{f.label}</dt>
            <dd className="mt-1 text-sm font-medium break-keep">{f.value}</dd>
            <dd className="text-xs text-gray-500">{f.note}</dd>
          </div>
        ))}
      </dl>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <section>
          <SectionTitle sub id="career-timeline" title="타임라인" />
          <div className="mb-5 flex flex-wrap gap-4 text-xs text-gray-400">
            {Object.values(KIND).map((k) => (
              <span key={k.label} className="inline-flex items-center gap-1.5">
                <span className={`size-2 rounded-full ${k.dot}`} />
                {k.label}
              </span>
            ))}
          </div>
          <ol className="relative ml-1 border-l border-white/10 pl-6">
            {TIMELINE_DESC.map((t) => (
              <li key={t.date + t.title} className="relative pb-4 last:pb-0">
                <span
                  className={`absolute top-1.5 -left-[29px] size-2.5 rounded-full ring-4 ring-gray-950 ${KIND[t.kind].dot}`}
                />
                <p className="font-mono text-[11px] text-gray-500">
                  {withDuration(t.date)}
                </p>
                <p className="text-sm font-medium break-keep">
                  {t.title}
                  {t.ref ? (
                    <a
                      href={`#${t.ref}`}
                      aria-label={`${t.title} — 프로젝트 자세히 보기`}
                      title="프로젝트 자세히 보기"
                      className="ml-2 inline-flex size-6 items-center justify-center rounded-full border border-white/25 bg-white/10 align-middle text-white transition-colors hover:border-white/60 hover:bg-white/25"
                    >
                      <ScanSearch className="size-3.5" />
                    </a>
                  ) : null}
                </p>
                <p className="text-xs break-keep text-gray-500">
                  {t.org}
                  {t.note ? (
                    <span className="text-gray-400"> · {t.note}</span>
                  ) : null}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <div className="flex flex-col gap-12">
          <section>
            <SectionTitle
              sub
              id="skills"
              title="보유 기술"
              action={
                <span className="inline-flex items-center gap-1.5 text-xs text-gray-400">
                  <span className="size-2 rounded-full bg-sky-300" />
                  주력 기술
                </span>
              }
            />
            <div className="flex flex-col gap-4">
              {SKILLS.map((s) => (
                <div key={s.group}>
                  <p className="mb-2 font-mono text-xs tracking-widest text-gray-500 uppercase">
                    {s.group}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {[...s.items]
                      .sort(
                        (a, b) =>
                          Number(CORE_SKILLS.has(b)) -
                          Number(CORE_SKILLS.has(a)),
                      )
                      .map((i) => (
                        <Chip key={i} strong={CORE_SKILLS.has(i)}>
                          {i}
                        </Chip>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle sub id="community" title="커뮤니티 운영 경험" />
            <ul className="flex flex-col gap-3">
              {COMMUNITY.map((c) => (
                <li
                  key={c.name}
                  className="rounded-xl border border-white/10 glass p-4"
                >
                  <div className="flex items-center gap-3">
                    {c.icon ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={c.icon.src}
                        alt={c.icon.alt}
                        className="size-10 shrink-0 rounded-lg bg-white object-contain"
                      />
                    ) : null}
                    <p className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                      <span className="text-sm font-semibold break-keep">
                        {c.name}
                      </span>
                      <span className="font-mono text-xs text-gray-500 sm:shrink-0">
                        {withDuration(c.period)}
                      </span>
                    </p>
                  </div>
                  {c.about ? (
                    <p className="mt-3 text-xs leading-relaxed break-keep text-gray-500">
                      {c.about}
                    </p>
                  ) : null}
                  <ul className="mt-2 flex list-disc flex-col gap-1 pl-4 text-sm leading-relaxed break-keep text-gray-400 marker:text-gray-600">
                    {c.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  {c.video ? (
                    <VideoToggle id={c.video.id} title={c.video.title} />
                  ) : null}
                  {c.links?.length || c.series ? (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      {c.links?.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-white/10 px-2 py-1 text-xs text-gray-300 transition-colors hover:border-white/25 hover:text-white"
                        >
                          {l.label}
                          <span aria-hidden>↗</span>
                        </a>
                      ))}
                      {c.series ? (
                        <div
                          role="group"
                          aria-label={c.series.label}
                          className="inline-flex divide-x divide-white/10 overflow-hidden rounded-md border border-white/10 text-xs"
                        >
                          <span className="px-2 py-1 text-gray-500">
                            {c.series.label}
                          </span>
                          {c.series.links.map((l) => (
                            <a
                              key={l.href}
                              href={l.href}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${c.series!.label} ${l.label}`}
                              className="min-w-7 px-2 py-1 text-center font-mono text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
                            >
                              {l.label}
                            </a>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </Section>
  );
}
