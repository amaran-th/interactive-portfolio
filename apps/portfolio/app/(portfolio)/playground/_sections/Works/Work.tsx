"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export interface WorkItem {
  id: number;
  title: string;
  description: string;
  period?: string;
  platforms?: { type: "mobile" | "pc"; specialized?: boolean }[];
  skills?: { icon: string | null; name: string }[];
  thumbnail?: string;
  embedPath: string;
  path?: string;
  /** true면 플레이그라운드 목록에서 숨긴다 */
  hidden?: boolean;
}

interface WorkProps {
  items: WorkItem[];
  onItemClick: (item: WorkItem) => void;
}

const STEP_ANGLE = 28;
const RADIUS = 320;
const TILT_DEG = 12;
const DRAG_PX_PER_STEP = RADIUS * Math.sin((STEP_ANGLE * Math.PI) / 180);
const CENTER_COMPENSATION = RADIUS * Math.sin((TILT_DEG * Math.PI) / 180);
// 원근(perspective 800, translateZ RADIUS) 때문에 가운데 카드는 800/(800-RADIUS)배로
// 커 보인다. 작은 크기로 그린 뒤 늘리면 흐려지므로, 미리 그만큼 크게 그리고 줄여 둔다.
const PERSPECTIVE = 800;
const RASTER_COMP = (PERSPECTIVE - RADIUS) / PERSPECTIVE;
const WORK_THUMBNAIL_THEME = "from-[#1f2733] via-[#2d3a4d] to-[#465f80]";
// 가운데 기준 좌우로 렌더하는 칸 수. |각도| > 100° 는 어차피 그리지 않는다.
const WINDOW_HALF = 4;

const mod = (v: number, n: number) => ((v % n) + n) % n;

export default function Work({ items, onItemClick }: WorkProps) {
  // 끝없이 늘어나는 가상 위치. 실제 항목은 mod(position, n).
  const [position, setPosition] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const carouselRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef(0);
  const didDrag = useRef(false);
  const clickedIndex = useRef<number | null>(null);
  const wheelSnapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wheelDeltaAccum = useRef(0);

  const containerRotationY =
    -position * STEP_ANGLE + (dragDelta / DRAG_PX_PER_STEP) * STEP_ANGLE;

  const go = (dir: -1 | 1) => setPosition((p) => p + dir);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    const handler = (e: WheelEvent) => {
      e.preventDefault();
      const delta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      wheelDeltaAccum.current -= delta;
      setDragDelta(wheelDeltaAccum.current);
      setIsDragging(true);

      if (wheelSnapTimer.current) clearTimeout(wheelSnapTimer.current);
      wheelSnapTimer.current = setTimeout(() => {
        const steps = Math.round(-wheelDeltaAccum.current / DRAG_PX_PER_STEP);
        wheelDeltaAccum.current = 0;
        setPosition((p) => p + steps);
        setDragDelta(0);
        setIsDragging(false);
      }, 50);
    };
    el.addEventListener("wheel", handler, { passive: false });
    return () => el.removeEventListener("wheel", handler);
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
    didDrag.current = false;
    setIsDragging(true);
    const el = (e.target as HTMLElement).closest("[data-index]");
    clickedIndex.current = el ? parseInt(el.getAttribute("data-index")!) : null;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const delta = e.clientX - dragStartX.current;
    if (Math.abs(delta) > 4) didDrag.current = true;
    setDragDelta(delta);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setIsDragging(false);

    if (didDrag.current) {
      const steps = Math.round(-dragDelta / DRAG_PX_PER_STEP);
      setPosition((p) => p + steps);
    } else {
      const idx = clickedIndex.current;
      if (idx !== null) {
        if (idx === position) onItemClick(items[mod(idx, items.length)]);
        else setPosition(idx);
      } else {
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        if (e.clientX < rect.left + rect.width / 2) go(-1);
        else go(1);
      }
    }
    setDragDelta(0);
  };

  // 드래그 중에도 화면 가운데 근처 칸을 기준으로 창을 옮긴다.
  const center = Math.round(position - dragDelta / DRAG_PX_PER_STEP);
  // 항목이 적으면 같은 항목이 두 번 보이지 않도록 창을 줄인다.
  const half = Math.min(WINDOW_HALF, Math.floor((items.length - 1) / 2));

  return (
    <div
      ref={carouselRef}
      className="relative flex items-center justify-center h-64 overflow-hidden select-none"
      style={{
        perspective: `${PERSPECTIVE}px`,
        cursor: isDragging ? "grabbing" : "grab",
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        setIsDragging(false);
        setDragDelta(0);
      }}
      onPointerLeave={() => {
        setIsDragging(false);
        setDragDelta(0);
      }}
    >
      <button
        onPointerDown={(e) => e.stopPropagation()}
        onClick={() => go(-1)}
        className="absolute left-0 z-10 w-8 h-8 rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-white/30 disabled:opacity-20 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
      >
        ‹
      </button>

      <div
        className="relative w-full h-full flex items-center justify-center"
        style={{
          transformStyle: "preserve-3d",
          transform: `translateY(-${CENTER_COMPENSATION}px) rotateX(-${TILT_DEG}deg) rotateY(${containerRotationY}deg)`,
          transition: isDragging
            ? "none"
            : "transform 0.5s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        {Array.from({ length: half * 2 + 1 }, (_, k) => center - half + k).map(
          (slot) => {
            const work = items[mod(slot, items.length)];
            const itemRotationY = slot * STEP_ANGLE;
            const normalizedAngle = containerRotationY + itemRotationY;
            if (Math.abs(normalizedAngle) > 100) return null;

            const t = Math.abs(normalizedAngle) / 100;
            const opacity = Math.max(0.15, 1 - t * 0.85);
            const scale = Math.max(0.55, 1 - t * 0.45);
            const brightness = Math.max(0.25, 1 - t * 0.75);
            const isActive = slot === position && !isDragging;

            return (
              <div
                key={slot}
                data-index={slot}
                className="absolute flex flex-col items-center gap-3"
                style={{
                  transform: `rotateY(${itemRotationY}deg) translateZ(${RADIUS}px) scale(${scale * RASTER_COMP})`,
                  opacity,
                  filter: `brightness(${brightness})`,
                  backfaceVisibility: "hidden",
                  cursor: "pointer",
                }}
              >
                <div
                  className={`relative size-40 rounded-full overflow-hidden bg-linear-to-br ${WORK_THUMBNAIL_THEME}
                  ring-[3px] transition-all duration-300
                  ${isActive ? "ring-white/40 shadow-2xl" : "ring-transparent"}`}
                >
                  {work.thumbnail ? (
                    <Image
                      src={work.thumbnail}
                      alt={work.title}
                      fill
                      sizes="320px"
                      className="object-cover"
                      draggable={false}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-white text-xl font-bold tracking-tight text-center px-3 leading-tight">
                        {work.title}
                      </span>
                    </div>
                  )}
                </div>
                <span
                  className={`text-xl ${isActive ? "text-white/70" : "text-gray-600"}`}
                >
                  {work.title}
                </span>
              </div>
            );
          },
        )}
      </div>

      <button
        onPointerDown={(e) => e.stopPropagation()}
        onClick={() => go(1)}
        className="absolute right-0 z-10 w-8 h-8 rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-white/30 disabled:opacity-20 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
      >
        ›
      </button>
    </div>
  );
}
