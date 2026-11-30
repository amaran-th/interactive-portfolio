import { Mail } from "lucide-react";
import { PROFILE } from "./data";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-white/5">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-10 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono">
          {PROFILE.handle}. · {PROFILE.name}
        </span>
        <div className="flex flex-wrap gap-4">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 hover:text-white"
          >
            <Mail className="size-4" /> {PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}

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
