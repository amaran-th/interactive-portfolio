import type { ProjectGroup } from "./data";

/**
 * 실제 캡처가 없는 프로젝트 묶음의 커버 일러스트. 실제 화면이 아니라 주제를 나타내는 도식이다.
 * 메인에서 160×100px 정도로 작게 보이므로 글자 대신 굵은 도형으로 그린다.
 * 캡처가 생기면 data.ts의 PROJECT_GROUPS[].cover에 경로를 넣으면 이 그림 대신 쓰인다.
 */
export default function CoverArt({
  art,
}: {
  art: NonNullable<ProjectGroup["art"]>;
}) {
  return (
    <svg
      viewBox="0 0 320 200"
      className="h-full w-full"
      aria-hidden
      preserveAspectRatio="xMidYMid slice"
    >
      {art === "refinery" ? (
        <Refinery />
      ) : art === "inhouse" ? (
        <Inhouse />
      ) : (
        <Gis />
      )}
    </svg>
  );
}

/* ───────── 정유 공정 작업 관리 — 작업 허가 흐름도 ───────── */

const R = {
  bg: "#0d2427",
  grid: "rgba(255,255,255,0.04)",
  line: "#5eead4",
  node: "#134e4a",
  ink: "#ccfbf1",
  ok: "#34d399",
  run: "#fbbf24",
  back: "#fb7185",
};

function Arrow({ d, color = R.line }: { d: string; color?: string }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      markerEnd={`url(#arrow-${color.slice(1)})`}
    />
  );
}

function Refinery() {
  const marker = (c: string) => (
    <marker
      key={c}
      id={`arrow-${c.slice(1)}`}
      viewBox="0 0 10 10"
      refX="7"
      refY="5"
      markerWidth="4"
      markerHeight="4"
      orient="auto-start-reverse"
    >
      <path d="M0 0 L10 5 L0 10 z" fill={c} />
    </marker>
  );
  return (
    <>
      <defs>{[R.line, R.back].map(marker)}</defs>
      <rect width="320" height="200" fill={R.bg} />
      <g stroke={R.grid}>
        {Array.from({ length: 17 }, (_, i) => (
          <line key={`v${i}`} x1={i * 20} y1="0" x2={i * 20} y2="200" />
        ))}
        {Array.from({ length: 11 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 20} x2="320" y2={i * 20} />
        ))}
      </g>

      {/* 연결선 */}
      <Arrow d="M64 84 H88" />
      <Arrow d="M136 84 H156" />
      <Arrow d="M204 84 H222" />
      <Arrow d="M266 84 V112" />
      {/* 반려 → 다시 신청 */}
      <Arrow d="M112 108 V136 H42 V112" color={R.back} />

      {/* ① 작업 신청서 */}
      <g>
        <path
          d="M20 58 H52 L62 68 V110 H20 Z"
          fill={R.node}
          stroke={R.line}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M52 58 V68 H62" fill="none" stroke={R.line} strokeWidth="2" />
        {[76, 86, 96].map((y, i) => (
          <rect
            key={y}
            x="28"
            y={y}
            width={i === 2 ? 16 : 26}
            height="4"
            rx="2"
            fill={R.ink}
            opacity="0.6"
          />
        ))}
      </g>

      {/* ② 검토 — 분기 */}
      <g>
        <path
          d="M112 60 L136 84 L112 108 L88 84 Z"
          fill={R.node}
          stroke={R.line}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle
          cx="110"
          cy="82"
          r="7"
          fill="none"
          stroke={R.ink}
          strokeWidth="2.5"
        />
        <path
          d="M115 87 L121 93"
          stroke={R.ink}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* ③ 승인 */}
      <g>
        <circle
          cx="180"
          cy="84"
          r="23"
          fill="#064e3b"
          stroke={R.ok}
          strokeWidth="2.5"
        />
        <path
          d="M169 84 L177 92 L192 76"
          fill="none"
          stroke={R.ok}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* ④ 작업 진행 */}
      <g>
        <circle
          cx="244"
          cy="84"
          r="28"
          fill="none"
          stroke={R.run}
          strokeOpacity="0.25"
          strokeWidth="6"
        />
        <rect
          x="222"
          y="62"
          width="44"
          height="44"
          rx="12"
          fill="#422006"
          stroke={R.run}
          strokeWidth="2.5"
        />
        {/* 톱니 */}
        <g
          transform="translate(244 84)"
          stroke={R.run}
          strokeWidth="4"
          strokeLinecap="round"
        >
          {Array.from({ length: 8 }, (_, i) => (
            <line
              key={i}
              x1="0"
              y1="-9"
              x2="0"
              y2="-13"
              transform={`rotate(${i * 45})`}
            />
          ))}
          <circle r="8" fill="#422006" strokeWidth="3" />
          <circle r="2.5" fill={R.run} stroke="none" />
        </g>
      </g>

      {/* ⑤ 완료 */}
      <g>
        <circle
          cx="266"
          cy="140"
          r="22"
          fill={R.node}
          stroke={R.line}
          strokeWidth="2.5"
        />
        <path
          d="M259 152 V127"
          stroke={R.ink}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path d="M259 128 H276 L271 134 L276 140 H259 Z" fill={R.ok} />
      </g>

      {/* 단계별 진행 상태 */}
      <g transform="translate(20 168)">
        {[R.line, R.line, R.ok, R.run, "rgba(255,255,255,0.12)"].map((c, i) => (
          <rect
            key={i}
            x={i * 42}
            y="0"
            width="36"
            height="8"
            rx="4"
            fill={c}
            opacity={i < 2 ? 0.55 : 1}
          />
        ))}
      </g>
    </>
  );
}

