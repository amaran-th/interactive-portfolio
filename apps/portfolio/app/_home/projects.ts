import {
  CASES,
  type CaseStudy,
  EARLY_PROJECTS,
  type Focus,
  METRICS,
  type PostLink,
  type Section,
  type Shot,
  type VisualId,
} from "./data";
import { withDuration } from "./period";

/** 메인 카드·상세 페이지가 함께 쓰는 프로젝트 모양 */
export type Project = {
  id: string;
  group: "work" | "team";
  title: string;
  kicker: string;
  /** 실무 성과의 핵심 성격(AI 활용·성능 개선 등) */
  focus?: Focus;
  period?: string;
  role?: string;
  summary: string;
  stack: string[];
  /** 카드에 띄울 대표 성과 한 줄 */
  highlight?: string;
  badge?: string;
  repos?: PostLink[];
  site?: PostLink;
  posts?: PostLink[];
  videos?: PostLink[];
  images?: Shot[];
  /** 사례형(상황→판단→검증→결과) */
  story?: Pick<CaseStudy, "context" | "decision" | "verification" | "result">;
  /** 요점형 */
  points?: string[];
  visual?: VisualId;
  /** PPT 양식의 장 구성 — 있으면 story·points 대신 쓴다 */
  sections?: Section[];
};

const highlightOf = (id: string) => {
  const m = METRICS.find((x) => x.case === id);
  return m ? `${m.label} ${m.before.text} → ${m.after.text}` : undefined;
};

export const PROJECTS: Project[] = [
  ...CASES.map<Project>((c) => ({
    id: c.id,
    group: "work",
    title: c.title,
    kicker: c.kicker,
    focus: c.focus,
    period: withDuration(c.period),
    summary: c.summary,
    stack: c.stack,
    highlight: highlightOf(c.id),
    posts: c.posts,
    images: c.images,
    story: {
      context: c.context,
      decision: c.decision,
      verification: c.verification,
      result: c.result,
    },
    visual: c.visual,
    sections: c.sections,
  })),
  ...EARLY_PROJECTS.map<Project>((p) => ({
    id: p.id,
    group: "team",
    title: p.name,
    kicker: withDuration(p.where),
    role: p.role,
    summary: p.desc,
    stack: p.stack,
    highlight: p.award ?? p.badge,
    badge: p.badge,
    repos: p.repos,
    site: p.site,
    posts: p.posts,
    images: p.images,
    story: p.story,
    points: p.points,
    sections: p.sections,
    videos: p.videos,
  })),
];

export const getProject = (id: string) => PROJECTS.find((p) => p.id === id);
