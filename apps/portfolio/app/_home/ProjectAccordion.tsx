"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * 프로젝트 한 줄 — 누르면 슬라이드가 펼쳐진다.
 * 주소의 해시가 `#p-<id>`면(대표 수치 카드에서 들어온 경우) 열고 그 위치로 스크롤한다.
 */
export default function ProjectAccordion({
  id,
  title,
  tag,
  meta,
  thumb,
  children,
}: {
  id: string;
  title: string;
  /** 제목 앞 칩 — 실무 성과의 핵심 성격 */
  tag?: string;
  meta: React.ReactNode;
  thumb?: React.ReactNode;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const anchor = `p-${id}`;

  useEffect(() => {
    const sync = () => {
      if (window.location.hash === `#${anchor}`) {
        setOpen(true);
        requestAnimationFrame(() =>
          ref.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
        );
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [anchor]);

  return (
    <div
      id={anchor}
      ref={ref}
      className="glass scroll-mt-8 overflow-hidden rounded-xl border border-white/10"
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-white/4"
      >
        {thumb}
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {tag ? <FocusChip label={tag} /> : null}
            <span className="font-semibold break-keep">{title}</span>
          </span>
          <span className="mt-0.5 block text-xs break-keep text-gray-500">
            {meta}
          </span>
        </span>
        <span className="hidden shrink-0 text-xs text-gray-500 sm:inline">
          {open ? "접기" : "슬라이드 보기"}
        </span>
        <ChevronDown
          className={`size-4 shrink-0 text-gray-500 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open ? (
        <div className="border-t border-white/10 p-3 sm:p-4">{children}</div>
      ) : null}
    </div>
  );
}

const FOCUS_TONE: Record<string, string> = {
  "AI 활용": "border-violet-400/30 bg-violet-400/10 text-violet-200",
  "성능 개선": "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  "사용성 개선": "border-sky-400/30 bg-sky-400/10 text-sky-200",
  "구조 개선": "border-amber-400/30 bg-amber-400/10 text-amber-200",
  "기능 개발": "border-pink-400/30 bg-pink-400/10 text-pink-200",
  "협업 개선": "border-orange-400/30 bg-orange-400/10 text-orange-200",
  설계: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
  "데이터 구축": "border-lime-400/30 bg-lime-400/10 text-lime-200",
};

function FocusChip({ label }: { label: string }) {
  return (
    <span
      className={`shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] leading-none font-medium ${
        FOCUS_TONE[label] ?? "border-white/15 bg-white/5 text-gray-300"
      }`}
    >
      {label}
    </span>
  );
}
