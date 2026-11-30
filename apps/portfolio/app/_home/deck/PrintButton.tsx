"use client";

import { Printer } from "lucide-react";

/** 브라우저 인쇄 창을 연다 — 대상 "PDF로 저장"을 고르면 960×540 쪽 PDF가 된다 */
export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#06718a] transition-opacity hover:opacity-90"
    >
      <Printer className="size-4" />
      인쇄 · PDF로 저장
    </button>
  );
}
