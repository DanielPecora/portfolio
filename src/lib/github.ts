import { siteConfig } from "@/config/site";

export type GitHubProfile = {
  login: string;
  name: string | null;
  bio: string | null;
  avatarUrl: string;
  publicRepos: number;
  url: string;
};

export type LanguageShare = { name: string; percent: number };

const API = "https://api.github.com";
const REQUEST = {
  headers: { Accept: "application/vnd.github+json" },
  // Cached for 24 hours by the fetch cache / ISR.
  next: { revalidate: 86400 },
} as const;

/**
 * Public GitHub profile (no token, no follower counts). Returns null on any
 * failure so the UI can fall back.
 */
export async function getGitHubProfile(): Promise<GitHubProfile | null> {
  try {
    const res = await fetch(`${API}/users/${siteConfig.githubUser}`, REQUEST);
    if (!res.ok) return null;
    const data = await res.json();
    if (
      typeof data.login !== "string" ||
      typeof data.avatar_url !== "string" ||
      typeof data.html_url !== "string"
    ) {
      return null;
    }
    return {
      login: data.login,
      name: typeof data.name === "string" ? data.name : null,
      bio: typeof data.bio === "string" ? data.bio : null,
      avatarUrl: data.avatar_url,
      publicRepos: Number(data.public_repos) || 0,
      url: data.html_url,
    };
  } catch {
    return null;
  }
}

/**
 * Top 4 primary languages across owned, non-fork public repos, as percentages
 * of those top 4 (so the bar always fills). Returns null on failure.
 */
export async function getGitHubLanguages(): Promise<LanguageShare[] | null> {
  try {
    const res = await fetch(
      `${API}/users/${siteConfig.githubUser}/repos?per_page=100&type=owner`,
      REQUEST,
    );
    if (!res.ok) return null;
    const repos: unknown = await res.json();
    if (!Array.isArray(repos)) return null;

    const counts = new Map<string, number>();
    for (const repo of repos) {
      if (repo?.fork || typeof repo?.language !== "string") continue;
      counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
    }
    const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
    const total = top.reduce((sum, [, n]) => sum + n, 0);
    if (total === 0) return null;
    return top.map(([name, n]) => ({
      name,
      percent: Math.round((n / total) * 100),
    }));
  } catch {
    return null;
  }
}
