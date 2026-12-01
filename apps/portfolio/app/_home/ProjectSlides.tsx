import { ArrowUpRight, BookOpen, Globe, Play } from "lucide-react";
import { GithubIcon } from "./icons";
import type { Project } from "./projects";
import { buildSlides, lookOf, slideHeader } from "./slides/build";
import SlideDeck from "./slides/SlideDeck";
import SlideFrame from "./slides/SlideFrame";

/** 아코디언 안에서 보여 주는 프로젝트 슬라이드 + 관련 글·저장소 링크 */
export default function ProjectSlides({ p }: { p: Project }) {
  const slides = buildSlides(p);
  return (
    <div className="flex flex-col gap-4">
      <SlideDeck
        printHref={`/slides/${p.id}`}
        focusOnMount
        labels={slides.map((s) => s.label)}
        slides={slides.map((s, k) => (
          <SlideFrame
            key={s.label}
            slide={s}
            project={slideHeader(p)}
            index={k}
            look={lookOf(p)}
          />
        ))}
      />
      <MoreLinks p={p} />
    </div>
  );
}

function MoreLinks({ p }: { p: Project }) {
  const links = [
    ...(p.site ? [{ ...p.site, icon: <Globe className="size-3.5" /> }] : []),
    ...(p.posts ?? []).map((l) => ({
      ...l,
      icon: <BookOpen className="size-3.5" />,
    })),
    ...(p.videos ?? []).map((l) => ({
      ...l,
      icon: <Play className="size-3.5" />,
    })),
    ...(p.repos ?? []).map((l) => ({
      ...l,
      icon: <GithubIcon className="size-3.5" />,
    })),
  ];
  if (!links.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300 transition-colors hover:border-white/25 hover:text-white"
        >
          {l.icon}
          {l.label}
          <ArrowUpRight className="size-3" />
        </a>
      ))}
    </div>
  );
}
