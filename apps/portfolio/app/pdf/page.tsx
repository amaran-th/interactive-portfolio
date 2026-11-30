import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  CASES,
  DECK_PROJECTS,
  METRICS,
  PROFILE,
  PROJECT_GROUPS,
  TOY_SUMMARIES,
} from "../_home/data";
import { buildDeck } from "../_home/deck/build";
import {
  ExtrasSlide,
  IntroSlide,
  ProjectSlide,
} from "../_home/deck/DeckSlides";
import FitSlide from "../_home/deck/FitSlide";
import PrintButton from "../_home/deck/PrintButton";
import { works } from "../(portfolio)/playground/_sections/Works/data";

export const metadata: Metadata = {
  title: `${PROFILE.name} 포트폴리오 (PDF)`,
  robots: { index: false, follow: false },
};

/**
 * PDF 포트폴리오 — PPT 규격(960×540) 장을 쭉 늘어놓는다. 인쇄하면 한 쪽에 한 장씩 나온다.
 * 1장 자기소개·기본 이력·보유 기술 → `DECK_PROJECTS` 사례마다 한 장(성과 위주) → 커뮤니티 운영·토이 프로젝트.
 * 내용은 모두 `_home/data.ts`에서 만든다(`_home/deck/build.ts`).
 */
export default function PdfPage() {
  const deck = buildDeck({
    cases: CASES,
    groups: PROJECT_GROUPS,
    metrics: METRICS,
    ids: DECK_PROJECTS,
    toys: works
      .filter((w) => !w.hidden && w.path)
      .reverse()
      .map((w) => ({
        title: w.title,
        summary:
          (w.path && TOY_SUMMARIES[w.path]) ?? w.description.split("\n")[0],
        thumbnail: w.thumbnail,
        path: w.path!,
      })),
  });

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#14b6c8,#08889f)] text-white print:bg-none">
      <style>{`
        @page { size: 960px 540px; margin: 0; }
        @media print {
          html, body { background: #fff !important; }
          [data-fit] {
            width: 960px !important;
            height: 540px !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            break-after: page;
          }
          [data-fit]:last-child { break-after: auto; }
          [data-fit] > div { transform: none !important; }
        }
        * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      `}</style>
      <header className="sticky top-0 z-10 border-b border-white/20 bg-[rgba(3,72,88,0.35)] backdrop-blur-md print:hidden">
        <div className="mx-auto flex max-w-[1008px] flex-wrap items-center justify-between gap-3 px-6 py-3">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-sm text-white/85 hover:text-white"
            >
              <ArrowLeft className="size-4" />
              포트폴리오
            </Link>
            <span className="text-sm font-semibold">
              PDF 포트폴리오 · {deck.total}쪽
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-white/80 sm:inline">
              여백 &quot;없음&quot;으로 저장하세요
            </span>
            <PrintButton />
          </div>
        </div>
      </header>
      <main className="mx-auto flex max-w-[1008px] flex-col gap-6 px-6 py-8 print:block print:max-w-none print:p-0">
        <FitSlide>
          <IntroSlide deck={deck} />
        </FitSlide>
        {deck.projects.map((p) => (
          <FitSlide key={p.id}>
            <ProjectSlide p={p} total={deck.total} />
          </FitSlide>
        ))}
        <FitSlide>
          <ExtrasSlide deck={deck} />
        </FitSlide>
      </main>
    </div>
  );
}
