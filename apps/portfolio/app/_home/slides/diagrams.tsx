/**
 * 슬라이드용 정적 도식. 토글·드래그 없이 "개편 전 / 개편 후"를 한 장에 나란히 보여 준다.
 * 도형 배치는 설명용이며 실제 지도·도면·데이터가 아니다. 수치는 이력서의 측정값이다.
 */

function Panel({
  tone,
  title,
  children,
}: {
  tone: "before" | "after";
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`flex min-h-0 flex-1 flex-col gap-3 rounded-2xl border p-5 ${
        tone === "before"
          ? "border-rose-400/25 bg-rose-400/4"
          : "border-emerald-400/25 bg-emerald-400/4"
      }`}
    >
      <p
        className={`text-sm font-semibold ${tone === "before" ? "text-rose-300" : "text-emerald-300"}`}
      >
        {title}
      </p>
      {children}
    </div>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 text-xs text-gray-500">{children}</p>;
}

/* ───────── 좌표계 통합 ───────── */

function RadiusSvg({ after }: { after: boolean }) {
  const r = 62;
  // 개편 전: 가로가 약 18.5% 짧게(500m → 약 404m) 그려졌다
  const rx = after ? r * 0.999 : r * 0.815;
  return (
    <svg
      viewBox="0 0 200 160"
      className="h-[150px] w-auto shrink-0 self-center"
      aria-hidden
    >
      <rect width="200" height="160" rx="10" fill="#0b1220" />
      {[
        [24, 20, 34, 20],
        [140, 16, 42, 26],
        [18, 116, 38, 28],
        [146, 118, 36, 22],
        [78, 58, 44, 44],
      ].map(([x, y, w, h], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width={w}
          height={h}
          rx="3"
          fill="rgba(148,163,184,0.12)"
          stroke="rgba(148,163,184,0.25)"
        />
      ))}
      <circle
        cx="100"
        cy="80"
        r={r}
        fill="none"
        stroke="rgba(255,255,255,0.55)"
        strokeDasharray="4 4"
      />
      <ellipse
        cx="100"
        cy="80"
        rx={rx}
        ry={r}
        fill={after ? "rgba(52,211,153,0.15)" : "rgba(244,63,94,0.15)"}
        stroke={after ? "rgb(52,211,153)" : "rgb(244,63,94)"}
        strokeWidth="2"
      />
      <circle cx="100" cy="80" r="3" fill="white" />
    </svg>
  );
}

function Box({
  children,
  tone,
}: {
  children: React.ReactNode;
  tone?: "rose" | "emerald";
}) {
  const c =
    tone === "rose"
      ? "border-rose-400/40 bg-rose-400/10 text-rose-100"
      : tone === "emerald"
        ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-100"
        : "border-white/10 bg-white/5 text-gray-300";
  return (
    <div className={`rounded-lg border px-2 py-1.5 text-center text-xs ${c}`}>
      {children}
    </div>
  );
}

export function CoordDiagram() {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <h4 className="mb-4 text-xl font-bold">
        500m 피해반경 — 변환 공식에서 빠진 cos(위도)
      </h4>
      <div className="flex min-h-0 flex-1 gap-5">
        <Panel tone="before" title="개편 전 · 가로 오차 약 18.5%">
          <div className="flex min-h-0 flex-1 gap-4">
            <RadiusSvg after={false} />
            <div className="flex flex-1 flex-col justify-center gap-2">
              <p className="text-xs text-gray-500">미터 → 경도 각도</p>
              <Box tone="rose">
                <span className="font-mono">반경(m) ÷ 111,194 m/°</span>
              </Box>
              <p className="text-xs leading-relaxed break-keep text-gray-400">
                적도 기준 상수로만 나눠, 위도에 따라 줄어드는 경도 1°의 거리를
                반영하지 못함
              </p>
              <Box>
                <span className="text-rose-300">× cos(위도)</span> 누락 → 가로
                약 18% 압축
              </Box>
            </div>
          </div>
        </Panel>
        <Panel tone="after" title="개편 후 · 가로 오차 0.1% 미만">
          <div className="flex min-h-0 flex-1 gap-4">
            <RadiusSvg after />
            <div className="flex flex-1 flex-col justify-center gap-2">
              <p className="text-xs text-gray-500">GPS → 미터 → 픽셀</p>
              <Box tone="emerald">
                <span className="font-mono">Haversine(중심 위도)</span>
              </Box>
              <p className="text-xs leading-relaxed break-keep text-gray-400">
                도면 가로 거리를 중심 위도에서 실제 거리로 구해, cos(위도)가
                공식 안에 포함됨
              </p>
              <Box>가로·세로 스케일을 나눠 적용</Box>
            </div>
          </div>
        </Panel>
      </div>
      <Note>
        경도 1°의 실제 거리는 cos(위도) × 111.32km로, 위도 약 35°에서 적도보다
        약 18% 짧습니다. 점선은 실제 500m, 색 원은 화면에 그려진 반경입니다.
      </Note>
    </div>
  );
}

