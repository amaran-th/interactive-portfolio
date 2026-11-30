import { Mail } from "lucide-react";
import { PROFILE } from "./data";
import JellyFooter from "./JellyFooter";
import SectionAnchors, { type Anchor } from "./SectionAnchors";

export function SiteFooter() {
  return (
    <JellyFooter>
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-10 text-sm text-gray-300 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono">
          {PROFILE.handle}. · {PROFILE.name}
        </span>
        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex items-center gap-1.5 hover:text-white"
        >
          <Mail className="size-4" /> {PROFILE.email}
        </a>
      </div>
    </JellyFooter>
  );
}

/**
 * 메인 섹션 — lg 이상에서는 왼쪽 칸에 큰 제목을 두고, 섹션을 지나는 동안 화면 위에 붙어 따라온다.
 * `anchors`가 있으면 제목 아래에 섹션 안 앵커 목록을 두고 지금 보는 곳을 표시한다.
 */
export function Section({
  id,
  eyebrow,
  title,
  desc,
  anchors,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  desc?: string;
  anchors?: Anchor[];
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="grid scroll-mt-8 gap-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12"
    >
      <div>
        <div className="lg:sticky lg:top-10">
          {eyebrow ? (
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-(--sea) uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="mt-1.5 text-2xl leading-tight font-bold tracking-tight break-keep lg:text-[2rem]">
            {title}
          </h2>
          {desc ? (
            <p className="mt-2 text-sm leading-relaxed break-keep text-gray-500">
              {desc}
            </p>
          ) : null}
          {anchors?.length ? <SectionAnchors items={anchors} /> : null}
        </div>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/** 섹션 안의 소제목 */
export function SectionTitle({
  id,
  title,
  desc,
  action,
  sub,
}: {
  id?: string;
  title: string;
  desc?: string;
  action?: React.ReactNode;
  /** 섹션 안의 소제목(h3) */
  sub?: boolean;
}) {
  const Heading = sub ? "h3" : "h2";
  return (
    <div
      id={id}
      className="mb-5 flex scroll-mt-8 items-end justify-between gap-4"
    >
      <div>
        <Heading
          className={`font-semibold tracking-tight ${sub ? "text-base text-gray-200" : "text-lg"}`}
        >
          {title}
        </Heading>
        {desc ? (
          <p className="mt-0.5 text-sm break-keep text-gray-500">{desc}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

export function Chip({
  children,
  strong,
}: {
  children: React.ReactNode;
  /** 주력 기술처럼 강조할 때 */
  strong?: boolean;
}) {
  return (
    <span
      className={`rounded-full border px-2.5 py-0.5 text-xs ${
        strong
          ? "border-sky-300/40 bg-sky-300/15 font-semibold text-white"
          : "border-white/10 bg-white/5 text-gray-300"
      }`}
    >
      {children}
    </span>
  );
}
