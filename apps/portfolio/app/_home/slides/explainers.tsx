/**
 * 밝은 설명 도식 — 사례의 주제를 그림으로 이해시키는 용도(수치 막대 대신).
 * 사이트 슬라이드 장(`Section.figure`)과 PDF 포트폴리오 사례 장(`CaseStudy.figure`)이 함께 쓴다.
 * 강조색은 `--fig-accent`·`--fig-tint`(없으면 청록)로 받아, 장마다 묶음 색을 따른다.
 * PDF 뷰어에서 상자처럼 보이지 않도록 투명도·필터·그라디언트는 쓰지 않는다.
 * 점·칸 배치는 설명용이고, 숫자는 사례 기록(data.ts)의 값만 적는다.
 */

const ACC = "var(--fig-accent, #0e7490)";
const TINT = "var(--fig-tint, #ecfeff)";
const INK = "#0f172a";
const SUB = "#475569";
const FAINT = "#94a3b8";
const LINE = "#cbd5e1";
const PANEL = "#f1f5f9";
const WARN = "#b45309";
const WARN_TINT = "#fffbeb";

const r1 = (n: number) => Math.round(n * 10) / 10;

function Svg({
  w,
  h,
  label,
  children,
}: {
  w: number;
  h: number;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={label}
      style={{ width: "100%", height: "auto", maxHeight: "100%" }}
    >
      {children}
    </svg>
  );
}

function T({
  x,
  y,
  children,
  size = 10,
  weight = 400,
  c = INK,
  anchor = "start",
  mono,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  size?: number;
  weight?: number;
  c?: string;
  anchor?: "start" | "middle" | "end";
  mono?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={weight}
      textAnchor={anchor}
      fontFamily={mono ? "ui-monospace, monospace" : undefined}
      style={{ fill: c }}
    >
      {children}
    </text>
  );
}

function Arrow({
  x1,
  y1,
  x2,
  y2,
  c = SUB,
  w = 1.2,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  c?: string;
  w?: number;
}) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p = (d: number) =>
    `${r1(x2 - 5 * Math.cos(a + d))},${r1(y2 - 5 * Math.sin(a + d))}`;
  return (
    <g style={{ stroke: c, fill: "none" }} strokeWidth={w}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <path d={`M${p(-0.45)} L${x2},${y2} L${p(0.45)}`} />
    </g>
  );
}

