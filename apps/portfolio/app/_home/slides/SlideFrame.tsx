/** 슬라이드 한 장의 고정 크기. 화면에서는 통째로 줄여 보여 주고, 인쇄(PDF)에서는 이 크기 그대로 한 쪽이 된다. */
export const SLIDE_W = 960;
export const SLIDE_H = 540;

/**
 * - light: 본문 장
 * - cover: 프로젝트 표지
 * - dark: 기존 도식(어두운 배경용으로 그린 것)을 담는 장
 */
export type SlideTheme = "light" | "cover" | "dark";

export type SlideData = {
  /** 슬라이드 아래 칩에 보이는 짧은 이름 */
  label: string;
  /** 큰 제목. 없으면 제목 줄 없이 본문만 */
  title?: string;
  /** 제목 앞 번호 */
  num?: number;
  theme?: SlideTheme;
  node: React.ReactNode;
};

/**
 * 프로젝트별 슬라이드 양식. 원래 발표 자료가 있으면 그 양식을, 없으면 서비스 디자인을 따른다.
 * - aigen: 본인이 만든 포트폴리오 PPT 양식(실무 프로젝트 기본)
 * - grad: Safe Catcher 졸업과제 발표 양식 — 흑백, 제목 왼쪽 굵은 막대, 아래 짙은 띠
 * - didim: 코딩지옥 디딤돌 발표 양식 — 회색 블록, 아주 굵은 제목, 파란 번호
 * - doore: 두레 서비스 색(녹색·주황)
 * - kerdy: Kerdy 발표 자료 양식 — 민트 배경, 흰 둥근 카드, 로고 + "Kerdy | 제목"
 */
export type SlideLook = "aigen" | "grad" | "didim" | "doore" | "kerdy";

type Vars = Record<`--${string}`, string>;

const BASE: Vars = {
  "--s-card": "#ffffff",
  "--s-before-bg": "#fbf3f3",
  "--s-before-line": "#ecd0d0",
  "--s-bad": "#b84a4a",
  "--c-line": "rgba(255,255,255,0.15)",
  "--c-ink": "#ffffff",
};

const LOOKS: Record<SlideLook, Vars> = {
  aigen: {
    ...BASE,
    "--s-bg": "#f4f7fc",
    "--s-ink": "#1f2733",
    "--s-bar": "#5b8fc0",
    "--s-kicker": "#4f7fae",
    "--s-accent": "#2f6aa3",
    "--s-line": "#dbe3ee",
    "--s-faint": "#8a9bb0",
    "--s-muted": "#5d6b7e",
    "--s-caption": "#5b95cf",
    "--s-soft": "#eaf1fa",
    "--s-soft-line": "#8fb0d3",
    "--s-arrow": "#5b8fc0",
    "--c-bg": "#253a4e",
    "--c-bar": "#5b8fc0",
    "--c-accent": "#7fb2e5",
    "--c-text": "#e6eef6",
    "--c-panel": "#35566f",
  },
  grad: {
    ...BASE,
    "--s-bg": "#ffffff",
    "--s-ink": "#111111",
    "--s-bar": "#111111",
    "--s-kicker": "#333333",
    "--s-accent": "#222222",
    "--s-line": "#d6d6d6",
    "--s-faint": "#8c8c8c",
    "--s-muted": "#555555",
    "--s-caption": "#444444",
    "--s-soft": "#f2f2f2",
    "--s-soft-line": "#333333",
    "--s-arrow": "#333333",
    "--s-before-bg": "#f6f6f6",
    "--s-before-line": "#d6d6d6",
    "--s-bad": "#b3261e",
    "--c-bg": "#ffffff",
    "--c-ink": "#111111",
    "--c-bar": "#333333",
    "--c-accent": "#333333",
    "--c-text": "#333333",
    "--c-panel": "#ffffff",
    "--c-line": "#d6d6d6",
  },
  didim: {
    ...BASE,
    "--s-bg": "#ffffff",
    "--s-ink": "#111111",
    "--s-bar": "#c8c8c8",
    "--s-kicker": "#3e6af2",
    "--s-accent": "#3e6af2",
    "--s-line": "#d9d9d9",
    "--s-faint": "#8c8c8c",
    "--s-muted": "#555555",
    "--s-caption": "#666666",
    "--s-soft": "#e6e6e6",
    "--s-soft-line": "#c8c8c8",
    "--s-arrow": "#3e6af2",
    "--s-before-bg": "#f4f4f4",
    "--s-before-line": "#d9d9d9",
    "--s-bad": "#e0662b",
    "--c-bg": "#c8c8c8",
    "--c-ink": "#111111",
    "--c-bar": "#3e6af2",
    "--c-accent": "#3e6af2",
    "--c-text": "#2a2a2a",
    "--c-panel": "#ffffff",
    "--c-line": "rgba(0,0,0,0.15)",
  },
  doore: {
    ...BASE,
    "--s-bg": "#f7f7f7",
    "--s-ink": "#222222",
    "--s-bar": "#415940",
    "--s-kicker": "#f68564",
    "--s-accent": "#415940",
    "--s-line": "#dadada",
    "--s-faint": "#9a9a9a",
    "--s-muted": "#555555",
    "--s-caption": "#415940",
    "--s-soft": "#e9eee8",
    "--s-soft-line": "#9bb09a",
    "--s-arrow": "#f68564",
    "--s-before-bg": "#fdf0eb",
    "--s-before-line": "#fdcbbd",
    "--s-bad": "#f68564",
    "--c-bg": "#304030",
    "--c-bar": "#fd9e7d",
    "--c-accent": "#fd9e7d",
    "--c-text": "#e8ece6",
    "--c-panel": "#415940",
  },
  // Kerdy 발표 자료: 민트 배경 위 흰 카드, 초록 강조
  kerdy: {
    ...BASE,
    "--s-bg": "#ffffff",
    "--s-ink": "#111111",
    "--s-bar": "#4fd88e",
    "--s-kicker": "#4fd88e",
    "--s-accent": "#2fb874",
    "--s-line": "#e2e8e4",
    "--s-faint": "#97a39c",
    "--s-muted": "#4f5a54",
    "--s-caption": "#222222",
    "--s-soft": "#ebfaf2",
    "--s-soft-line": "#9fe3bf",
    "--s-arrow": "#4fd88e",
    "--s-card": "#f6fbf8",
    "--c-bg": "#b5ebce",
    "--c-ink": "#111111",
    "--c-bar": "#4fd88e",
    "--c-accent": "#2fb874",
    "--c-text": "#333333",
    "--c-panel": "#ffffff",
    "--c-line": "#e2e8e4",
  },
};

