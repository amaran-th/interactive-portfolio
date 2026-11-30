"use client";

import { Maximize2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { WorkItem } from "../(portfolio)/playground/_sections/Works/Work";
import WorkModal from "../(portfolio)/playground/_sections/Works/WorkModal";

/** 토이 프로젝트 목록 — 누르면 플레이그라운드와 같은 상세 모달(서비스 iframe)로 연다 */
export default function ToyGrid({
  works,
  summaries,
}: {
  works: WorkItem[];
  summaries: Record<string, string>;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [open, setOpen] = useState(false);

  const openAt = (index: number) => {
    setSelected(index);
    // 마운트 뒤 다음 프레임에 열어야 페이드인 전환이 보인다
    requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
  };
  const close = () => {
    setOpen(false);
    setTimeout(() => setSelected(null), 300);
  };
  const navigate = (index: number) =>
    setSelected(((index % works.length) + works.length) % works.length);

  return (
    <>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {works.map((w, i) => (
          <li key={w.id}>
            <button
              type="button"
              onClick={() => openAt(i)}
              className="group flex h-full w-full items-center gap-3 rounded-xl border border-white/10 glass p-3 text-left transition-colors hover:border-white/25 hover:bg-white/5"
            >
              {w.thumbnail ? (
                <Image
                  src={w.thumbnail}
                  alt=""
                  width={56}
                  height={56}
                  className="size-14 shrink-0 rounded-lg border border-white/10 object-cover"
                />
              ) : null}
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 text-sm font-semibold">
                  {w.title}
                  <Maximize2 className="size-3.5 text-gray-500 group-hover:text-white" />
                </span>
                <span className="mt-0.5 line-clamp-2 text-xs leading-relaxed break-keep text-gray-400">
                  {(w.path && summaries[w.path]) ??
                    w.description.split("\n")[0]}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {selected !== null ? (
        <WorkModal
          works={works}
          selectedIndex={selected}
          onNavigate={navigate}
          isOpen={open}
          onClose={close}
        />
      ) : null}
    </>
  );
}