/* ───────── GIS 타일링 ───────── */

const GRID = 8;

function TileGrid({ tiled }: { tiled: boolean }) {
  const view = { x: 2.3, y: 2.6, w: 3.2, h: 2.2 };
  const on = (i: number, j: number) =>
    !tiled ||
    (i + 1 > view.x &&
      i < view.x + view.w &&
      j + 1 > view.y &&
      j < view.y + view.h);
  const c = 20;
  return (
    <svg
      viewBox={`0 0 ${GRID * c} ${GRID * c}`}
      className="h-full max-h-[260px] w-auto shrink-0"
      aria-hidden
    >
      <rect width={GRID * c} height={GRID * c} rx="6" fill="#0b1220" />
      {Array.from({ length: GRID * GRID }, (_, k) => {
        const i = k % GRID;
        const j = Math.floor(k / GRID);
        return (
          <rect
            key={k}
            x={i * c + 1}
            y={j * c + 1}
            width={c - 2}
            height={c - 2}
            rx="2"
            fill={
              on(i, j)
                ? tiled
                  ? "rgba(56,189,248,0.35)"
                  : "rgba(251,113,133,0.3)"
                : "rgba(255,255,255,0.03)"
            }
          />
        );
      })}
      <rect
        x={view.x * c}
        y={view.y * c}
        width={view.w * c}
        height={view.h * c}
        rx="3"
        fill="none"
        stroke="white"
        strokeWidth="2"
      />
    </svg>
  );
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "before" | "after";
}) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p
        className={`font-mono text-2xl font-semibold ${tone === "before" ? "text-rose-300" : "text-emerald-300"}`}
      >
        {value}
      </p>
    </div>
  );
}

export function TilesDiagram() {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <h4 className="mb-4 text-xl font-bold">
        커스텀 지도: 한 장 통째로 → 화면에 걸친 타일만
      </h4>
      <div className="flex min-h-0 flex-1 gap-5">
        <Panel tone="before" title="공장 도면 이미지 한 장 · 192메가픽셀">
          <div className="flex min-h-0 flex-1 gap-5">
            <TileGrid tiled={false} />
            <div className="flex flex-col justify-center gap-4">
              <Stat label="첫 화면 데이터" value="16.86MB" tone="before" />
              <Stat label="디코드·업로드 정지" value="3,453ms" tone="before" />
            </div>
          </div>
        </Panel>
        <Panel tone="after" title="256px XYZ 타일">
          <div className="flex min-h-0 flex-1 gap-5">
            <TileGrid tiled />
            <div className="flex flex-col justify-center gap-4">
              <Stat label="첫 화면 데이터" value="28.6KB" tone="after" />
              <Stat label="디코드·업로드 정지" value="약 4ms" tone="after" />
            </div>
          </div>
        </Panel>
      </div>
      <Note>
        흰 사각형이 화면 영역입니다. 칸 수는 설명용, 수치는 실제 측정값입니다.
      </Note>
    </div>
  );
}