/* ───────── 노코드 데이터 관리 플랫폼 — 템플릿 조립 ───────── */

const N = {
  bg: "#171230",
  panel: "#2a2350",
  card: "#352c63",
  line: "#a78bfa",
  ink: "#ede9fe",
  soft: "rgba(237,233,254,0.35)",
  accent: "#f0abfc",
};

/** 부품 팔레트의 아이콘 4종: 글자·선택·체크·차트 */
function FieldIcon({ kind, x, y }: { kind: number; x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {kind === 0 ? (
        <>
          <path
            d="M-7 -6 H7 M0 -6 V7"
            stroke={N.ink}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      ) : kind === 1 ? (
        <>
          <rect
            x="-9"
            y="-6"
            width="18"
            height="12"
            rx="3"
            fill="none"
            stroke={N.ink}
            strokeWidth="2.5"
          />
          <path
            d="M1 -1 L4 2 L7 -1"
            fill="none"
            stroke={N.ink}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : kind === 2 ? (
        <>
          <rect
            x="-7"
            y="-7"
            width="14"
            height="14"
            rx="3"
            fill="none"
            stroke={N.ink}
            strokeWidth="2.5"
          />
          <path
            d="M-3.5 0 L-1 3 L4 -3"
            fill="none"
            stroke={N.ink}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : (
        <>
          {[
            [-7, 2],
            [-1, -4],
            [5, -1],
          ].map(([bx, by]) => (
            <rect
              key={bx}
              x={bx}
              y={by}
              width="4.5"
              height={7 - by}
              rx="1"
              fill={N.ink}
            />
          ))}
        </>
      )}
    </g>
  );
}

function Inhouse() {
  return (
    <>
      <defs>
        <linearGradient id="nc-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1d1640" />
          <stop offset="1" stopColor="#120e26" />
        </linearGradient>
        <filter id="nc-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow
            dx="0"
            dy="4"
            stdDeviation="4"
            floodColor="#000"
            floodOpacity="0.45"
          />
        </filter>
      </defs>
      <rect width="320" height="200" fill="url(#nc-bg)" />

      {/* 부품 팔레트 */}
      <rect x="16" y="24" width="56" height="152" rx="10" fill={N.panel} />
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <rect
            x="24"
            y={34 + k * 34}
            width="40"
            height="26"
            rx="7"
            fill={k === 3 ? "transparent" : N.card}
            stroke={k === 3 ? N.soft : "none"}
            strokeDasharray="4 3"
          />
          {k === 3 ? null : <FieldIcon kind={k} x={44} y={47 + k * 34} />}
        </g>
      ))}

      {/* 템플릿 캔버스 */}
      <rect
        x="86"
        y="24"
        width="218"
        height="152"
        rx="10"
        fill="#211a42"
        stroke="rgba(167,139,250,0.25)"
      />
      <g fill={N.soft}>
        <circle cx="98" cy="36" r="3" />
        <circle cx="108" cy="36" r="3" />
        <circle cx="118" cy="36" r="3" />
      </g>
      {/* 패널 A — 필드 줄 */}
      <rect x="96" y="48" width="198" height="50" rx="7" fill={N.panel} />
      {[0, 1].map((i) => (
        <g key={i}>
          <rect
            x="106"
            y={58 + i * 20}
            width="30"
            height="6"
            rx="3"
            fill={N.soft}
          />
          <rect
            x="142"
            y={55 + i * 20}
            width={i ? 64 : 140}
            height="12"
            rx="4"
            fill={N.card}
            stroke="rgba(167,139,250,0.35)"
          />
        </g>
      ))}
      <rect
        x="214"
        y="75"
        width="68"
        height="12"
        rx="4"
        fill={N.card}
        stroke="rgba(167,139,250,0.35)"
      />
      <path
        d="M270 79 L273 82 L276 79"
        fill="none"
        stroke={N.ink}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* 패널 B — 체크 */}
      <rect x="96" y="106" width="94" height="60" rx="7" fill={N.panel} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x="106"
            y={116 + i * 15}
            width="9"
            height="9"
            rx="2.5"
            fill={i < 2 ? N.line : "none"}
            stroke={N.line}
            strokeWidth="1.5"
          />
          <rect
            x="121"
            y={118 + i * 15}
            width={i === 1 ? 40 : 56}
            height="5"
            rx="2.5"
            fill={N.soft}
          />
        </g>
      ))}
      {/* 패널 C — 놓을 자리 */}
      <rect
        x="198"
        y="106"
        width="96"
        height="60"
        rx="7"
        fill="rgba(240,171,252,0.08)"
        stroke={N.accent}
        strokeWidth="2"
        strokeDasharray="6 4"
      />
      <path
        d="M246 126 V146 M236 136 H256"
        stroke={N.accent}
        strokeOpacity="0.6"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* 끌어 오는 차트 부품 */}
      <g transform="translate(172 124) rotate(-8)" filter="url(#nc-shadow)">
        <rect
          x="-26"
          y="-18"
          width="52"
          height="36"
          rx="8"
          fill="#4c3d8f"
          stroke={N.accent}
          strokeWidth="2"
        />
        <FieldIcon kind={3} x={0} y={0} />
      </g>
      {/* 커서 */}
      <path
        d="M188 132 L188 152 L193 147 L197 156 L201 154 L197 145 L204 145 Z"
        fill="#fff"
        stroke="#1d1640"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* AI 빌더 */}
      <path
        d="M292 10 L295 19 L304 22 L295 25 L292 34 L289 25 L280 22 L289 19 Z"
        fill="#fde68a"
      />
    </>
  );
}

