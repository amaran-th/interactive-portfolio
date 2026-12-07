"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { tr } from "./lang";

/** 촌스러운 포장지 팔레트 */
export const C = {
  yellow: "#ffe600",
  cyan: "#19a8e6",
  navy: "#0b2a7a",
  red: "#e8262a",
  ink: "#1b1b1b",
  cream: "#fffdf3",
};

/** 제목 글꼴 — 글꼴 묶음은 맨 위 컴포넌트가 언어에 맞춰 --font-bamti-stack으로 정한다 */
export const headline = "font-[family-name:var(--font-bamti-stack)] tracking-tight";

/** 테두리 두른 굵은 글자 — stroke를 글자 뒤로 보내 획이 뭉개지지 않게 한다 */
export function Outlined({
  children,
  color,
  stroke,
  width = 6,
  className = "",
  style,
}: {
  children: ReactNode;
  color: string;
  stroke: string;
  width?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      className={`${headline} ${className}`}
      style={{
        color,
        WebkitTextStroke: `${width}px ${stroke}`,
        paintOrder: "stroke fill",
        ...style,
      }}
    >
      {children}
    </span>
  );
}

/** 빨간 별 터짐 스티커 */
export function Burst({
  children,
  size = 120,
  color = C.red,
  className = "",
  style,
}: {
  children: ReactNode;
  size?: number;
  color?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const points = 14;
  const d = Array.from({ length: points * 2 }, (_, i) => {
    const r = i % 2 === 0 ? 50 : 36;
    const a = (Math.PI * i) / points - Math.PI / 2;
    return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`;
  }).join(" ");
  return (
    <div className={`${/\babsolute\b/.test(className) ? "" : "relative"} grid place-items-center ${className}`} style={{ width: size, height: size, ...style }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <polygon points={d} fill={color} />
      </svg>
      <span className={`${headline} relative text-center leading-tight text-white`} style={{ fontSize: size * 0.17 }}>
        {children}
      </span>
    </div>
  );
}

/** 빨간 타원 말풍선 라벨 */
export function Oval({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <span
      className={`${headline} inline-block rounded-[50%] px-5 py-2 text-white shadow-[2px_3px_0_rgba(0,0,0,0.25)] ${className}`}
      style={{ background: C.red, ...style }}
    >
      {children}
    </span>
  );
}

/** 후보 주소를 차례로 불러 보고, 모두 없으면 fallback을 그린다 */
export function Photo({
  srcs,
  alt,
  className = "",
  imgClassName = "",
  style,
  fallback,
}: {
  srcs: string[];
  alt: string;
  className?: string;
  style?: CSSProperties;
  imgClassName?: string;
  fallback: ReactNode;
}) {
  const key = srcs.join("|");
  const [state, setState] = useState({ key, index: 0 });
  // 후보가 바뀌면 처음부터 다시 시도한다
  const index = state.key === key ? state.index : 0;

  const src = srcs[index];
  if (!src) return <div className={className} style={style}>{fallback}</div>;
  return (
    <div className={className} style={style}>
      {/* 사용자가 올린 data URL도 섞여 있어 next/image 대신 img를 쓴다 */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={src}
        src={src}
        alt={alt}
        draggable={false}
        className={imgClassName}
        onError={() => setState({ key, index: index + 1 })}
      />
    </div>
  );
}

/** 면접관 사진 자리 — 사진 파일이 아직 없을 때 */
export function PersonPlaceholder({ label }: { label?: string }) {
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 300 400" className="h-full w-full" preserveAspectRatio="xMidYMax meet" aria-hidden>
        <defs>
          <linearGradient id="bamti-suit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3b4252" />
            <stop offset="1" stopColor="#1f2430" />
          </linearGradient>
        </defs>
        <path d="M20 400 C30 300 80 268 150 262 C220 268 270 300 280 400 Z" fill="url(#bamti-suit)" />
        <path d="M128 262 L150 330 L172 262 Z" fill="#f4f4f4" />
        <path d="M146 272 L154 272 L158 330 L150 345 L142 330 Z" fill={C.red} />
        <rect x="128" y="200" width="44" height="70" rx="16" fill="#d9b49a" />
        <ellipse cx="150" cy="150" rx="68" ry="82" fill="#e8c4a8" />
        <path d="M82 140 C80 80 120 62 150 62 C190 62 222 84 218 140 C206 104 180 96 150 98 C120 96 96 106 82 140 Z" fill="#2b2420" />
      </svg>
      {label && (
        <span className="absolute inset-x-0 top-[38%] mx-auto w-fit max-w-[90%] -rotate-3 border-2 border-dashed border-white/80 bg-black/55 px-2 py-1 text-center text-[11px] leading-tight font-bold text-white">
          {tr("사진 자리", "写真の枠")}
          <br />
          <span className="font-mono font-normal">{label}</span>
        </span>
      )}
    </div>
  );
}

/** 면접장 배경 자리 — 벽·창문·바닥만 그린다 */
export function RoomPlaceholder({ label }: { label?: string }) {
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 160 90" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <rect width="160" height="90" fill="#d8dde3" />
        <rect y="62" width="160" height="28" fill="#a7998a" />
        <g fill="#b9d8ee" stroke="#f5f7fa" strokeWidth="1.5">
          <rect x="14" y="10" width="38" height="40" />
          <rect x="108" y="10" width="38" height="40" />
        </g>
        <path d="M33 10 V50 M14 30 H52 M127 10 V50 M108 30 H146" stroke="#f5f7fa" strokeWidth="1.2" />
        <rect x="66" y="12" width="28" height="18" fill="#f4f1e6" stroke="#8a8172" strokeWidth="1" />
      </svg>
      {label && (
        <span className="absolute top-3 left-3 border-2 border-dashed border-black/40 bg-white/70 px-2 py-1 text-[11px] font-bold text-black/70">
          {tr("배경 자리", "背景の枠")} <span className="font-mono font-normal">{label}</span>
        </span>
      )}
    </div>
  );
}

// ── 아이콘 ────────────────────────────────────────────────

type IconProps = { className?: string };
const svg = (path: ReactNode) =>
  function Icon({ className = "h-4 w-4" }: IconProps) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        {path}
      </svg>
    );
  };

export const IconSkip = svg(<path d="M5 5l7 7-7 7M13 5l7 7-7 7" />);
export const IconNext = svg(<path d="M8 5l8 7-8 7" />);
export const IconPrev = svg(<path d="M16 5l-8 7 8 7" />);
export const IconReplay = svg(
  <>
    <path d="M3 12a9 9 0 1 0 3-6.7" />
    <path d="M3 4v5h5" />
  </>,
);
export const IconHome = svg(<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />);
export const IconGear = svg(
  <>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
  </>,
);
export const IconDoor = svg(
  <>
    <path d="M4 21h16M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17" />
    <circle cx="14.5" cy="12" r="1" fill="currentColor" />
  </>,
);
export const IconDownload = svg(<path d="M12 3v12M7 10l5 5 5-5M4 20h16" />);
export const IconPlus = svg(<path d="M12 5v14M5 12h14" />);
export const IconTrash = svg(<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />);
export const IconUp = svg(<path d="M6 15l6-6 6 6" />);
export const IconDown = svg(<path d="M6 9l6 6 6-6" />);
export const IconSpeaker = svg(
  <>
    <path d="M4 9v6h4l5 4V5L8 9z" />
    <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />
  </>,
);
export const IconCamera = svg(
  <>
    <rect x="3" y="6" width="13" height="12" rx="2" />
    <path d="M16 10l5-3v10l-5-3" />
  </>,
);
export const IconUpload = svg(<path d="M12 16V4M7 9l5-5 5 5M4 20h16" />);
export const IconCheck = svg(<path d="M5 12.5l4.5 4.5L19 7.5" />);
export const IconStop = svg(<rect x="6" y="6" width="12" height="12" rx="1" />);

/** 녹화 중 표시 — 화면 오른쪽 위 구석에 겹쳐 고정한다(내 모습 미니 화면 위에 올라가도 된다) */
export function RecBadge({ pulse = false }: { pulse?: boolean }) {
  return (
    <span className="pointer-events-none absolute top-2 right-2 z-30 inline-flex items-center gap-1 rounded-sm bg-black/75 px-2 py-0.5 text-xs font-black text-white">
      <span className={`h-2.5 w-2.5 rounded-full ${pulse ? "animate-pulse" : ""}`} style={{ background: C.red }} /> REC
    </span>
  );
}
