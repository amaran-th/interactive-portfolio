"use client";

import { useEffect, useRef, useState } from "react";

const W = 960;
const H = 540;

/**
 * 960×540 장을 화면 폭에 맞춰 통째로 줄여 보여 준다(넓으면 원래 크기).
 * 인쇄할 때는 `/pdf`의 print 스타일이 크기·변형을 원래대로 되돌려 한 쪽에 한 장씩 나온다.
 */
export default function FitSlide({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) =>
      setScale(Math.min(1, entry.contentRect.width / W)),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-fit
      className="relative w-full overflow-hidden rounded-lg shadow-[0_20px_50px_-20px_rgba(0,40,50,0.6)]"
      style={{ height: H * scale }}
    >
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{ width: W, height: H, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}
