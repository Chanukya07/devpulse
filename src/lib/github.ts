import { cacheLife, cacheTag } from "next/cache";
import { languageColor } from "./colors";
import { USERNAME_RE } from "./format";
import { computeScore } from "./score";
import type { Language, Repo, Report, ReportResult } from "./types";

const API = process.env.GITHUB_API_URL || "https://api.github.com";
const DAY = 86_400_000;

type GhUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  blog: string | null;
  twitter_username: string | null;
  html_url: string;
  created_at: string;
  followers: number;
  following: number;
  public_repos: number;
  public_gists: number;
  type: string;
};

type GhRepo = {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  fork: boolean;
  archived: boolean;
  created_at: string;
  pushed_at: string;
  topics?: string[];
};

type GhEvent = { type: string; created_at: string };

class GitHubError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

async function gh<T>(path: string): Promise<T> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "devpulse-app",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`${API}${path}`, { headers });
  if (!res.ok) {
    const limited = res.status === 429 || (res.status === 403 && res.headers.get("x-ratelimit-remaining") === "0");
    throw new GitHubError(limited ? 429 : res.status, `GitHub responded ${res.status} for ${path}`);
  }
  return res.json() as Promise<T>;
}

const EVENT_LABELS: Record<string, string> = {
  PushEvent: "Pushes",
  PullRequestEvent: "Pull requests",
  PullRequestReviewEvent: "Reviews",
  PullRequestReviewCommentEvent: "Reviews",
  IssuesEvent: "Issues",
  IssueCommentEvent: "Comments",
  CommitCommentEvent: "Comments",
  CreateEvent: "Created",
  WatchEvent: "Starred",
  ForkEvent: "Forked",
  ReleaseEvent: "Releases",
};

export function buildReport(user: GhUser, repos: GhRepo[], events: GhEvent[], now = Date.now(), eventCap = 100): Report {
  const owned = repos.filter((r) => !r.fork);
  const totalStars = owned.reduce((s, r) => s + r.stargazers_count, 0);
  const totalForks = owned.reduce((s, r) => s + r.forks_count, 0);

  // Languages by number of original repos using them as their main language.
  const langCounts = new Map<string, number>();
  for (const r of owned) if (r.language) langCounts.set(r.language, (langCounts.get(r.language) ?? 0) + 1);
  const langTotal = [...langCounts.values()].reduce((a, b) => a + b, 0);
  const sorted = [...langCounts.entries()].sort((a, b) => b[1] - a[1]);
  const top = sorted.slice(0, 7);
  const rest = sorted.slice(7).reduce((s, [, c]) => s + c, 0);
  const languages: Language[] = [...top, ...(rest ? ([["Other", rest]] as [string, number][]) : [])].map(
    ([name, count]) => ({ name, count, percent: langTotal ? (count / langTotal) * 100 : 0, color: languageColor(name) }),
  );

  const topRepos: Repo[] = [...owned]
    .sort((a, b) => b.stargazers_count - a.stargazers_count || b.forks_count - a.forks_count || +new Date(b.pushed_at) - +new Date(a.pushed_at))
    .slice(0, 6)
    .map((r) => ({
      name: r.name,
      description: r.description,
      url: r.html_url,
      stars: r.stargazers_count,
      forks: r.forks_count,
      language: r.language,
      color: languageColor(r.language),
      pushedAt: r.pushed_at,
      topics: (r.topics ?? []).slice(0, 4),
    }));

  // Repositories created per year, from account creation to now.
  const firstYear = new Date(user.created_at).getUTCFullYear();
  const thisYear = new Date(now).getUTCFullYear();
  const perYear = new Map<number, number>();
  for (let y = Math.max(firstYear, thisYear - 11); y <= thisYear; y++) perYear.set(y, 0);
  for (const r of owned) {
    const y = new Date(r.created_at).getUTCFullYear();
    if (perYear.has(y)) perYear.set(y, (perYear.get(y) ?? 0) + 1);
  }
  const reposPerYear = [...perYear.entries()].map(([y, value]) => ({ label: String(y), value }));

  // Public activity: active days over the last 13 weeks, and a daily chart for the last 30 days.
  const windowStart = now - 13 * 7 * DAY;
  const recent = events.filter((e) => +new Date(e.created_at) >= windowStart);
  const today = Math.floor(now / DAY) * DAY;
  const daily = Array.from({ length: 30 }, (_, i) => ({
    label: new Date(today - (29 - i) * DAY).toLocaleDateString("en", { month: "short", day: "numeric", timeZone: "UTC" }),
    value: 0,
  }));
  const days = new Set<string>();
  const types = new Map<string, number>();
  for (const e of recent) {
    const t = +new Date(e.created_at);
    const idx = 29 - Math.floor((today - Math.floor(t / DAY) * DAY) / DAY);
    if (idx >= 0 && idx < 30) daily[idx].value++;
    days.add(e.created_at.slice(0, 10));
    const label = EVENT_LABELS[e.type] ?? "Other";
    types.set(label, (types.get(label) ?? 0) + 1);
  }
  const oldest = events.length ? events[events.length - 1].created_at : null;
  const truncated = events.length >= eventCap && oldest !== null && +new Date(oldest) > windowStart;
  const byType = [...types.entries()].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);

  const accountYears = (now - +new Date(user.created_at)) / (365.25 * DAY);
  const score = computeScore({
    stars: totalStars,
    followers: user.followers,
    originalRepos: owned.length,
    languages: langCounts.size,
    activeDays: days.size,
    accountYears,
  });

  return {
    user: {
      login: user.login,
      name: user.name,
      avatarUrl: user.avatar_url,
      bio: user.bio,
      company: user.company,
      location: user.location,
      blog: user.blog || null,
      twitter: user.twitter_username,
      htmlUrl: user.html_url,
      createdAt: user.created_at,
      followers: user.followers,
      following: user.following,
      publicRepos: user.public_repos,
      publicGists: user.public_gists,
      type: user.type,
    },
    stats: {
      totalStars,
      totalForks,
      originalRepos: owned.length,
      forkedRepos: repos.length - owned.length,
      accountYears,
      reposAnalyzed: repos.length,
    },
    languages,
    topRepos,
    reposPerYear,
    activity: {
      daily,
      truncated,
      since: truncated ? oldest : null,
      byType,
      events: recent.length,
      activeDays: days.size,
      lastActive: events[0]?.created_at ?? null,
    },
    score,
    fetchedAt: new Date(now).toISOString(),
  };
}