/* ───────── GIS 마커 LOD ───────── */

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 촬영 경로를 따라 몰린 마커 1,387개와, 격자 칸마다 하나씩 남긴 대표 138개 (고정 시드) */
const MARKERS = (() => {
  const rand = mulberry32(7);
  const paths = [
    [
      [10, 20],
      [90, 30],
    ],
    [
      [20, 80],
      [85, 60],
    ],
    [
      [50, 5],
      [45, 95],
    ],
    [
      [5, 50],
      [60, 45],
    ],
  ];
  const all: [number, number][] = [];
  for (let k = 0; k < 1387; k++) {
    const [[x1, y1], [x2, y2]] = paths[k % paths.length];
    const t = rand();
    all.push([
      x1 + (x2 - x1) * t + (rand() - 0.5) * 9,
      y1 + (y2 - y1) * t + (rand() - 0.5) * 9,
    ]);
  }
  const cells = new Map<string, { p: [number, number]; n: number }>();
  for (const p of all) {
    const key = `${Math.floor(p[0] / 6)}:${Math.floor(p[1] / 6)}`;
    const c = cells.get(key);
    if (c) c.n++;
    else cells.set(key, { p, n: 1 });
  }
  const lod = [...cells.values()]
    .sort((a, b) => b.n - a.n)
    .slice(0, 138)
    .map((c) => c.p);
  return { all, lod };
})();

function Dots({ lod }: { lod: boolean }) {
  const pts = lod ? MARKERS.lod : MARKERS.all;
  return (
    <svg
      viewBox="0 0 100 100"
      className="h-full max-h-[260px] w-auto shrink-0"
      aria-hidden
    >
      <rect width="100" height="100" rx="4" fill="#0b1220" />
      {pts.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={lod ? 1.3 : 0.9}
          fill={lod ? "rgb(125,211,252)" : "rgba(251,113,133,0.7)"}
        />
      ))}
    </svg>
  );
}

export function LodDiagram() {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <h4 className="mb-4 text-xl font-bold">
        줌이 낮을 때는 가까운 마커를 묶어 대표만
      </h4>
      <div className="flex min-h-0 flex-1 gap-5">
        <Panel tone="before" title="LOD 없음">
          <div className="flex min-h-0 flex-1 gap-5">
            <Dots lod={false} />
            <div className="flex flex-col justify-center gap-4">
              <Stat label="그리는 마커" value="1,387" tone="before" />
              <Stat label="개요 화면 이동" value="8.2fps" tone="before" />
            </div>
          </div>
        </Panel>
        <Panel tone="after" title="마커 LOD 적용">
          <div className="flex min-h-0 flex-1 gap-5">
            <Dots lod />
            <div className="flex flex-col justify-center gap-4">
              <Stat label="그리는 마커" value="138" tone="after" />
              <Stat label="개요 화면 이동" value="12.8fps" tone="after" />
            </div>
          </div>
        </Panel>
      </div>
      <Note>
        GPU 가속을 쓸 수 없는 환경에서 측정했습니다. 점 배치는 설명용입니다.
      </Note>
    </div>
  );
}

/* ───────── 도면 → GPS ───────── */

function GeoStep({
  n,
  title,
  children,
  formula,
}: {
  n: string;
  title: string;
  children: React.ReactNode;
  formula: string[];
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 rounded-2xl border border-white/10 bg-white/3 p-4">
      <p className="text-sm font-semibold text-sky-300">
        <span className="mr-1.5 font-mono text-gray-500">{n}</span>
        {title}
      </p>
      <div className="flex min-h-0 flex-1 items-center justify-center">
        {children}
      </div>
      <div className="flex flex-col gap-1 rounded-lg border border-white/10 bg-black/20 px-3 py-2 font-mono text-[11px] leading-relaxed text-gray-300">
        {formula.map((f) => (
          <span key={f}>{f}</span>
        ))}
      </div>
    </div>
  );
}

function StepArrow() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="size-5 shrink-0 self-center text-gray-500"
      aria-hidden
    >
      <path
        d="M4 10 H15 M10 5 L15 10 L10 15"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

/** 설명용 설비 윤곽 — 실제 도면이 아니다 */
const PARTS: [number, number, number][] = [
  [40, 40, 9],
  [70, 120, 7],
  [105, 45, 6],
  [190, 130, 10],
  [200, 40, 7],
  [60, 80, 5],
  [120, 125, 8],
  [175, 90, 5],
];

