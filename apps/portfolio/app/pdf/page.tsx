import type { Metadata } from "next";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
import { ArrowLeft, Download } from "lucide-react";
import {
  CASES,
  DECK_PROJECTS,
  DECK_TOYS,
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
import { FLOWS } from "../_home/slides/flows";
import FitSlide from "../_home/deck/FitSlide";
import { works } from "../(portfolio)/playground/_sections/Works/data";

/** `npm run pdf -w apps/portfolio`로 미리 만들어 둔 PDF — 있으면 내려받기 버튼을 보인다 */
const FILE = "/portfolio.pdf";
const HAS_FILE = existsSync(path.join(process.cwd(), "public", FILE));

export const metadata: Metadata = {
  title: `${PROFILE.name} 포트폴리오 (PDF)`,
  robots: { index: false, follow: false },
};

/**
 * PDF 포트폴리오 — PPT 규격(960×540) 장을 쭉 늘어놓는다. 인쇄하면 한 쪽에 한 장씩 나온다.
 * 1장 자기소개·기본 이력·보유 기술 → `DECK_PROJECTS` 사례마다 한 장(성과 위주) → 커뮤니티 운영·토이 프로젝트.
 * 내용은 모두 `_home/data.ts`에서 만든다(`_home/deck/build.ts`).
 * 인쇄 대화상자 설정(여백·용지)에 기대지 않도록 `@page`로 쪽 크기·여백 0을 정하고,
 * 브라우저마다 다를 수 있어 같은 결과를 `scripts/export-pdf.mjs`로 미리 만든 파일도 내려받게 한다.
 */
export default function PdfPage() {
  const all = works.filter((w) => !w.hidden && w.path);
  const deck = buildDeck({
    cases: CASES,
    groups: PROJECT_GROUPS,
    metrics: METRICS,
    ids: DECK_PROJECTS,
    flows: FLOWS,
    toys: DECK_TOYS.flatMap((path) => {
      const w = all.find((x) => x.path === path);
      return w
        ? [
            {
              title: w.title,
              summary: TOY_SUMMARIES[path] ?? w.description.split("\n")[0],
              thumbnail: w.thumbnail,
              path,
            },
          ]
        : [];
    }),
  });

  return (
    <div data-pdf-root className="min-h-screen bg-slate-200 text-slate-900">
      {/* 인쇄 규칙은 Tailwind 빌드와 상관없이 늘 적용되도록 여기에 둔다 */}
      <style>{`
        @page { size: 960px 540px; margin: 0; }
        @media print {
          html, body { margin: 0 !important; padding: 0 !important; background: #fff !important; }
          [data-pdf-root] { min-height: 0 !important; background: none !important; }
          [data-pdf-chrome] { display: none !important; }
          [data-pdf-main] {
            display: block !important;
            max-width: none !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          [data-fit] {
            width: 960px !important;
            height: 540px !important;
            margin: 0 !important;
            border: 0 !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            break-after: page;
            break-inside: avoid;
          }
          [data-fit]:last-child { break-after: auto; }
          [data-fit] > div { transform: none !important; }
        }
        [data-pdf-main] * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      `}</style>
      <header
        data-pdf-chrome
        className="sticky top-0 z-10 border-b border-slate-300 bg-white"
      >
        <div className="mx-auto flex max-w-[1008px] flex-wrap items-center justify-between gap-3 px-6 py-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="size-4" />
            사이트로
          </Link>
          {HAS_FILE ? (
            <a
              href={FILE}
              download={`${PROFILE.name}_포트폴리오.pdf`}
              className="inline-flex items-center gap-1.5 rounded-full bg-cyan-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-cyan-800"
            >
              <Download className="size-4" />
              PDF 내려받기
            </a>
          ) : null}
        </div>
      </header>
      <main
        data-pdf-main
        className="mx-auto flex max-w-[1008px] flex-col gap-6 px-6 py-8"
      >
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
