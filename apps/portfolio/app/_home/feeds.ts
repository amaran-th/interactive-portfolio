import { PROFILE } from "./data";

const REVALIDATE = 86400; // 하루 — page.tsx의 revalidate와 맞춘다

export type BlogPost = {
  title: string;
  href: string;
  date: string; // YYYY-MM-DD
  category?: string;
  summary?: string;
  thumbnail?: string;
};

type BlogCard = {
  slug: string;
  title: string;
  date?: { start_date?: string };
  createdTime?: string;
  category?: string[];
  summary?: string;
  thumbnail?: string;
};

/**
 * 블로그(amaranth-morethan-log)의 공개 글 목록.
 * 블로그의 `/api/search-index`는 공개(Public) 글만 카드 형태로 돌려준다.
 * 실패하면 빈 배열 — 섹션은 블로그 링크만 보여 준다.
 */
export async function getLatestPosts(limit = 5): Promise<BlogPost[]> {
  try {
    const res = await fetch(`${PROFILE.blog}/api/search-index`, {
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return [];
    const cards = (await res.json()) as BlogCard[];
    return cards
      .filter((c) => c.slug && c.title)
      .map((c) => ({
        title: c.title,
        href: `${PROFILE.blog}/${encodeURIComponent(c.slug)}`,
        date:
          c.date?.start_date ??
          (c.createdTime
            ? new Date(c.createdTime).toISOString().slice(0, 10)
            : ""),
        category: c.category?.[0],
        summary: c.summary,
        thumbnail: c.thumbnail,
      }))
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, limit);
  } catch {
    return [];
  }
}

export type GithubProfile = {
  login: string;
  name: string | null;
  avatar: string;
  bio: string | null;
  publicRepos: number;
  followers: number;
};

/** GitHub 공개 프로필(비인증 API, 시간당 60회) — ISR로 하루에 한 번만 부른다. 실패하면 null. */
export async function getGithubProfile(): Promise<GithubProfile | null> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${PROFILE.githubUser}`,
      {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: REVALIDATE },
      },
    );
    if (!res.ok) return null;
    const u = (await res.json()) as {
      login: string;
      name: string | null;
      avatar_url: string;
      bio: string | null;
      public_repos: number;
      followers: number;
    };
    return {
      login: u.login,
      name: u.name,
      avatar: u.avatar_url,
      bio: u.bio,
      publicRepos: u.public_repos,
      followers: u.followers,
    };
  } catch {
    return null;
  }
}

export type ContributionDay = { date: string; level: number; count: number };
export type Contributions = { days: ContributionDay[]; total: number };

/**
 * GitHub 잔디. 공개 기여 캘린더 HTML(`/users/<id>/contributions`)에서
 * 날짜·단계(data-level 0~4)와 툴팁의 기여 수를 뽑는다. 형식이 바뀌어 못 읽으면 null.
 */
export async function getContributions(): Promise<Contributions | null> {
  try {
    const res = await fetch(
      `https://github.com/users/${PROFILE.githubUser}/contributions`,
      {
        next: { revalidate: REVALIDATE },
      },
    );
    if (!res.ok) return null;
    const html = await res.text();

    const counts = new Map<string, number>();
    for (const m of html.matchAll(
      /<tool-tip[^>]*for="([^"]+)"[^>]*>(\d+) contributions? on/g,
    )) {
      counts.set(m[1], Number(m[2]));
    }
    const days: ContributionDay[] = [];
    for (const m of html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)) {
      const tag = m[0];
      const date = tag.match(/data-date="([\d-]+)"/)?.[1];
      const level = tag.match(/data-level="(\d)"/)?.[1];
      const id = tag.match(/id="([^"]+)"/)?.[1];
      if (!date || level === undefined) continue;
      days.push({
        date,
        level: Number(level),
        count: (id && counts.get(id)) || 0,
      });
    }
    if (!days.length) return null;
    days.sort((a, b) => a.date.localeCompare(b.date));
    return { days, total: days.reduce((n, d) => n + d.count, 0) };
  } catch {
    return null;
  }
}