/* ───────── GIS Viewer — 지도 위 지점과 데이터 ───────── */

const G = {
  land: "#0d1b30",
  block: "#15284a",
  park: "#11352f",
  water: "#0f3557",
  road: "#27466b",
  minor: "#1c3657",
  zone: "#38bdf8",
  pin: "#facc15",
  pick: "#f43f5e",
};

function Gis() {
  return (
    <>
      <defs>
        <filter id="gis-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="3"
            stdDeviation="3"
            floodColor="#000"
            floodOpacity="0.5"
          />
        </filter>
      </defs>
      <rect width="320" height="200" fill={G.land} />

      {/* 지형·도로 — 살짝 기울여 실제 지도처럼 */}
      <g transform="rotate(-14 160 100)">
        <path
          d="M-60 150 C40 120 90 190 190 168 S330 150 400 176 V260 H-60 Z"
          fill={G.water}
        />
        <rect x="216" y="-10" width="70" height="46" rx="8" fill={G.park} />
        {/* 건물 블록 */}
        {Array.from({ length: 6 }, (_, c) =>
          Array.from({ length: 4 }, (_, r) => (
            <rect
              key={`${c}-${r}`}
              x={-30 + c * 56}
              y={-6 + r * 40}
              width="44"
              height="28"
              rx="3"
              fill={G.block}
              opacity={(c + r) % 3 === 0 ? 0.6 : 1}
            />
          )),
        )}
        {/* 도로 */}
        <g stroke={G.minor} strokeWidth="4">
          {[-36, 20, 76, 132, 188, 244, 300].map((x) => (
            <line key={x} x1={x} y1="-40" x2={x} y2="240" />
          ))}
        </g>
        <g stroke={G.road} strokeWidth="9" strokeLinecap="round">
          <line x1="-60" y1="74" x2="380" y2="74" />
          <line x1="132" y1="-40" x2="132" y2="240" />
        </g>
      </g>

      {/* 관리 구역 경계 */}
      <path
        d="M58 52 L178 34 L206 104 L120 150 L46 118 Z"
        fill="rgba(56,189,248,0.1)"
        stroke={G.zone}
        strokeWidth="2.5"
        strokeDasharray="7 5"
        strokeLinejoin="round"
      />

      {/* 지점들 */}
      {[
        [76, 70],
        [100, 112],
        [150, 58],
        [176, 96],
        [70, 104],
        [232, 150],
        [262, 128],
        [28, 160],
      ].map(([x, y]) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r="5"
          fill={G.pin}
          stroke={G.land}
          strokeWidth="2"
        />
      ))}
      {/* 묶음 표시 */}
      <g>
        <circle
          cx="200"
          cy="168"
          r="13"
          fill="#16a34a"
          stroke="#bbf7d0"
          strokeWidth="2"
        />
        <circle cx="200" cy="168" r="4" fill="#bbf7d0" />
      </g>

      {/* 고른 지점 */}
      <circle cx="128" cy="86" r="16" fill={G.pick} opacity="0.18" />
      <path
        d="M128 92 C120 82 116 77 116 71 A12 12 0 0 1 140 71 C140 77 136 82 128 92 Z"
        fill={G.pick}
        stroke="#fff"
        strokeWidth="2"
      />
      <circle cx="128" cy="71" r="4.5" fill="#fff" />

      {/* 지점 데이터 카드 */}
      <path
        d="M140 72 L196 52"
        stroke="#e2e8f0"
        strokeWidth="2"
        strokeDasharray="3 3"
      />
      <g filter="url(#gis-shadow)">
        <rect x="196" y="16" width="110" height="88" rx="9" fill="#f1f5f9" />
        <rect x="196" y="16" width="110" height="22" rx="9" fill={G.zone} />
        <rect x="196" y="30" width="110" height="8" fill={G.zone} />
        <rect x="206" y="24" width="52" height="7" rx="3.5" fill="#fff" />
        {[0, 1].map((i) => (
          <g key={i}>
            <circle
              cx="210"
              cy={50 + i * 14}
              r="3.5"
              fill={i ? "#22c55e" : G.pick}
            />
            <rect
              x="218"
              y={47 + i * 14}
              width={i ? 46 : 62}
              height="6"
              rx="3"
              fill="#94a3b8"
            />
          </g>
        ))}
        {/* 미니 막대 */}
        {[16, 26, 12, 30, 22, 34].map((h, i) => (
          <rect
            key={i}
            x={208 + i * 15}
            y={98 - h}
            width="9"
            height={h}
            rx="2"
            fill={i === 5 ? G.pick : "#7dd3fc"}
          />
        ))}
      </g>
    </>
  );
}