export function GeorefDiagram() {
  // 같은 점(u = 0.64, v = 0.40)을 세 단계에 걸쳐 그린다
  const quad = { tl: [40, 62], tr: [190, 27], bl: [70, 152] };
  const br = [
    quad.tr[0] + quad.bl[0] - quad.tl[0],
    quad.tr[1] + quad.bl[1] - quad.tl[1],
  ];
  const at = (u: number, v: number) => [
    quad.tl[0] + u * (quad.tr[0] - quad.tl[0]) + v * (quad.bl[0] - quad.tl[0]),
    quad.tl[1] + u * (quad.tr[1] - quad.tl[1]) + v * (quad.bl[1] - quad.tl[1]),
  ];
  const p = at(0.64, 0.4);
  const pu = at(0.64, 0);
  const pv = at(0, 0.4);
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <h4 className="mb-4 text-xl font-bold">
        설비번호 라벨 → 도면 안 비율 → 네 모서리 GPS 사이의 같은 비율
      </h4>
      <div className="flex min-h-0 flex-1 gap-2">
        <GeoStep
          n="①"
          title="도면(DXF) 좌표"
          formula={["라벨 중심 (X, Y) · mm 실척", "도면 범위 minX·minY·W·H"]}
        >
          <svg viewBox="0 0 240 170" className="h-full max-h-44 w-full">
            <rect
              x="10"
              y="10"
              width="220"
              height="150"
              fill="none"
              stroke="rgb(255 255 255 / 0.35)"
            />
            {PARTS.map(([x, y, r]) => (
              <circle
                key={`${x}-${y}`}
                cx={x}
                cy={y}
                r={r}
                fill="none"
                stroke="rgb(255 255 255 / 0.18)"
              />
            ))}
            <path
              d="M10 70 H150 M150.8 10 V70"
              stroke="rgb(251 191 36 / 0.6)"
              strokeDasharray="3 3"
            />
            <circle cx="150.8" cy="70" r="4" fill="rgb(251 191 36)" />
            <text x="158" y="66" fontSize="11" fill="rgb(253 230 138)">
              V-101
            </text>
            <text x="158" y="80" fontSize="9" fill="rgb(156 163 175)">
              (X, Y)
            </text>
            <text x="14" y="22" fontSize="9" fill="rgb(156 163 175)">
              minX, minY
            </text>
            <text x="112" y="157" fontSize="9" fill="rgb(156 163 175)">
              W
            </text>
            <text x="220" y="88" fontSize="9" fill="rgb(156 163 175)">
              H
            </text>
          </svg>
        </GeoStep>
        <StepArrow />
        <GeoStep
          n="②"
          title="도면 안 비율"
          formula={["u = (X − minX) ÷ W", "v = (−Y − minY) ÷ H"]}
        >
          <svg viewBox="0 0 200 170" className="h-full max-h-44 w-full">
            <rect
              x="30"
              y="15"
              width="140"
              height="140"
              fill="rgb(255 255 255 / 0.03)"
              stroke="rgb(255 255 255 / 0.35)"
            />
            <path
              d="M30 71 H119.6 M119.6 15 V71"
              stroke="rgb(251 191 36 / 0.6)"
              strokeDasharray="3 3"
            />
            <circle cx="119.6" cy="71" r="4" fill="rgb(251 191 36)" />
            <text x="126" y="68" fontSize="10" fill="rgb(253 230 138)">
              u 0.64
            </text>
            <text x="126" y="82" fontSize="10" fill="rgb(253 230 138)">
              v 0.40
            </text>
            <text x="20" y="13" fontSize="9" fill="rgb(156 163 175)">
              0
            </text>
            <text x="166" y="13" fontSize="9" fill="rgb(156 163 175)">
              1
            </text>
            <text x="18" y="160" fontSize="9" fill="rgb(156 163 175)">
              1
            </text>
          </svg>
        </GeoStep>
        <StepArrow />
        <GeoStep
          n="③"
          title="지도 위 네 모서리 GPS"
          formula={["경도 = TL + u·(TR−TL) + v·(BL−TL)", "위도도 같은 식"]}
        >
          <svg viewBox="0 0 240 180" className="h-full max-h-44 w-full">
            {[30, 70, 110, 150].map((y) => (
              <path
                key={y}
                d={`M0 ${y} H240`}
                stroke="rgb(255 255 255 / 0.05)"
              />
            ))}
            {[40, 100, 160, 220].map((x) => (
              <path
                key={x}
                d={`M${x} 0 V180`}
                stroke="rgb(255 255 255 / 0.05)"
              />
            ))}
            <polygon
              points={`${quad.tl} ${quad.tr} ${br} ${quad.bl}`}
              fill="rgb(52 211 153 / 0.06)"
              stroke="rgb(52 211 153 / 0.6)"
            />
            <path
              d={`M${pu[0]} ${pu[1]} L${p[0]} ${p[1]} M${pv[0]} ${pv[1]} L${p[0]} ${p[1]}`}
              stroke="rgb(251 191 36 / 0.6)"
              strokeDasharray="3 3"
            />
            <circle cx={p[0]} cy={p[1]} r="4" fill="rgb(251 191 36)" />
            <text
              x={p[0] + 7}
              y={p[1] + 4}
              fontSize="10"
              fill="rgb(253 230 138)"
            >
              위도·경도
            </text>
            {(
              [
                ["TL", quad.tl, -16, -6],
                ["TR", quad.tr, 4, -4],
                ["BL", quad.bl, -18, 12],
                ["BR", br, 4, 12],
              ] as const
            ).map(([l, [x, y], dx, dy]) => (
              <g key={l}>
                <circle cx={x} cy={y} r="2.5" fill="rgb(110 231 183)" />
                <text
                  x={x + dx}
                  y={y + dy}
                  fontSize="10"
                  fill="rgb(167 243 208)"
                >
                  {l}
                </text>
              </g>
            ))}
          </svg>
        </GeoStep>
      </div>
      <Note>
        뷰어가 도면을 지도에 얹을 때 쓰는 변환과 같은 식이라, 도면 위 라벨
        자리가 지도 위 마커 자리와 일치합니다. 도형 배치는 설명용입니다.
      </Note>
    </div>
  );
}

