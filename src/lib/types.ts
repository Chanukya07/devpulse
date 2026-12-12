export type Language = {
  name: string;
  count: number;
  percent: number;
  color: string;
};

export type Repo = {
  name: string;
  description: string | null;
  url: string;
  stars: number;
  forks: number;
  language: string | null;
  color: string;
  pushedAt: string;
  topics: string[];
};

export type ScorePart = {
  key: string;
  label: string;
  value: number; // 0-100
  weight: number; // percent of total
  detail: string;
};

export type Score = {
  total: number;
  grade: string;
  title: string;
  parts: ScorePart[];
};

export type Report = {
  user: {
    login: string;
    name: string | null;
    avatarUrl: string;
    bio: string | null;
    company: string | null;
    location: string | null;
    blog: string | null;
    twitter: string | null;
    htmlUrl: string;
    createdAt: string;
    followers: number;
    following: number;
    publicRepos: number;
    publicGists: number;
    type: string;
  };
  stats: {
    totalStars: number;
    totalForks: number;
    originalRepos: number;
    forkedRepos: number;
    accountYears: number;
    reposAnalyzed: number;
  };
  languages: Language[];
  topRepos: Repo[];
  reposPerYear: { label: string; value: number }[];
  activity: {
    daily: { label: string; value: number }[];
    truncated: boolean;
    since: string | null;
    byType: { label: string; value: number }[];
    events: number;
    activeDays: number;
    lastActive: string | null;
  };
  score: Score;
  fetchedAt: string;
};

export type ReportResult =
  | { ok: true; report: Report }
  | { ok: false; code: "NOT_FOUND" | "RATE_LIMITED" | "INVALID" | "ERROR"; message: string };
