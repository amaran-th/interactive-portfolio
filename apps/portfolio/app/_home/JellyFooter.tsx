"use client";

import { useEffect, useRef } from "react";

/**
 * 푸터 이스터에그 — 블로그(amaranth-morethan-log) 파비콘 해파리(`/jellyfish.svg`)가 비스듬히 기운 채
 * 천천히 옆으로 떠가며 돈다. 푸터를 누르면 누른 곳 가까이 있던 해파리·기포가 힘을 받아 멀리 튕겨 나가고,
 * 해파리는 푸터 경계에 부딪혀 튕긴다(기포는 위로 빠지면 아래에서 다시 떠오른다). 시간이 지나면 원래의 느린 표류로 돌아간다.
 * 매 프레임 React 상태 대신 요소의 transform만 바꾸고, 푸터가 화면에 보일 때만 계산한다. 동작 줄이기 설정이면 멈춰 있다.
 */

type Body = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  size: number;
  /** 평소 표류 속도(px/s) — 튕긴 뒤 이 값으로 돌아간다 */
  driftX: number;
  driftY: number;
  /** 기본 회전 속도(deg/s) */
  baseSpin: number;
  jelly: boolean;
};

const JELLY = 48;
/** [left 비율, top 비율, 지름 px] — 서버·클라이언트가 같은 첫 화면을 그리도록 고정값 */
const BUBBLES: [number, number, number][] = [
  [0.12, 0.7, 10],
  [0.27, 0.35, 6],
  [0.44, 0.8, 8],
  [0.58, 0.25, 5],
  [0.71, 0.6, 12],
  [0.84, 0.4, 7],
  [0.93, 0.75, 5],
];
const JELLY_START = { x: 0.22, y: 0.3 };
const RADIUS = 280;
const PUSH = 1100;
/** 표류로 돌아가는 빠르기(1/s) */
const RELAX = 0.9;
const BOUNCE = 0.82;

export default function JellyFooter({
  children,
}: {
  children: React.ReactNode;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const els = useRef<(HTMLElement | null)[]>([]);
  const rippleRef = useRef<HTMLSpanElement>(null);
  const bodies = useRef<Body[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = () => root.getBoundingClientRect();
    const { width: W0, height: H0 } = rect();
    bodies.current = [
      {
        x: JELLY_START.x * W0,
        y: JELLY_START.y * H0,
        vx: 16,
        vy: 0,
        angle: -24,
        spin: 9,
        size: JELLY,
        driftX: 16,
        driftY: 0,
        baseSpin: 9,
        jelly: true,
      },
      ...BUBBLES.map(([fx, fy, d], i) => ({
        x: fx * W0,
        y: fy * H0,
        vx: 0,
        vy: -12 - i * 1.5,
        angle: 0,
        spin: 0,
        size: d,
        driftX: 0,
        driftY: -12 - i * 1.5,
        baseSpin: 0,
        jelly: false,
      })),
    ];

    let raf = 0;
    let last = 0;
    let visible = false;
    let t = 0;

    const step = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0);
      last = now;
      t += dt;
      const { width: W, height: H } = rect();
      const k = 1 - Math.exp(-RELAX * dt);
      bodies.current.forEach((b, i) => {
        // 튕긴 속도는 서서히 평소 표류로 돌아간다
        b.vx += (b.driftX - b.vx) * k;
        b.vy += (b.driftY - b.vy) * k;
        b.spin += (b.baseSpin - b.spin) * k;
        b.x += b.vx * dt;
        // 해파리는 위아래로 살짝 일렁인다
        b.y += (b.vy + (b.jelly ? Math.sin(t * 0.9) * 7 : 0)) * dt;
        b.angle += b.spin * dt;
        const max = { x: W - b.size, y: H - b.size };
        if (b.x < 0 || b.x > max.x) {
          b.x = Math.max(0, Math.min(max.x, b.x));
          b.vx = -b.vx * BOUNCE;
          b.driftX = Math.sign(b.vx || 1) * Math.abs(b.driftX);
        }
        if (b.jelly) {
          if (b.y < 0 || b.y > max.y) {
            b.y = Math.max(0, Math.min(max.y, b.y));
            b.vy = -b.vy * BOUNCE;
          }
        } else if (b.y < -b.size) {
          // 기포는 위로 빠지면 아래에서 다시 떠오른다
          b.y = H;
          b.vy = b.driftY;
        } else if (b.y > max.y) {
          b.y = max.y;
          b.vy = -Math.abs(b.vy) * BOUNCE;
        }
        const el = els.current[i];
        if (el)
          el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0) rotate(${b.angle}deg)`;
      });
      if (visible) raf = requestAnimationFrame(step);
    };

    const start = () => {
      if (!raf && visible) {
        last = 0;
        raf = requestAnimationFrame(step);
      }
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      start();
    });
    io.observe(root);

    // 누른 곳에서 가까울수록 세게 밀어낸다
    const onDown = (e: PointerEvent) => {
      const r = rect();
      const cx = e.clientX - r.left;
      const cy = e.clientY - r.top;
      for (const b of bodies.current) {
        const bx = b.x + b.size / 2;
        const by = b.y + b.size / 2;
        let dx = bx - cx;
        let dy = by - cy;
        let d = Math.hypot(dx, dy);
        if (d > RADIUS) continue;
        if (d < 1) {
          dx = Math.random() - 0.5;
          dy = -1;
          d = Math.hypot(dx, dy);
        }
        const f = PUSH * Math.pow(1 - d / RADIUS, 1.4) * (b.jelly ? 1 : 1.3);
        b.vx += (dx / d) * f;
        b.vy += (dy / d) * f;
        b.spin += (dx >= 0 ? 1 : -1) * 420 * (1 - d / RADIUS);
      }
      const ripple = rippleRef.current;
      if (ripple) {
        ripple.style.left = `${cx}px`;
        ripple.style.top = `${cy}px`;
        ripple.classList.remove("jelly-ripple");
        void ripple.offsetWidth; // 애니메이션을 처음부터 다시
        ripple.classList.add("jelly-ripple");
      }
      start();
    };
    root.addEventListener("pointerdown", onDown);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      root.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <footer
      ref={rootRef}
      className="relative mt-28 overflow-hidden border-t border-white/15 select-none"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <span
          ref={rippleRef}
          className="absolute size-40 rounded-full border-2 border-white/70 opacity-0"
        />
        {/* eslint-disable-next-line @next/next/no-img-element -- 작은 SVG 장식 */}
        <img
          ref={(el) => {
            els.current[0] = el;
          }}
          src="/jellyfish.svg"
          alt=""
          width={JELLY}
          height={JELLY}
          className="absolute top-0 left-0 drop-shadow-[0_6px_14px_rgba(0,50,62,0.35)] will-change-transform"
          style={{
            transform: `translate3d(${JELLY_START.x * 100}vw, 24px, 0) rotate(-24deg)`,
          }}
        />
        {BUBBLES.map(([fx, fy, d], i) => (
          <span
            key={fx}
            ref={(el) => {
              els.current[i + 1] = el;
            }}
            className="absolute top-0 left-0 rounded-full border border-white/40 bg-[radial-gradient(circle_at_32%_30%,rgba(255,255,255,0.55),rgba(225,255,255,0.08)_60%,transparent_72%)] will-change-transform"
            style={{
              width: d,
              height: d,
              transform: `translate3d(${fx * 100}vw, ${fy * 90}px, 0)`,
            }}
          />
        ))}
      </div>
      <div className="relative">{children}</div>
    </footer>
  );
}
