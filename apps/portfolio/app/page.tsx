import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, FlaskConical, NotebookPen } from "lucide-react";
import ActivityCards from "./_home/ActivityCards";
import CareerSection from "./_home/CareerSection";
import CoverArt from "./_home/CoverArt";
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
import ToyGrid from "./_home/ToyGrid";
import { SectionTitle, SiteFooter } from "./_home/ui";
import { works as allWorks } from "./(portfolio)/playground/_sections/Works/data";

export const metadata: Metadata = {
  title: `${PROFILE.name} · ${PROFILE.role}`,
  description: "AI로 반복 업무를 프로세스로 바꾸는 개발자 송세연의 포트폴리오",
  robots: { index: false, follow: false },
};

// 블로그 글·GitHub 프로필·잔디를 1시간마다 다시 가져온다
export const revalidate = 3600;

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

      <div className="relative mx-auto flex max-w-5xl flex-col gap-16 px-6 pt-14">
        {/* 소개 + GitHub·블로그 최신 글 */}
        <header className="flex flex-col gap-6">
          <p className="text-sm text-gray-400">
            {PROFILE.name} · {PROFILE.role}
          </p>
          <h1 className="text-4xl leading-tight font-bold tracking-tight break-keep whitespace-pre-line sm:text-5xl">
            {PROFILE.headline}
          </h1>
          <p className="max-w-2xl text-pretty break-keep text-gray-400">
            {PROFILE.intro}
          </p>
          <ActivityCards
            profile={profile}
            contributions={contributions}
            posts={posts}
          />
        </header>

        <main className="flex flex-col gap-16">
          {/* 일하는 방식 — 아래 사례들의 요약. 카드마다 근거 사례로 이동한다 */}
          <section>
            <SectionTitle id="principles" title="일하는 방식" />
            <blockquote className="mb-3 rounded-xl border border-cyan-200/25 bg-cyan-200/5 p-4 text-sm leading-relaxed text-pretty break-keep text-cyan-50">
              “{BELIEF}”
            </blockquote>
            <ul className="grid gap-3 sm:grid-cols-3">
              {PRINCIPLES.map((p) => (
                <li key={p.title}>
                  <a
                    href={`#p-${p.ref}`}
                    className="group flex h-full flex-col rounded-xl border border-white/10 glass p-4 transition-colors hover:border-white/25"
                  >
                    <span className="text-sm font-semibold break-keep">
                      {p.title}
                    </span>
                    <span className="mt-1 flex-1 text-sm leading-relaxed break-keep text-gray-400">
                      {p.body}
                    </span>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs text-gray-500 group-hover:text-white">
                      사례 보기
                      <ArrowDown className="size-3" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* 실무 프로젝트 */}
          <section>
            <SectionTitle
              id="projects"
              title="실무 프로젝트"
              desc="주식회사 비멕스 · 프론트엔드 개발"
            />
            <div className="flex flex-col gap-8">
              {PROJECT_GROUPS.map((g) => (
                <WorkGroup key={g.id} g={g} />
              ))}
            </div>
          </section>

          {/* 팀 프로젝트 */}
          <section>
            <SectionTitle
              id="team"
              title="팀 프로젝트"
              desc="우아한테크코스·동아리·졸업과제·공모전"
            />
            <div className="flex flex-col gap-2">
              {team.map((p) => (
                <ProjectAccordion
                  key={p.id}
                  id={p.id}
                  title={p.title}
                  meta={`${p.kicker} · ${p.summary}`}
                  thumb={<Thumb p={p} />}
                >
                  <ProjectSlides p={p} />
                </ProjectAccordion>
              ))}
            </div>
          </section>

          {/* 이력 — 경력·교육·수상·자격, 보유 기술, 커뮤니티 운영 경험 */}
          <CareerSection />

          {/* 토이 프로젝트 */}
          <section>
            <SectionTitle
              id="toys"
              title="토이 프로젝트 (feat. 바이브코딩)"
              desc="Claude Code와 Codex를 활용해 개발한 개인 프로젝트 웹 서비스입니다."
            />
            <ToyGrid works={toys} summaries={TOY_SUMMARIES} />
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                {
                  href: "/interaction-lab",
                  label: "Interaction Lab",
                  desc: "사용자 피드백으로 고친 UX 기록",
                  icon: FlaskConical,
                },
                {
                  href: "/engineering-note",
                  label: "Engineering Note",
                  desc: "기술 문제를 실험으로 확인한 기록",
                  icon: NotebookPen,
                },
              ].map(({ href, label, desc, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex flex-col gap-1 rounded-xl border border-white/10 glass px-4 py-3 transition-colors hover:border-white/25"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-medium">
                    <Icon className="size-4 text-gray-400" />
                    {label}
                  </span>
                  <span className="text-xs break-keep text-gray-500">
                    {desc}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </main>
      </div>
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
            {g.tag} · <span className="font-mono">{g.period}</span>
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
