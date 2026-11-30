"use client";

import { useEffect, useState } from "react";

export type Anchor = { id: string; label: string };

/**
 * 섹션 제목 아래 하위 앵커 목록(lg 이상) — 화면 위쪽 35% 선을 지난 마지막 앵커를 지금 보는 곳으로 표시한다.
 * 일반 `<a href="#…">`라 이동하면 hashchange가 일어난다.
 */
export default function SectionAnchors({ items }: { items: Anchor[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  return (
    <ol className="mt-6 hidden flex-col border-l border-white/10 lg:flex">
      {items.map((a) => (
        <li key={a.id}>
          <a
            href={`#${a.id}`}
            aria-current={active === a.id ? "location" : undefined}
            className={`-ml-px block border-l-2 py-1.5 pl-3 text-sm break-keep transition-colors ${
              active === a.id
                ? "border-(--sea) font-semibold text-white"
                : "border-transparent text-gray-500 hover:text-white"
            }`}
          >
            {a.label}
          </a>
        </li>
      ))}
    </ol>
  );
}
