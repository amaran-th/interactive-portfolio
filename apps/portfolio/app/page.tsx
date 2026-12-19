import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  FlaskConical,
  NotebookPen,
  PenLine,
  Quote,
} from "lucide-react";
import ActivityCards from "./_home/ActivityCards";
import CareerSection from "./_home/CareerSection";
import CopyEmail from "./_home/CopyEmail";
import CoverArt from "./_home/CoverArt";
import { GithubIcon } from "./_home/icons";
import OceanBackdrop from "./_home/OceanBackdrop";
import {
  BELIEF,
  PRINCIPLES,
  PROFILE,
  PROJECT_GROUPS,
  TOY_SUMMARIES,
  type ProjectGroup,
} from "./_home/data";
import {
  getContributions,
  getGithubProfile,
  getLatestPosts,
} from "./_home/feeds";
import ProjectAccordion from "./_home/ProjectAccordion";
import ProjectSlides from "./_home/ProjectSlides";
import { PROJECTS, getProject, type Project } from "./_home/projects";
import { withDuration } from "./_home/period";
import ToyGrid from "./_home/ToyGrid";
import { Section, SiteFooter } from "./_home/ui";
import { works as allWorks } from "./(portfolio)/playground/_sections/Works/data";

export const metadata: Metadata = {
  title: `${PROFILE.name} · ${PROFILE.role}`,
  description: "AI로 반복 업무를 프로세스로 바꾸는 개발자 송세연의 포트폴리오",
  robots: { index: false, follow: false },
};

// 블로그 글·GitHub 프로필·잔디를 하루에 한 번 다시 가져온다.
// 페이지가 커서(HTML·RSC 합쳐 약 3MB) 한 번 갱신할 때 ISR write가 많이 든다 — Vercel Hobby 한도 때문에 1시간에서 늘렸다.
export const revalidate = 86400;

export default async function Home() {
  const [posts, profile, contributions] = await Promise.all([
    getLatestPosts(4),
    getGithubProfile(),
    getContributions(),
  ]);
  const team = PROJECTS.filter((p) => p.group === "team");
  const toys = allWorks.filter((w) => !w.hidden && w.path).reverse();

  return (
    <div className="ocean relative min-h-screen overflow-x-clip">
      <OceanBackdrop />

      {/* 소개 — 헤드라인과 PDF·GitHub·블로그 바로가기 */}
      <header className="relative mx-auto max-w-7xl px-6 pt-20 pb-20 sm:pt-28 sm:pb-24">
        <p className="text-[15px] font-semibold text-white">
          {PROFILE.name} · {PROFILE.role}
        </p>
        <h1 className="mt-4 text-4xl leading-[1.15] font-bold tracking-tight break-keep whitespace-pre-line [text-shadow:0_2px_14px_rgba(0,52,66,0.4),0_1px_2px_rgba(0,52,66,0.45)] sm:text-6xl">
          {PROFILE.headline}
        </h1>
        <div className="mt-8 flex flex-wrap gap-2 text-sm">
          <Link
            href="/pdf"
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-semibold text-[#06718a] [text-shadow:none] transition-opacity hover:opacity-90"
          >
            <FileText className="size-4" />
            PDF 포트폴리오
          </Link>
          {[
            { href: PROFILE.github, label: "GitHub", Icon: GithubIcon },
            { href: PROFILE.blog, label: "블로그", Icon: PenLine },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 font-medium transition-colors hover:border-white/50"
            >
              <l.Icon className="size-4" />
              {l.label}
              <ArrowUpRight className="-ml-0.5 size-3.5 opacity-80" />
            </a>
          ))}
        </div>
        <CopyEmail email={PROFILE.email} />
      </header>

      <main className="relative mx-auto flex max-w-7xl flex-col gap-20 px-6 sm:gap-28">
        {/* 일하는 방식 — 아래 사례들의 요약. 카드마다 근거 사례로 이동한다 */}
        <Section id="principles" eyebrow="Principles" title="일하는 방식">
          {/* 가치관 — 상자·배경 없이 큰 인용 글자로 */}
          <figure className="mb-8">
            <Quote
              aria-hidden
              className="size-8 fill-(--sea) text-(--sea) opacity-90"
            />
            <blockquote className="mt-3 max-w-3xl text-xl leading-snug font-semibold tracking-tight text-pretty break-keep text-white sm:text-[1.7rem]">
              {BELIEF}
            </blockquote>
          </figure>
          <ul className="grid gap-3 md:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <li key={p.title}>
                <a
                  href={`#p-${p.ref}`}
                  className="glass group flex h-full flex-col rounded-xl border border-white/10 p-5 transition-colors hover:border-white/25"
                >
                  <span className="font-mono text-xs font-semibold text-(--sea)">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-2 text-[17px] leading-snug font-bold tracking-tight break-keep text-white">
                    {p.title}
                  </span>
                  <span className="mt-3 flex-1 border-t border-white/15 pt-3 text-[13px] leading-relaxed break-keep text-white/75">
                    {p.body}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs text-white/60 group-hover:text-white">
                    사례 보기
                    <ArrowDown className="size-3" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        {/* 활동 — GitHub 잔디 | 블로그 최신 글 */}
        <Section
          id="activity"
          eyebrow="Activity"
          title="활동"
          desc="GitHub 잔디와 블로그 최신 글"
        >
          <ActivityCards
            profile={profile}
            contributions={contributions}
            posts={posts}
          />
        </Section>

        {/* 실무 프로젝트 */}
        <Section
          id="projects"
          eyebrow="Work"
          title="실무 프로젝트"
          desc="주식회사 비멕스 · 프론트엔드 개발"
          anchors={PROJECT_GROUPS.map((g) => ({
            id: `g-${g.id}`,
            label: g.title,
          }))}
        >
          <div className="flex flex-col gap-12">
            {PROJECT_GROUPS.map((g) => (
              <WorkGroup key={g.id} g={g} />
            ))}
          </div>
        </Section>

        {/* 팀 프로젝트 */}
        <Section
          id="team"
          eyebrow="Team"
          title="팀 프로젝트"
          desc="우아한테크코스·동아리·졸업과제·공모전"
        >
          <div className="flex flex-col gap-2">
            {team.map((p) => (
              <ProjectAccordion
                key={p.id}
                id={p.id}
                title={p.title}
                // 어디서·기간, 그 아래 맡은 역할(괄호 속 팀 구성은 슬라이드 표지에 있다). 소개는 슬라이드에 있어 뺀다
                meta={
                  <>
                    {p.kicker}
                    {p.role ? (
                      <span className="mt-0.5 block">
                        <span className="mr-1.5 font-medium text-gray-400">
                          역할
                        </span>
                        {p.role.replace(/\s*\(.*\)$/, "")}
                      </span>
                    ) : null}
                  </>
                }
                thumb={<Thumb p={p} />}
              >
                <ProjectSlides p={p} />
              </ProjectAccordion>
            ))}
          </div>
        </Section>

        {/* 이력 — 경력·교육·수상·자격, 보유 기술, 커뮤니티 운영 경험 */}
        <CareerSection />

        {/* 토이 프로젝트 */}
        <Section
          id="toys"
          eyebrow="Side"
          title="토이 프로젝트"
          desc="feat. 바이브코딩 — Claude Code와 Codex를 활용해 개발한 개인 프로젝트 웹 서비스입니다."
        >
          <ToyGrid works={toys} summaries={TOY_SUMMARIES} />
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              {
                href: "/interaction-lab",
                label: "Interaction Lab",
                desc: "사용자 피드백 기반 UX 개선 일지",
                icon: FlaskConical,
              },
              {
                href: "/engineering-note",
                label: "Engineering Note",
                desc: "비교 실험 기반 기술 연구 일지",
                icon: NotebookPen,
              },
            ].map(({ href, label, desc, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="glass group flex flex-col gap-1 rounded-xl border border-white/10 px-4 py-3 transition-colors hover:border-white/25"
              >
                <span className="inline-flex items-center gap-2 text-sm font-medium">
                  <Icon className="size-4 text-gray-400" />
                  {label}
                </span>
                <span className="text-xs break-keep text-gray-500">{desc}</span>
              </Link>
            ))}
          </div>
        </Section>
      </main>
      <SiteFooter />
    </div>
  );
}

