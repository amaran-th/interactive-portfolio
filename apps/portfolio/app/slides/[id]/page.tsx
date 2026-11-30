import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, getProject } from "../../_home/projects";
import PrintDeck from "../../_home/slides/PrintDeck";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `${getProject(id)?.title ?? "프로젝트"} 슬라이드`,
    robots: { index: false, follow: false },
  };
}

/** 프로젝트 한 개의 인쇄용 슬라이드 */
export default async function ProjectPrintPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const p = getProject(id);
  if (!p) notFound();
  return <PrintDeck projects={[p]} />;
}
