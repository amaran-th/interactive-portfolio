import type { Project } from "../projects";
import { buildSlides, lookOf, slideHeader } from "./build";
import SlideFrame, { SLIDE_H, SLIDE_W } from "./SlideFrame";

/**
 * 인쇄(PDF 저장)용 — 슬라이드를 한 쪽에 한 장씩 원래 크기로 쌓는다.
 * 브라우저에서 ⌘P → "PDF로 저장"(여백 없음·배경 그래픽 켬)을 누르면 960×540 쪽으로 나온다.
 */
export default function PrintDeck({ projects }: { projects: Project[] }) {
  return (
    <main className="flex flex-col items-center gap-6 py-10 print:block print:p-0">
      <style>{`
        @page { size: ${SLIDE_W}px ${SLIDE_H}px; margin: 0; }
        @media print {
          html, body { background: #f4f7fc !important; }
          [data-print-slide] { break-after: page; }
          [data-print-slide]:last-child { break-after: auto; }
        }
        * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      `}</style>
      <p className="text-sm text-gray-500 print:hidden">
        ⌘P(Ctrl+P) → 대상 &quot;PDF로 저장&quot;, 여백 &quot;없음&quot;,
        &quot;배경 그래픽&quot;을 켜고 저장하세요.
      </p>
      {projects.map((p) => {
        const slides = buildSlides(p);
        return slides.map((s, k) => (
          <div
            key={`${p.id}-${s.label}`}
            data-print-slide
            className="shrink-0 shadow-2xl print:shadow-none"
          >
            <SlideFrame
              slide={s}
              project={slideHeader(p)}
              index={k}
              look={lookOf(p)}
            />
          </div>
        ));
      })}
    </main>
  );
}