async function fetchRepos(login: string, total: number): Promise<GhRepo[]> {
  const pages = Math.min(3, Math.max(1, Math.ceil(total / 100)));
  const results = await Promise.all(
    Array.from({ length: pages }, (_, i) =>
      gh<GhRepo[]>(`/users/${login}/repos?per_page=100&page=${i + 1}&sort=pushed&type=owner`),
    ),
  );
  return results.flat();
}

const eventPages = () => (process.env.GITHUB_TOKEN ? 3 : 1);

async function fetchEvents(login: string): Promise<GhEvent[]> {
  const pages = eventPages();
  const out: GhEvent[] = [];
  for (let page = 1; page <= pages; page++) {
    const batch = await gh<GhEvent[]>(`/users/${login}/events/public?per_page=100&page=${page}`);
    out.push(...batch);
    if (batch.length < 100) break;
  }
  return out;
}

/** Builds a developer report for a GitHub user. Cached per username. */
export async function getReport(username: string): Promise<ReportResult> {
  "use cache";
  cacheTag(`report:${username.toLowerCase()}`);

  if (!USERNAME_RE.test(username)) {
    cacheLife("max");
    return { ok: false, code: "INVALID", message: "That doesn't look like a valid GitHub username." };
  }
  try {
    const user = await gh<GhUser>(`/users/${encodeURIComponent(username)}`);
    const [repos, events] = await Promise.all([fetchRepos(user.login, user.public_repos), fetchEvents(user.login)]);
    cacheLife("hours");
    return { ok: true, report: buildReport(user, repos, events, Date.now(), eventPages() * 100) };
  } catch (err) {
    const status = err instanceof GitHubError ? err.status : 500;
    if (status === 404) {
      cacheLife("hours");
      return { ok: false, code: "NOT_FOUND", message: `No GitHub user called “${username}”.` };
    }
    cacheLife("seconds");
    if (status === 429) {
      return {
        ok: false,
        code: "RATE_LIMITED",
        message: "GitHub's API rate limit was reached. Please try again in a few minutes.",
      };
    }
    console.error(err);
    return { ok: false, code: "ERROR", message: "Something went wrong talking to GitHub. Please try again." };
  }
}