function WorkGroup({ g }: { g: ProjectGroup }) {
  const items = g.projects.map(getProject).filter((p) => p !== undefined);
  return (
    <article id={`g-${g.id}`} className="flex scroll-mt-8 flex-col gap-3">
      <header className="flex items-center gap-4">
        <div className="relative aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-gray-900 sm:w-40">
          {g.cover ? (
            <Image
              src={g.cover}
              alt={`${g.title} 화면`}
              fill
              sizes="160px"
              className="object-cover"
            />
          ) : g.art ? (
            <div className="absolute inset-0">
              <CoverArt art={g.art} />
            </div>
          ) : null}
        </div>
        <div className="min-w-0">
          <p className="text-xs text-gray-500">
            {g.tag} ·{" "}
            <span className="font-mono">{withDuration(g.period)}</span>
          </p>
          <h3 className="text-lg font-bold tracking-tight break-keep sm:text-xl">
            {g.title}
          </h3>
          <p className="mt-0.5 hidden text-sm break-keep text-gray-400 sm:block">
            {g.desc}
          </p>
          <GroupFacts g={g} className="mt-1.5 hidden sm:block" />
        </div>
      </header>
      <p className="text-sm break-keep text-gray-400 sm:hidden">{g.desc}</p>
      <GroupFacts g={g} className="sm:hidden" />
      <div className="flex flex-col gap-2">
        {items.map((p) => (
          <ProjectAccordion
            key={p.id}
            id={p.id}
            title={p.title}
            tag={p.focus}
            meta={[p.period, ...p.stack.slice(0, 3)]
              .filter(Boolean)
              .join(" · ")}
          >
            <ProjectSlides p={p} />
          </ProjectAccordion>
        ))}
        {g.extras?.map((x) => (
          <div
            key={x.title}
            className="glass rounded-xl border border-white/10 px-4 py-3"
          >
            <p className="text-sm font-semibold break-keep">{x.title}</p>
            <p className="mt-0.5 text-xs leading-relaxed break-keep text-gray-400">
              {x.body}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}

function GroupFacts({ g, className }: { g: ProjectGroup; className?: string }) {
  if (!g.team && !g.stack) return null;
  return (
    <p className={`text-xs break-keep text-gray-500 ${className ?? ""}`}>
      {[g.team, g.stack?.join(" · ")].filter(Boolean).join("  |  ")}
    </p>
  );
}

function Thumb({ p }: { p: Project }) {
  const img = p.images?.[0];
  if (!img) return null;
  return (
    <span className="relative block aspect-[16/10] w-16 shrink-0 overflow-hidden rounded-md border border-white/10">
      <Image src={img.src} alt="" fill sizes="64px" className="object-cover" />
    </span>
  );
}
