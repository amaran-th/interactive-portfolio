import type { Metadata } from "next";
import { PROJECTS } from "../_home/projects";
import PrintDeck from "../_home/slides/PrintDeck";

export const metadata: Metadata = {
  title: "프로젝트 슬라이드",
  robots: { index: false, follow: false },
};

/** 모든 프로젝트의 인쇄용 슬라이드 (실무 → 팀 순) */
export default function AllSlidesPage() {
  return <PrintDeck projects={PROJECTS} />;
}