const CIRCLED = "①②③④⑤⑥⑦⑧⑨⑩";

/** Kerdy 발표 자료의 윗줄 — 왼쪽·오른쪽 초록 글씨, 가운데 검은 "Project", 아래 검은 선 */
function KerdyTop({ project, page }: { project: string; page: string }) {
  return (
    <div className="mx-8 flex h-[50px] shrink-0 items-end justify-between border-b-2 border-black pb-2 text-[17px] font-bold">
      <span className="w-1/3 truncate text-[#4fd88e]">
        {project.split(" — ")[1] ?? project}
      </span>
      <span className="text-black">Project</span>
      <span className="w-1/3 text-right text-[#4fd88e]">{page}</span>
    </div>
  );
}

/** 슬라이드 한 장 — 인터랙션 없이 정적으로 그린다(PDF로 그대로 옮길 수 있게). */
export default function SlideFrame({
  slide,
  project,
  index,
  look = "aigen",
}: {
  slide: SlideData;
  /** 상단 작은 머리말: "두레 — 팀 스터디 플랫폼" */
  project: string;
  index: number;
  look?: SlideLook;
}) {
  const theme = slide.theme ?? "light";
  const page = String(index + 1).padStart(2, "0");
  const style = { width: SLIDE_W, height: SLIDE_H, ...LOOKS[look] };

  if (look === "kerdy" && theme !== "dark")
    return (
      <div
        data-slide-frame
        className="relative flex flex-col overflow-hidden bg-[#b5ebce] font-sans text-(--s-ink)"
        style={style}
      >
        <KerdyTop project={project} page={page} />
        {theme === "cover" ? (
          <div
            data-slide-body
            className="mx-6 mt-3 mb-5 flex min-h-0 flex-1 overflow-hidden rounded-[14px] bg-white text-(--c-ink)"
          >
            {slide.node}
          </div>
        ) : (
          <div className="mx-6 mt-3 mb-5 flex min-h-0 flex-1 flex-col rounded-[14px] bg-white px-8 pt-5 pb-5">
            {slide.title ? (
              <h3 className="flex shrink-0 items-center gap-3 text-[19px] leading-tight tracking-tight break-keep">
                {/* eslint-disable-next-line @next/next/no-img-element -- 정적 인쇄용 장이라 그대로 쓴다 */}
                <img
                  src="/projects/kerdy/logo.png"
                  alt=""
                  className="size-10 shrink-0 rounded-[9px]"
                />
                <b className="font-bold">Kerdy</b>
                <span className="font-normal">| {slide.title}</span>
              </h3>
            ) : null}
            <div
              data-slide-body
              className="mt-4 flex min-h-0 flex-1 flex-col overflow-hidden"
            >
              {slide.node}
            </div>
          </div>
        )}
      </div>
    );

  if (theme === "cover")
    return (
      <div
        data-slide-frame
        className="relative flex overflow-hidden bg-(--c-bg) font-sans text-(--c-ink)"
        style={style}
      >
        {look === "grad" ? (
          // 발표 자료 표지의 위·아래 가로줄(끝에 굵은 탭)
          <>
            <span className="absolute top-9 right-12 left-12 h-px bg-[#333]" />
            <span className="absolute top-[34px] left-12 h-[5px] w-16 bg-[#333] [clip-path:polygon(0_0,100%_0,85%_100%,0_100%)]" />
            <span className="absolute right-12 bottom-9 left-12 h-px bg-[#333]" />
            <span className="absolute right-12 bottom-[34px] h-[5px] w-16 bg-[#333] [clip-path:polygon(15%_0,100%_0,100%_100%,0_100%)]" />
          </>
        ) : look === "didim" ? null : (
          <span className="w-2.5 shrink-0 bg-(--c-bar)" />
        )}
        <div
          data-slide-body
          className={`flex min-h-0 flex-1 overflow-hidden ${look === "didim" ? "[&_h3]:font-black" : ""}`}
        >
          {slide.node}
        </div>
      </div>
    );

  if (theme === "dark")
    return (
      <div
        data-slide-frame
        className="relative flex overflow-hidden bg-[#0d1117] font-sans text-white"
        style={style}
      >
        <span className="w-2 shrink-0 bg-(--s-bar)" />
        <div className="flex min-w-0 flex-1 flex-col px-11 pt-7 pb-9">
          <p className="text-[12px] font-semibold tracking-tight text-[#7fa9d4]">
            {project}
          </p>
          {slide.title ? (
            <h3 className="mt-2 border-b border-white/10 pb-3 text-[27px] leading-tight font-bold tracking-tight break-keep">
              {slide.title}
            </h3>
          ) : null}
          <div
            data-slide-body
            className="mt-4 flex min-h-0 flex-1 flex-col overflow-hidden"
          >
            {slide.node}
          </div>
        </div>
        <span className="absolute right-7 bottom-4 text-[11px] text-gray-600">
          {page}
        </span>
      </div>
    );

  if (look === "grad")
    return (
      <div
        data-slide-frame
        className="relative flex flex-col overflow-hidden bg-(--s-bg) font-sans text-(--s-ink)"
        style={style}
      >
        <div className="flex min-h-0 flex-1 flex-col px-11 pt-8 pb-5">
          {slide.title ? (
            <h3 className="border-l-[5px] border-[#111] pl-3 text-[26px] leading-tight font-bold tracking-tight break-keep">
              {slide.num ? `${slide.num}. ` : ""}
              {slide.title}
            </h3>
          ) : null}
          <div
            data-slide-body
            className="mt-5 flex min-h-0 flex-1 flex-col overflow-hidden"
          >
            {slide.node}
          </div>
        </div>
        <div className="flex h-7 shrink-0 items-center justify-between bg-[#333] px-5 text-[12px] font-semibold text-white">
          <span>{project}</span>
          <span>{index + 1}</span>
        </div>
      </div>
    );

  if (look === "didim")
    return (
      <div
        data-slide-frame
        className="relative flex flex-col overflow-hidden bg-(--s-bg) font-sans text-(--s-ink)"
        style={style}
      >
        {slide.title ? (
          <h3 className="flex shrink-0 items-baseline gap-4 bg-[#c8c8c8] px-11 pt-5 pb-3 text-[27px] leading-tight font-black tracking-tight break-keep">
            {slide.num ? (
              <span className="text-[30px] text-(--s-accent)">
                {String(slide.num).padStart(2, "0")}
              </span>
            ) : null}
            <span className="ml-auto text-right">{slide.title}</span>
          </h3>
        ) : null}
        <div
          data-slide-body
          className="flex min-h-0 flex-1 flex-col overflow-hidden px-11 pt-5 pb-9"
        >
          {slide.node}
        </div>
        <span className="absolute bottom-4 left-11 text-[11px] text-[#8c8c8c]">
          {project}
        </span>
        <span className="absolute right-7 bottom-4 text-[11px] text-[#8c8c8c]">
          {page}
        </span>
      </div>
    );

  return (
    <div
      data-slide-frame
      className="relative flex overflow-hidden bg-(--s-bg) font-sans text-(--s-ink)"
      style={style}
    >
      <span className="w-2 shrink-0 bg-(--s-bar)" />
      <div className="flex min-w-0 flex-1 flex-col px-11 pt-7 pb-9">
        <p className="text-[12px] font-semibold tracking-tight text-(--s-kicker)">
          {project}
        </p>
        {slide.title ? (
          <h3 className="mt-2 flex items-center gap-2.5 border-b border-(--s-line) pb-3 text-[27px] leading-tight font-bold tracking-tight break-keep">
            {slide.num ? (
              <span className="font-medium">{CIRCLED[slide.num - 1]}</span>
            ) : null}
            {slide.title}
          </h3>
        ) : null}
        <div
          data-slide-body
          className="mt-4 flex min-h-0 flex-1 flex-col overflow-hidden"
        >
          {slide.node}
        </div>
      </div>
      <span className="absolute right-7 bottom-4 text-[11px] text-(--s-faint)">
        {page}
      </span>
    </div>
  );
}
