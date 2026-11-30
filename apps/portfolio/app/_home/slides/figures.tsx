/**
 * 밝은 슬라이드용 정적 도식. 실제 코드·스키마에 있는 이름만 쓴다.
 * `LightFigure`가 id(`FigureId`)로 고른다 — 사이트 장(`Section.figure`)과 PDF 덱(`CaseStudy.figure`)이 함께 쓴다.
 */
import type { FigureId } from "../data";
import {
  AgentFigure,
  GeorefFigure,
  LodFigure,
  RasterFigure,
  RefactorFigure,
} from "./explainers";

/* ───────── 두레 ERD — 2024.01 직접 작성한 schema.sql 기준 ───────── */

type Col = { name: string; fk?: boolean };
type Table = { name: string[]; c: number; r: number; cols: Col[] };

const COL_W = 120;
const ROW_H = 120;
const BOX_W = 108;
const BOX_H = 78;
const PAD = 6;

const TABLES: Record<string, Table> = {
  garden: {
    name: ["garden"],
    c: 1,
    r: 0,
    cols: [
      { name: "team_id", fk: true },
      { name: "member_id", fk: true },
      { name: "contribution_id" },
      { name: "contributed_date" },
    ],
  },
  crop: {
    name: ["crop"],
    c: 3,
    r: 0,
    cols: [{ name: "name" }, { name: "image_url" }],
  },
  member: {
    name: ["member"],
    c: 0,
    r: 1,
    cols: [{ name: "google_id" }, { name: "email" }, { name: "name" }],
  },
  team_member: {
    name: ["team_member"],
    c: 1,
    r: 1,
    cols: [
      { name: "team_id", fk: true },
      { name: "member_id", fk: true },
    ],
  },
  team: {
    name: ["team"],
    c: 2,
    r: 1,
    cols: [{ name: "name" }, { name: "description" }],
  },
  study: {
    name: ["study"],
    c: 3,
    r: 1,
    cols: [
      { name: "team_id", fk: true },
      { name: "crop_id", fk: true },
      { name: "status" },
      { name: "start_date" },
    ],
  },
  participant: {
    name: ["participant"],
    c: 2,
    r: 2,
    cols: [
      { name: "study_id", fk: true },
      { name: "member_id", fk: true },
      { name: "is_completed" },
    ],
  },
  pci: {
    name: ["participant_", "curriculum_item"],
    c: 3,
    r: 2,
    cols: [
      { name: "participant_id", fk: true },
      { name: "curriculum_item_id", fk: true },
      { name: "is_checked" },
    ],
  },
  curriculum_item: {
    name: ["curriculum_item"],
    c: 4,
    r: 2,
    cols: [{ name: "study_id", fk: true }, { name: "name" }, { name: "order" }],
  },
};

const left = (t: Table) => PAD + t.c * COL_W;
const top = (t: Table) => PAD + t.r * ROW_H;
const cx = (t: Table) => left(t) + BOX_W / 2;
const cy = (t: Table) => top(t) + BOX_H / 2;

/** 관계선: 두 표의 중심을 잇거나(직선) 꺾어서(elbow) 잇는다. 표가 위에 그려져 선 끝을 가린다. */
function edges() {
  const T = TABLES;
  const line = (a: Table, b: Table) => `M${cx(a)},${cy(a)} L${cx(b)},${cy(b)}`;
  return [
    line(T.member, T.team_member),
    line(T.team_member, T.team),
    line(T.team, T.study),
    line(T.study, T.crop),
    line(T.participant, T.study),
    line(T.participant, T.pci),
    line(T.pci, T.curriculum_item),
    // garden → member, garden → team
    `M${cx(T.garden)},${cy(T.garden)} H${cx(T.member)} V${cy(T.member)}`,
    `M${cx(T.garden)},${cy(T.garden)} H${cx(T.team)} V${cy(T.team)}`,
    // member → participant (아래로 내려가 오른쪽으로)
    `M${cx(T.member)},${cy(T.member)} V${cy(T.participant)} H${cx(T.participant)}`,
    // study → curriculum_item (오른쪽으로 가서 아래로)
    `M${cx(T.study)},${cy(T.study)} H${cx(T.curriculum_item)} V${cy(T.curriculum_item)}`,
  ];
}

export function ErdFigure() {
  const W = PAD * 2 + 4 * COL_W + BOX_W;
  const H = PAD * 2 + 2 * ROW_H + BOX_H;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width={W}
      height={H}
      role="img"
      aria-label="두레 초기 ERD: member, team, team_member, study, crop, participant, curriculum_item, participant_curriculum_item, garden"
      style={{ maxWidth: "100%", height: "auto" }}
    >
      {edges().map((d) => (
        <path key={d} d={d} fill="none" stroke="#8fb0d3" strokeWidth={1.5} />
      ))}
      {Object.entries(TABLES).map(([k, t]) => {
        const headH = t.name.length > 1 ? 30 : 19;
        return (
          <g key={k} transform={`translate(${left(t)},${top(t)})`}>
            <rect
              width={BOX_W}
              height={BOX_H}
              rx={5}
              fill="#ffffff"
              stroke="#b9cde4"
            />
            <path
              d={`M0,5 a5,5 0 0 1 5,-5 h${BOX_W - 10} a5,5 0 0 1 5,5 v${headH - 5} h-${BOX_W} z`}
              fill="#e3edf8"
            />
            {t.name.map((n, i) => (
              <text
                key={n}
                x={7}
                y={13 + i * 11}
                fontSize={10.5}
                fontWeight={700}
                fill="#1f2733"
              >
                {n}
              </text>
            ))}
            {t.cols.map((c, i) => (
              <text
                key={c.name}
                x={7}
                y={headH + 13 + i * 13}
                fontSize={9.5}
                fill={c.fk ? "#3d6f9f" : "#56657a"}
                fontWeight={c.fk ? 600 : 400}
              >
                {c.name}
                {c.fk ? " (FK)" : ""}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

/** PDF 덱 그림 위에 붙는 한 줄 제목 */
export const FIGURE_TITLES: Record<FigureId, string> = {
  "doore-erd": "두레 초기 ERD",
  "gis-lod": "마커 LOD — 멀리 볼 땐 대표 지점만",
  "gis-raster": "벡터 지도와 래스터 지도, 그리고 확대 동작",
  "gis-georef": "도면 위 라벨 자리를 위도·경도로",
  "agent-arch": "요청 명령이 템플릿으로 저장되기까지",
  "refactor-inject": "정적 페이지 여러 개 → 동적 페이지 하나",
};

export function LightFigure({ id }: { id: FigureId }) {
  switch (id) {
    case "doore-erd":
      return <ErdFigure />;
    case "gis-lod":
      return <LodFigure />;
    case "gis-raster":
      return <RasterFigure />;
    case "gis-georef":
      return <GeorefFigure />;
    case "agent-arch":
      return <AgentFigure />;
    case "refactor-inject":
      return <RefactorFigure />;
  }
}
