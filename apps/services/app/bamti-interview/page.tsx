import type { Metadata } from "next";
import ToolShell from "../_components/ToolShell";
import { bamtiInterviewGuide } from "./guide";
import BamtiInterview from "@/components/works/14_BamtiInterview/BamtiInterview";

const TITLE = "밤티 면접 시뮬레이션";
const DESCRIPTION =
  "가입 없이 바로 쓰는 무료 모의면접 사이트. 면접장 배경과 면접관 얼굴·이름·목소리, 물어볼 질문을 직접 정하고 모의 면접을 봐요. 면접관이 질문을 읽어 주고, 대답하는 내 모습은 녹화해서 내려받을 수 있어요.";

export const metadata: Metadata = {
  title: `${TITLE} — 무료 모의면접 사이트`,
  description: DESCRIPTION,
  keywords: ["무료 모의면접", "모의면접 사이트", "모의 면접", "면접 연습", "면접 녹화"],
  alternates: { canonical: "/bamti-interview", languages: { ko: "/bamti-interview", ja: "/bamti-interview/ja" } },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/playground/bamti-interview.png", alt: "밤티 면접 시뮬레이션 미리보기 이미지" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/playground/bamti-interview.png"],
  },
};

export default function BamtiInterviewPage() {
  return (
    <ToolShell guide={bamtiInterviewGuide} langPaths={{ ko: "/bamti-interview", ja: "/bamti-interview/ja" }}>
      <main className="min-h-0 flex-1 overflow-hidden bg-[#e9ecef]">
        <BamtiInterview />
      </main>
    </ToolShell>
  );
}
