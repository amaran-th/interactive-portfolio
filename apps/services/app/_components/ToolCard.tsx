import Image from "next/image";
import Link from "next/link";
import type { Tool } from "@/lib/tools";
import ServiceThumbFallback from "./ServiceThumbFallback";

// 굵은 외곽선 — 썸네일의 손그림 톤에 맞춘 "스티커" 스타일(그림자 없음)
export const STICKER =
  "rounded-lg border-2 border-point bg-white";

// 큰 카드 상자 없이 썸네일 타일만 스티커로 띄우고 글자는 바탕에 바로 놓는다(앱 아이콘처럼).
export default function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link
      href={`/${tool.slug}`}
      className="group grid grid-cols-[4.5rem_1fr] gap-x-3 sm:flex sm:flex-col"
    >
      <div
        className={`relative aspect-square overflow-hidden bg-shade transition-translate duration-150 group-hover:-translate-y-0.5 ${STICKER}`}
      >
        {tool.thumb ? (
          <Image
            src={tool.thumb}
            alt=""
            fill
            sizes="(min-width: 640px) 180px, 72px"
            className="object-cover"
          />
        ) : (
          <ServiceThumbFallback title={tool.title} />
        )}
      </div>
      <div className="min-w-0 self-center sm:mt-2.5 sm:self-auto">
        <p className="font-bold text-point group-hover:underline group-hover:underline-offset-4">
          {tool.title}
        </p>
        <p className="mt-0.5 text-xs font-medium text-main">{tool.desc}</p>
      </div>
    </Link>
  );
}
