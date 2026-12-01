"use client";

import {
  ChevronLeft,
  ChevronRight,
  FileDown,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SLIDE_H, SLIDE_W } from "./SlideFrame";

/** PPT처럼 한 장씩 넘겨 보는 16:9 슬라이드. 각 장은 SLIDE_W×SLIDE_H로 그린 뒤 화면 크기에 맞춰 통째로 줄인다. ← → 키·버튼·단계 칩으로 이동하고 전체 화면으로 볼 수 있다. */
export default function SlideDeck({
  slides,
  labels,
  printHref,
  focusOnMount,
}: {
  slides: React.ReactNode[];
  labels: string[];
  /** 인쇄(PDF 저장)용 페이지 주소 — 있으면 전체 화면 버튼 옆에 아이콘 버튼을 둔다 */
  printHref?: string;
  /** 처음 그려질 때 슬라이드에 포커스를 줘 바로 ← → 키로 넘기게 한다(아코디언을 펼친 직후) */
  focusOnMount?: boolean;
}) {
  const [i, setI] = useState(0);
  const [scale, setScale] = useState(1);
  const [full, setFull] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const n = slides.length;
  const go = (to: number) => setI(Math.max(0, Math.min(n - 1, to)));

  // 아코디언은 펼칠 때 이 덱을 처음 그린다 — 포커스가 펼치기 버튼에 남아 방향키가 먹지 않던 문제.
  // 스크롤은 아코디언이 맡으므로 포커스만 옮긴다.
  useEffect(() => {
    if (focusOnMount) rootRef.current?.focus({ preventScroll: true });
  }, [focusOnMount]);

  // 무대(16:9 상자) 크기에 맞춰 배율 계산 — 전체 화면에서는 높이도 함께 본다
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      setScale(Math.min(width / SLIDE_W, height / SLIDE_H));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const onChange = () =>
      setFull(document.fullscreenElement === rootRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFull = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void rootRef.current?.requestFullscreen?.();
  };

  return (
    <div
      ref={rootRef}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(i + 1);
        if (e.key === "ArrowLeft") go(i - 1);
      }}
      data-keep-dark={full || undefined}
      className={`flex flex-col gap-3 outline-none ${full ? "justify-center bg-gray-950 p-6" : ""}`}
      aria-roledescription="슬라이드"
    >
      <div
        ref={stageRef}
        className={`relative flex w-full items-center justify-center overflow-hidden ${
          full ? "min-h-0 flex-1" : "aspect-video"
        }`}
      >
        <div
          className="relative shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#f4f7fc]"
          style={{ width: SLIDE_W * scale, height: SLIDE_H * scale }}
        >
          <div
            className="absolute top-0 left-0 origin-top-left"
            style={{
              width: SLIDE_W,
              height: SLIDE_H,
              transform: `scale(${scale})`,
            }}
          >
            {slides.map((s, k) => (
              <div
                key={k}
                aria-hidden={k !== i}
                // 보이지 않는 슬라이드 안의 링크·버튼에 포커스가 가지 않게
                inert={k !== i}
                className={`absolute inset-0 transition-opacity duration-300 ${
                  k === i ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => go(i - 1)}
          disabled={i === 0}
          aria-label="이전 슬라이드"
          className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-colors hover:border-white/30 hover:text-white disabled:opacity-25"
        >
          <ChevronLeft className="size-4" />
        </button>
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {labels.map((l, k) => (
            <button
              key={l + k}
              type="button"
              onClick={() => go(k)}
              aria-label={`${k + 1}번 슬라이드: ${l}`}
              aria-current={k === i}
              className={`rounded-full px-2.5 py-1 text-[11px] transition-colors ${
                k === i
                  ? "bg-white text-gray-950"
                  : "text-gray-500 hover:text-white"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="flex shrink-0 gap-1.5">
          {printHref && !full ? (
            <a
              href={printHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="인쇄용 슬라이드 열기 (PDF로 저장)"
              title="인쇄용 슬라이드 (PDF로 저장)"
              className="flex size-8 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-colors hover:border-white/30 hover:text-white"
            >
              <FileDown className="size-3.5" />
            </a>
          ) : null}
          <button
            type="button"
            title={full ? "전체 화면 끝내기" : "전체 화면으로 보기"}
            onClick={toggleFull}
            aria-label={full ? "전체 화면 끝내기" : "전체 화면으로 보기"}
            className="flex size-8 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-colors hover:border-white/30 hover:text-white"
          >
            {full ? (
              <Minimize2 className="size-3.5" />
            ) : (
              <Maximize2 className="size-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => go(i + 1)}
            disabled={i === n - 1}
            aria-label="다음 슬라이드"
            className="flex size-8 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-colors hover:border-white/30 hover:text-white disabled:opacity-25"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
