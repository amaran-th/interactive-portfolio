import Image from "next/image";
import { ArrowUpRight, BookOpen } from "lucide-react";
import ContributionGraph from "./ContributionGraph";
import { PROFILE } from "./data";
import type { BlogPost, Contributions, GithubProfile } from "./feeds";
import { GithubIcon } from "./icons";

/** 메인 활동 섹션 — GitHub 프로필·잔디 | 블로그 최신 글을 2:3으로 나란히(lg 미만은 위아래). 블로그 글은 썸네일 카드를 가로로 늘어놓는다(sm 미만은 가로로 넘겨 보고, lg 이상은 칸이 좁아 3개만) */
export default function ActivityCards({
  profile,
  contributions,
  posts,
}: {
  profile: GithubProfile | null;
  contributions: Contributions | null;
  posts: BlogPost[];
}) {
  return (
    <div className="grid gap-3 lg:grid-cols-[2fr_3fr]">
      <GithubCard profile={profile} contributions={contributions} />
      <PostsCard posts={posts} />
    </div>
  );
}

function GithubCard({
  profile,
  contributions,
}: {
  profile: GithubProfile | null;
  contributions: Contributions | null;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-white/10 glass">
      <a
        href={PROFILE.github}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-3 border-b border-white/10 p-4 transition-colors hover:bg-white/4"
      >
        {profile ? (
          <Image
            src={profile.avatar}
            alt=""
            width={48}
            height={48}
            unoptimized
            className="size-12 shrink-0 rounded-full border border-white/10"
          />
        ) : (
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5">
            <GithubIcon className="size-6" />
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold">
            {profile?.name ?? PROFILE.handle}
          </span>
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <GithubIcon className="size-3.5" />@
            {profile?.login ?? PROFILE.githubUser}
          </span>
          {profile ? (
            <span className="mt-1 block text-[11px] text-gray-500">
              저장소{" "}
              <span className="font-mono text-gray-300">
                {profile.publicRepos}
              </span>{" "}
              · 팔로워{" "}
              <span className="font-mono text-gray-300">
                {profile.followers}
              </span>
            </span>
          ) : null}
        </span>
        <ArrowUpRight className="size-4 shrink-0 text-gray-500 group-hover:text-white" />
      </a>
      <div className="p-4">
        {contributions ? (
          <ContributionGraph data={contributions} weeks={26} />
        ) : (
          <Fallback href={PROFILE.github} label="GitHub에서 보기" />
        )}
      </div>
    </section>
  );
}

function Fallback({ href, label }: { href: string; label: string }) {
  return (
    <p className="text-sm text-gray-500">
      목록을 불러오지 못했습니다.{" "}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:text-white"
      >
        {label}
      </a>
    </p>
  );
}

function CardHead({
  icon,
  title,
  href,
  label,
}: {
  icon: React.ReactNode;
  title: string;
  href: string;
  label: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5">
      <h2 className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight">
        {icon}
        {title}
      </h2>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-0.5 text-[11px] text-gray-500 transition-colors hover:text-white"
      >
        {label}
        <ArrowUpRight className="size-3" />
      </a>
    </div>
  );
}

/** 블로그 최신 글 — 작은 썸네일 + 제목 목록 */
function PostsCard({ posts }: { posts: BlogPost[] }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-white/10 glass">
      <CardHead
        icon={<BookOpen className="size-4" />}
        title="블로그 최신 글"
        href={PROFILE.blog}
        label="amaranth.log"
      />
      {posts.length ? (
        <ul className="flex snap-x snap-mandatory gap-1 overflow-x-auto p-2 sm:grid sm:grid-cols-4 sm:overflow-visible lg:grid-cols-3">
          {posts.map((p, i) => (
            <li
              key={p.href}
              className={`w-40 shrink-0 snap-start sm:w-auto ${i >= 3 ? "lg:hidden" : ""}`}
            >
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col gap-2 rounded-lg p-2 transition-colors hover:bg-white/5"
              >
                <span className="aspect-[16/10] w-full overflow-hidden rounded-md bg-white/5">
                  {p.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element -- 노션 이미지 URL은 외부 도메인이라 그대로 쓴다
                    <img
                      src={p.thumbnail}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="line-clamp-3 text-[13px] leading-snug break-keep text-gray-200 group-hover:text-white">
                    {p.title}
                  </span>
                  <span className="font-mono text-[10.5px] text-gray-500">
                    {p.date}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="p-4">
          <Fallback href={PROFILE.blog} label="블로그에서 보기" />
        </div>
      )}
    </section>
  );
}
