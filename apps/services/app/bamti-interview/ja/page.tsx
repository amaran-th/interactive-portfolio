import type { Metadata } from "next";
import ToolShell from "../../_components/ToolShell";
import { bamtiInterviewGuideJa } from "../guide";
import BamtiInterview from "@/components/works/14_BamtiInterview/BamtiInterview";

const TITLE = "バムティ面接シミュレーション";
const DESCRIPTION =
  "面接会場の背景、面接官の顔・名前・声、質問を自分で決めて模擬面接ができます。面接官が質問を読み上げ、答える自分の姿は録画してダウンロードできます。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/bamti-interview/ja", languages: { ko: "/bamti-interview", ja: "/bamti-interview/ja" } },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    locale: "ja_JP",
    images: [{ url: "/playground/bamti-interview.png", alt: "バムティ面接シミュレーションのプレビュー画像" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/playground/bamti-interview.png"],
  },
};

export default function BamtiInterviewJaPage() {
  return (
    <ToolShell guide={bamtiInterviewGuideJa} lang="ja" langPaths={{ ko: "/bamti-interview", ja: "/bamti-interview/ja" }}>
      <main lang="ja" className="min-h-0 flex-1 overflow-hidden bg-[#e9ecef]">
        <BamtiInterview lang="ja" />
      </main>
    </ToolShell>
  );
}
