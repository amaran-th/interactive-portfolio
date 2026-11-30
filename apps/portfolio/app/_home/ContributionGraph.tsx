import type { Contributions } from "./feeds";

const LEVEL_COLORS = [
  "rgba(255,255,255,0.06)",
  "#0e4429",
  "#006d32",
  "#26a641",
  "#39d353",
];
const CELL = 11;
const GAP = 2;

/** 최근 weeks주를 일~토 7행 격자로 그린다 */
export default function ContributionGraph({
  data,
  weeks = 20,
}: {
  data: Contributions;
  weeks?: number;
}) {
  const last = new Date(`${data.days[data.days.length - 1].date}T00:00:00Z`);
  // 마지막 주의 일요일부터 거꾸로 weeks주
  const start = new Date(last);
  start.setUTCDate(start.getUTCDate() - last.getUTCDay() - (weeks - 1) * 7);
  const startKey = start.toISOString().slice(0, 10);
  const shown = data.days.filter((d) => d.date >= startKey);

  const cells = shown.map((d) => {
    const t = new Date(`${d.date}T00:00:00Z`);
    const week = Math.floor((t.getTime() - start.getTime()) / (7 * 86400000));
    return { ...d, x: week * (CELL + GAP), y: t.getUTCDay() * (CELL + GAP) };
  });
  const width = weeks * (CELL + GAP) - GAP;
  const height = 7 * (CELL + GAP) - GAP;
  const recent = shown.reduce((n, d) => n + d.count, 0);

  return (
    <figure className="flex flex-col gap-2" style={{ maxWidth: width }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        role="img"
        aria-label={`최근 ${weeks}주 GitHub 기여 ${recent}회`}
      >
        {cells.map((c) => (
          <rect
            key={c.date}
            x={c.x}
            y={c.y}
            width={CELL}
            height={CELL}
            rx="2"
            fill={LEVEL_COLORS[c.level] ?? LEVEL_COLORS[0]}
          >
            <title>{`${c.date} · ${c.count}회`}</title>
          </rect>
        ))}
      </svg>
      <figcaption className="flex items-center justify-between text-[11px] text-gray-500">
        <span>
          최근 {weeks}주{" "}
          <span className="font-mono text-gray-300">{recent}</span> · 1년{" "}
          <span className="font-mono text-gray-300">{data.total}</span>
        </span>
        <span className="flex items-center gap-1">
          적음
          {LEVEL_COLORS.map((c) => (
            <span
              key={c}
              className="size-2.5 rounded-[2px]"
              style={{ background: c }}
            />
          ))}
          많음
        </span>
      </figcaption>
    </figure>
  );
}