/** 지도 핀 — 끝이 (x, y) */
function Pin({
  x,
  y,
  s = 1,
  c = ACC,
}: {
  x: number;
  y: number;
  s?: number;
  c?: string;
}) {
  const k = (n: number) => r1(n * s);
  return (
    <g>
      <path
        d={`M${r1(x)},${r1(y)} c${k(-2.2)},${k(-3)} ${k(-3.6)},${k(-4.4)} ${k(-3.6)},${k(-6.4)} a${k(3.6)},${k(3.6)} 0 1 1 ${k(7.2)},0 c0,${k(2)} ${k(-1.4)},${k(3.4)} ${k(-3.6)},${k(6.4)}z`}
        style={{ fill: c }}
        stroke="#ffffff"
        strokeWidth={0.5}
      />
      <circle cx={r1(x)} cy={r1(y - 6.4 * s)} r={k(1.3)} fill="#ffffff" />
    </g>
  );
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ───────── 마커 LOD — 파노라마 지점 1,350개 → 줌 16에서 101개 ───────── */

const MAP_W = 150;
const MAP_H = 132;
const ROADS: [number, number][][] = [
  [
    [0, 30],
    [150, 46],
  ],
  [
    [8, 120],
    [150, 90],
  ],
  [
    [70, 0],
    [62, 132],
  ],
  [
    [0, 80],
    [104, 70],
  ],
];
/** 촬영 경로(도로)를 따라 몰린 지점 — 고정 시드 */
const SPOTS = (() => {
  const rand = mulberry32(11);
  const out: [number, number][] = [];
  for (let i = 0; i < 120; i++) {
    const [[x1, y1], [x2, y2]] = ROADS[i % ROADS.length];
    const t = rand();
    out.push([
      Math.min(
        MAP_W - 5,
        Math.max(5, x1 + (x2 - x1) * t + (rand() - 0.5) * 10),
      ),
      Math.min(
        MAP_H - 2,
        Math.max(9, y1 + (y2 - y1) * t + (rand() - 0.5) * 10),
      ),
    ]);
  }
  return out;
})();
const CELL = 18.75;
/** 화면 칸(설명용 8 × 7)마다 처음 만난 지점 하나 */
const REPS = (() => {
  const seen = new Set<string>();
  return SPOTS.filter(([x, y]) => {
    const key = `${Math.floor(x / CELL)}:${Math.floor((y - 6) / CELL)}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
})();

function MiniMap({
  x,
  y,
  grid,
  children,
}: {
  x: number;
  y: number;
  grid?: boolean;
  children: React.ReactNode;
}) {
  return (
    <g transform={`translate(${x},${y})`}>
      <rect width={MAP_W} height={MAP_H} rx={6} fill="#e6edf2" />
      {ROADS.map((r) => (
        <polyline
          key={r.join()}
          points={r.map((p) => p.join(",")).join(" ")}
          fill="none"
          stroke="#ffffff"
          strokeWidth={5}
        />
      ))}
      {grid
        ? Array.from({ length: 7 }, (_, i) => (
            <line
              key={`v${i}`}
              x1={r1((i + 1) * CELL)}
              x2={r1((i + 1) * CELL)}
              y1={0}
              y2={MAP_H}
              stroke="#b8c6d2"
              strokeWidth={0.6}
              strokeDasharray="2 2"
            />
          )).concat(
            Array.from({ length: 6 }, (_, i) => (
              <line
                key={`h${i}`}
                y1={r1(6 + (i + 1) * CELL)}
                y2={r1(6 + (i + 1) * CELL)}
                x1={0}
                x2={MAP_W}
                stroke="#b8c6d2"
                strokeWidth={0.6}
                strokeDasharray="2 2"
              />
            )),
          )
        : null}
      {children}
    </g>
  );
}

export function LodFigure() {
  return (
    <Svg
      w={320}
      h={232}
      label="마커 LOD: 개요 화면에서 파노라마 지점 1,350개를 칸마다 대표 하나씩 101개로 줄여 그린다"
    >
      <Pin x={6} y={14} s={1.2} />
      <T x={15} y={12} c={SUB}>
        마커 = 파노라마 촬영 지점을 지도에 찍은 핀
      </T>
      <MiniMap x={0} y={22}>
        {SPOTS.map(([x, y], i) => (
          <Pin key={i} x={x} y={y} s={0.8} c="#64748b" />
        ))}
      </MiniMap>
      <MiniMap x={170} y={22} grid>
        {REPS.map(([x, y], i) => (
          <Pin key={i} x={x} y={y} s={1} />
        ))}
      </MiniMap>
      <Arrow x1={153} y1={88} x2={167} y2={88} />
      <T x={0} y={170} weight={700}>
        줌 16 개요 · LOD 전
      </T>
      <T x={0} y={184} c={SUB} size={9.5}>
        1,350개를 모두 겹쳐 그림
      </T>
      <T x={170} y={170} weight={700} c={ACC}>
        칸마다 대표 1개
      </T>
      <T x={170} y={184} c={SUB} size={9.5}>
        101개만 그림 (칸 약 44px)
      </T>
      <line x1={0} x2={320} y1={196} y2={196} stroke={LINE} strokeWidth={0.8} />
      <T x={0} y={211} size={9.5} weight={600}>
        확대해 줌 18 이상이 되면 모든 지점을 다시 보여 줍니다.
      </T>
      <T x={0} y={225} size={9} c={SUB}>
        네이버 부동산 지도처럼 멀리선 간추리고, 가까이선 하나씩
      </T>
    </Svg>
  );
}

/* ───────── 벡터 지도 · 래스터 지도 · 확대 동작 ───────── */

function Screen({
  x,
  y,
  w = 66,
  h = 44,
  children,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  children?: React.ReactNode;
}) {
  return (
    <g transform={`translate(${x},${y})`}>
      <rect
        width={w}
        height={h}
        rx={3}
        fill="#ffffff"
        stroke={INK}
        strokeWidth={1.2}
      />
      {children}
    </g>
  );
}

/** 이미지 타일 n × n — 서버가 그려 둔 지도 조각 */
function Tiles({
  x,
  y,
  size,
  n,
  fills,
}: {
  x: number;
  y: number;
  size: number;
  n: number;
  fills: string[];
}) {
  const s = size / n;
  return (
    <g>
      {Array.from({ length: n * n }, (_, i) => (
        <rect
          key={i}
          x={r1(x + (i % n) * s)}
          y={r1(y + Math.floor(i / n) * s)}
          width={r1(s - 1)}
          height={r1(s - 1)}
          fill={fills[i % fills.length]}
        />
      ))}
    </g>
  );
}

const TILE_FILLS = ["#cfe3d6", "#d9e6ee", "#e3ead9", "#d6e1ea"];

function Badge({
  x,
  y,
  lines,
  tone,
}: {
  x: number;
  y: number;
  lines: string[];
  tone: "warn" | "ok";
}) {
  return (
    <g transform={`translate(${x},${y})`}>
      <rect
        width={100}
        height={36}
        rx={4}
        style={{
          fill: tone === "warn" ? WARN_TINT : TINT,
          stroke: tone === "warn" ? "#fcd34d" : ACC,
        }}
        strokeWidth={0.8}
      />
      {lines.map((l, i) => (
        <T
          key={l}
          x={8}
          y={15 + i * 13}
          size={9}
          weight={i === 0 ? 700 : 400}
          c={tone === "warn" ? WARN : ACC}
        >
          {l}
        </T>
      ))}
    </g>
  );
}

const VECTOR_PTS: [number, number][] = [
  [6, 34],
  [22, 20],
  [40, 26],
  [60, 10],
  [10, 8],
  [26, 6],
  [28, 16],
  [12, 17],
];

export function RasterFigure() {
  return (
    <Svg
      w={320}
      h={222}
      label="벡터 지도는 기기가 모양 데이터를 직접 그리고, 래스터 지도는 서버가 그려 둔 이미지 타일을 붙인다. 확대 동작 중에는 늘려 보여 주고 멈춘 뒤 한 번만 다시 그린다"
    >
      {/* 벡터 */}
      <T x={0} y={10} weight={700}>
        벡터 지도
      </T>
      <T x={52} y={10} c={SUB} size={9.5}>
        도로·건물 모양 데이터를 기기가 직접 그림
      </T>
      <g transform="translate(0,17)">
        <rect width={66} height={42} rx={3} fill={PANEL} />
        <polyline
          points="6,34 22,20 40,26 60,10"
          fill="none"
          stroke={SUB}
          strokeWidth={1}
        />
        <polygon
          points="10,8 26,6 28,16 12,17"
          fill="none"
          stroke={SUB}
          strokeWidth={1}
        />
        {VECTOR_PTS.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={1.6} fill={SUB} />
        ))}
      </g>
      <Arrow x1={70} y1={38} x2={100} y2={38} />
      <T x={85} y={32} size={8} c={SUB} anchor="middle">
        매번
      </T>
      <Screen x={104} y={17} h={42}>
        <polyline
          points="6,34 22,20 40,26 60,10"
          fill="none"
          stroke="#9fb3c4"
          strokeWidth={3}
        />
        <polygon points="10,8 26,6 28,16 12,17" fill="#c9d6e2" />
      </Screen>
      <Badge
        x={220}
        y={20}
        tone="warn"
        lines={["GPU 가속 미지원이면", "CPU가 그려 느림"]}
      />

      {/* 래스터 */}
      <T x={0} y={78} weight={700} c={ACC}>
        래스터 지도
      </T>
      <T x={62} y={78} c={SUB} size={9.5}>
        서버가 미리 그려 둔 이미지 타일을 붙이기만
      </T>
      <g transform="translate(0,85)">
        {[0, 15, 30].map((y) => (
          <g key={y}>
            <rect
              x={8}
              y={y}
              width={50}
              height={12}
              rx={2}
              fill={PANEL}
              stroke={LINE}
            />
            <circle cx={15} cy={y + 6} r={1.6} style={{ fill: ACC }} />
          </g>
        ))}
      </g>
      <Arrow x1={70} y1={106} x2={100} y2={106} />
      <T x={85} y={100} size={8} c={SUB} anchor="middle">
        타일
      </T>
      <Screen x={104} y={85} h={42}>
        <Tiles x={4} y={3} size={36} n={2} fills={TILE_FILLS} />
        <Tiles x={41} y={3} size={18} n={1} fills={["#d9e6ee"]} />
        <Tiles x={41} y={21} size={18} n={1} fills={["#cfe3d6"]} />
      </Screen>
      <Badge
        x={220}
        y={88}
        tone="ok"
        lines={["붙이기만 하니", "CPU로도 가벼움"]}
      />

      {/* 확대 동작 */}
      <line x1={0} x2={320} y1={138} y2={138} stroke={LINE} strokeWidth={0.8} />
      <T x={0} y={153} weight={700}>
        지도 확대 동작 중
      </T>
      <T x={82} y={153} c={SUB} size={9.5}>
        늘려 보여 주고, 200ms 멈추면 한 번만 새로 그림
      </T>
      <Screen x={0} y={161} w={84} h={44}>
        <Tiles x={4} y={4} size={36} n={2} fills={TILE_FILLS} />
        <Tiles x={40} y={4} size={18} n={1} fills={["#d9e6ee"]} />
        <Tiles x={40} y={22} size={18} n={1} fills={["#e3ead9"]} />
        <Tiles x={58} y={4} size={18} n={1} fills={["#cfe3d6"]} />
        <Tiles x={58} y={22} size={18} n={1} fills={["#d6e1ea"]} />
      </Screen>
      <Arrow x1={88} y1={183} x2={114} y2={183} />
      <Screen x={118} y={161} w={84} h={44}>
        <Tiles x={2} y={2} size={40} n={1} fills={["#dde9e1"]} />
        <Tiles x={43} y={2} size={40} n={1} fills={["#e2eaf0"]} />
        <rect
          x={0}
          y={0}
          width={84}
          height={44}
          rx={3}
          fill="none"
          stroke={INK}
          strokeWidth={1.2}
        />
      </Screen>
      <Arrow x1={206} y1={183} x2={232} y2={183} />
      <Screen x={236} y={161} w={84} h={44}>
        <Tiles x={3} y={3} size={38} n={4} fills={TILE_FILLS} />
        <Tiles x={42} y={3} size={38} n={4} fills={[...TILE_FILLS].reverse()} />
      </Screen>
      <T x={42} y={217} size={9} c={SUB} anchor="middle">
        지금 화면
      </T>
      <T x={160} y={217} size={9} c={SUB} anchor="middle">
        확대 중: 늘려서 보여 줌
      </T>
      <T x={278} y={217} size={9} c={ACC} anchor="middle" weight={600}>
        멈추면 새로 그림
      </T>
    </Svg>
  );
}

/* ───────── CAD 도면 라벨 → 위도·경도 ───────── */

export function GeorefFigure() {
  // 같은 점(가로 64%, 세로 40%)을 도면과 지도에 그린다 — 비율 값은 설명용
  const u = 0.64;
  const v = 0.4;
  const D = { x: 0, y: 18, w: 136, h: 96 };
  const px = D.x + D.w * u;
  const py = D.y + D.h * v;
  const q = { tl: [200, 44], tr: [300, 26], br: [312, 96], bl: [210, 112] };
  const lerp = (a: number[], b: number[], t: number) => [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
  ];
  const top = lerp(q.tl, q.tr, u);
  const bottom = lerp(q.bl, q.br, u);
  const [gx, gy] = lerp(top, bottom, v);
  return (
    <Svg
      w={320}
      h={206}
      label="CAD 도면 파일에서 설비번호 라벨이 도면 안 어디쯤인지 비율로 구하고, 네 모서리 GPS 사이 같은 비율 지점을 위도·경도로 삼는다"
    >
      <T x={0} y={10} weight={700}>
        ① DXF 도면 속 라벨 자리
      </T>
      <rect
        x={D.x}
        y={D.y}
        width={D.w}
        height={D.h}
        rx={3}
        fill={PANEL}
        stroke={LINE}
      />
      {[
        [22, 40, 8],
        [46, 92, 6],
        [112, 92, 9],
        [118, 36, 5],
        [30, 72, 5],
      ].map(([cx, cy, r]) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={FAINT}
        />
      ))}
      <line
        x1={D.x}
        x2={px}
        y1={py}
        y2={py}
        style={{ stroke: ACC }}
        strokeDasharray="3 2"
      />
      <line
        x1={px}
        x2={px}
        y1={D.y}
        y2={py}
        style={{ stroke: ACC }}
        strokeDasharray="3 2"
      />
      <T x={r1(px / 2)} y={r1(py - 4)} size={8.5} c={ACC} anchor="middle">
        가로 64%
      </T>
      <T x={r1(px + 4)} y={r1(D.y + 14)} size={8.5} c={ACC}>
        세로 40%
      </T>
      <rect
        x={r1(px - 3)}
        y={r1(py - 3)}
        width={6}
        height={6}
        style={{ fill: ACC }}
      />
      <T x={r1(px + 5)} y={r1(py + 12)} size={8.5} weight={700}>
        설비번호
      </T>

      <Arrow x1={142} y1={66} x2={176} y2={66} c={ACC} w={1.4} />
      <T x={159} y={58} size={8.5} c={ACC} anchor="middle" weight={700}>
        ② 비율
      </T>

      <T x={184} y={10} weight={700}>
        ③ 지도 위 위도·경도
      </T>
      <rect x={184} y={18} width={136} height={104} rx={3} fill="#e4ece6" />
      <polygon
        points={[q.tl, q.tr, q.br, q.bl].map((p) => p.join(",")).join(" ")}
        fill="#f8fafc"
        style={{ stroke: ACC }}
        strokeWidth={1}
      />
      {[q.tl, q.tr, q.br, q.bl].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={2.6} style={{ fill: ACC }} />
      ))}
      <T x={198} y={38} size={8} c={SUB}>
        네 모서리 GPS
      </T>
      <Pin x={r1(gx)} y={r1(gy)} s={1.4} />

      <line x1={0} x2={320} y1={134} y2={134} stroke={LINE} strokeWidth={0.8} />
      {[
        "① DXF 설비번호 레이어에서 라벨 문자열·좌표(mm)를 읽고",
        "② 도면 전체 대비 비율로 바꾼 뒤(예: 가로 64%, 세로 40%)",
        "③ 네 모서리 GPS 사이 같은 비율 지점을 위도·경도로",
      ].map((l, i) => (
        <T key={l} x={0} y={150 + i * 15} size={9.5} c={SUB}>
          {l}
        </T>
      ))}
      <T x={0} y={200} size={9.5} weight={700} c={ACC}>
        라벨 3,084개 → 설비별 GPS 좌표
      </T>
    </Svg>
  );
}

/* ───────── AI 빌더 — 요청 명령에서 템플릿 저장까지 ───────── */

function Chip({
  x,
  y,
  w,
  children,
}: {
  x: number;
  y: number;
  w: number;
  children: React.ReactNode;
}) {
  return (
    <g transform={`translate(${x},${y})`}>
      <rect width={w} height={20} rx={4} fill="#ffffff" stroke={LINE} />
      <T x={7} y={13.5} size={9}>
        {children}
      </T>
    </g>
  );
}

export function AgentFigure() {
  return (
    <Svg
      w={320}
      h={236}
      label="템플릿 편집기와 AI 에이전트가 AG-UI SSE 이벤트로 상태를 주고받고, 저장할 때 클라이언트가 계층 순서대로 API를 호출한다"
    >
      <rect
        x={0}
        y={0}
        width={160}
        height={124}
        rx={6}
        fill={PANEL}
        stroke={LINE}
      />
      <T x={8} y={15} weight={700} size={10}>
        템플릿 편집기 · Next.js 14
      </T>
      <Chip x={8} y={22} w={144}>
        CopilotKit 채팅 · 요청 명령
      </Chip>
      <Chip x={8} y={47} w={144}>
        화면 상태 · 패널·필드 즉시 표시
      </Chip>
      <Chip x={8} y={72} w={144}>
        {"임시 ID · 'AI' 칩 · 자동 포커스"}
      </Chip>
      <T x={8} y={112} size={8.5} c={SUB}>
        전처리: 서버 값과 깊은 병합(deep merge)
      </T>

      <rect
        x={236}
        y={14}
        width={84}
        height={58}
        rx={6}
        style={{ fill: TINT, stroke: ACC }}
      />
      <T x={278} y={40} weight={700} c={ACC} anchor="middle">
        AI 에이전트
      </T>
      <T x={278} y={55} size={8.5} c={SUB} anchor="middle">
        LLM
      </T>

      <Arrow x1={162} y1={32} x2={233} y2={32} />
      <T x={198} y={26} size={8.5} c={SUB} anchor="middle">
        요청
      </T>
      <Arrow x1={234} y1={58} x2={163} y2={58} c={ACC} w={1.6} />
      <T x={198} y={72} size={8.5} c={ACC} anchor="middle" weight={700}>
        AG-UI SSE
      </T>
      <T x={198} y={83} size={7.5} c={ACC} anchor="middle" mono>
        STATE_SNAPSHOT
      </T>

      <Arrow x1={80} y1={126} x2={80} y2={150} c={ACC} w={1.4} />
      <T x={86} y={142} size={9} c={ACC} weight={700}>
        저장
      </T>

      <rect
        x={0}
        y={152}
        width={226}
        height={80}
        rx={6}
        fill="#ffffff"
        style={{ stroke: ACC }}
      />
      <T x={8} y={168} weight={700}>
        계층 순서대로 API 호출
      </T>
      <T x={8} y={186} size={9} c={INK}>
        페이지 → 그리드 → 패널 → 섹션 → 행 → 필드
      </T>
      <T x={8} y={203} size={9} c={SUB}>
        임시 ID를 실제 ID로 바꾸며 저장
      </T>
      <T x={8} y={218} size={9} c={SUB}>
        일부 실패하면 성공한 항목은 건너뛰고 재시도
      </T>

      <Arrow x1={228} y1={192} x2={250} y2={192} />
      <g transform="translate(254,170)">
        <path
          d="M0,6 a32,6 0 0 0 64,0 v34 a32,6 0 0 1 -64,0 z"
          fill={PANEL}
          stroke={INK}
        />
        <ellipse cx={32} cy={6} rx={32} ry={6} fill="#ffffff" stroke={INK} />
        <T x={32} y={30} size={9} anchor="middle" weight={700}>
          서비스 DB
        </T>
      </g>
    </Svg>
  );
}

/* ───────── 정적 페이지 여러 개 → 동적 페이지 하나 ───────── */

function Bars({ x, y, w, n }: { x: number; y: number; w: number; n: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <rect
          key={i}
          x={x}
          y={y + i * 9}
          width={w - (i === n - 1 ? 18 : 0)}
          height={5}
          rx={2}
          fill={LINE}
        />
      ))}
    </g>
  );
}

export function RefactorFigure() {
  const pages = ["상태 A", "상태 B", "상태 C"];
  return (
    <Svg
      w={320}
      h={234}
      label="상태마다 따로 있던 정적 페이지를, 공통 흐름 하나에 상태별 차이만 주입하는 동적 페이지로 바꾼다"
    >
      <T x={0} y={10} weight={700}>
        개선 전 — 상태마다 정적 페이지
      </T>
      {pages.map((p, i) => (
        <g key={p} transform={`translate(${i * 112},18)`}>
          <rect width={96} height={74} rx={4} fill="#ffffff" stroke={LINE} />
          <rect width={96} height={15} rx={4} fill={PANEL} />
          <T x={7} y={11} size={8.5} weight={700}>
            {p} 페이지
          </T>
          <Bars x={7} y={22} w={82} n={3} />
          <rect
            x={7}
            y={52}
            width={50}
            height={14}
            rx={3}
            fill={WARN_TINT}
            stroke="#fcd34d"
          />
          <T x={12} y={62} size={7.5} c={WARN}>
            상태별 UI·로직
          </T>
        </g>
      ))}
      <T x={0} y={108} size={9} c={WARN} weight={600}>
        같은 공통 흐름이 페이지마다 복사돼, 바꿀 때 여러 파일을 함께 수정
      </T>

      <line x1={0} x2={320} y1={118} y2={118} stroke={LINE} strokeWidth={0.8} />
      <T x={0} y={134} weight={700} c={ACC}>
        개선 후 — 동적 페이지 하나에 차이만 주입
      </T>
      <g transform="translate(0,142)">
        <rect
          width={200}
          height={74}
          rx={4}
          fill="#ffffff"
          style={{ stroke: ACC }}
        />
        <rect width={200} height={15} rx={4} style={{ fill: TINT }} />
        <T x={7} y={11} size={8.5} weight={700} c={ACC}>
          동적 페이지 · 공통 흐름 한 곳
        </T>
        <Bars x={7} y={22} w={186} n={3} />
        <rect
          x={7}
          y={50}
          width={186}
          height={18}
          rx={3}
          fill="#ffffff"
          style={{ stroke: ACC }}
          strokeDasharray="3 2"
        />
        <T x={100} y={62} size={8.5} c={ACC} anchor="middle">
          상태별 차이가 들어갈 자리
        </T>
      </g>
      {pages.map((p, i) => {
        const y = 146 + i * 24;
        return (
          <g key={p}>
            <rect
              x={236}
              y={y}
              width={84}
              height={18}
              rx={9}
              fill={WARN_TINT}
              stroke="#fcd34d"
            />
            <T x={278} y={y + 12.5} size={8.5} c={WARN} anchor="middle">
              {p} 구현
            </T>
            <Arrow x1={234} y1={y + 9} x2={196} y2={201} c={FAINT} w={1} />
          </g>
        );
      })}
      <T x={0} y={230} size={9} c={SUB}>
        Template Method처럼 틀(공통 흐름)은 하나, 상태별 차이만 주입
      </T>
    </Svg>
  );
}