/* ───────── 단계 흐름 ───────── */

export type FlowStep = {
  label: string;
  sub?: string;
  tone?: "accent" | "human";
};

export function FlowDiagram({
  title,
  steps,
  metric,
  before,
  after,
}: {
  title: string;
  steps: FlowStep[];
  /** 전후 비교 지표 이름 */
  metric: string;
  before: { label: string; value: string };
  after: { label: string; value: string };
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <h4 className="mb-5 text-xl font-bold">{title}</h4>
      <ol className="flex items-stretch gap-2">
        {steps.map((s, i) => (
          <li key={s.label} className="flex flex-1 items-center gap-2">
            <div
              className={`flex h-full flex-1 flex-col gap-1 rounded-xl border p-3 ${
                s.tone === "accent"
                  ? "border-violet-400/40 bg-violet-400/10"
                  : s.tone === "human"
                    ? "border-amber-300/40 bg-amber-300/6"
                    : "border-white/10 bg-white/3"
              }`}
            >
              <span
                className={`font-mono text-[11px] ${
                  s.tone === "accent"
                    ? "text-violet-300"
                    : s.tone === "human"
                      ? "text-amber-300"
                      : "text-gray-500"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm leading-snug font-medium break-keep text-gray-100">
                {s.label}
              </span>
              {s.sub ? (
                <span className="text-[11px] leading-snug break-keep text-gray-500">
                  {s.sub}
                </span>
              ) : null}
            </div>
            {i < steps.length - 1 ? (
              <span className="text-gray-600">→</span>
            ) : null}
          </li>
        ))}
      </ol>
      <p className="mt-3 flex gap-5 text-xs text-gray-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-violet-400" /> 자동화한 단계
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm border border-amber-300" />{" "}
          사람이 판단하는 단계
        </span>
      </p>
      <div className="mt-auto flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/3 px-5 py-4">
        <span className="text-xs text-gray-500">{metric}</span>
        <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-6">
          <div className="flex flex-col items-end gap-1">
            <span className="text-sm text-gray-400">{before.label}</span>
            <span className="font-mono text-3xl font-semibold text-rose-300">
              {before.value}
            </span>
          </div>
          <svg
            viewBox="0 0 56 20"
            className="h-5 w-14 text-gray-400"
            aria-label="에서"
          >
            <path
              d="M2 10 H50 M42 3 L52 10 L42 17"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="flex flex-col items-start gap-1">
            <span className="text-sm text-gray-400">{after.label}</span>
            <span className="font-mono text-3xl font-semibold text-emerald-300">
              {after.value}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
