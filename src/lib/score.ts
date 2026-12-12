import type { Score, ScorePart } from "./types";

const logScale = (value: number, max: number) =>
  Math.max(0, Math.min(100, Math.round((Math.log10(value + 1) / Math.log10(max + 1)) * 100)));
const linear = (value: number, max: number) => Math.max(0, Math.min(100, Math.round((value / max) * 100)));

export type ScoreInput = {
  stars: number;
  followers: number;
  originalRepos: number;
  languages: number;
  activeDays: number;
  accountYears: number;
};

const GRADES: [number, string, string][] = [
  [90, "S", "Open Source Legend"],
  [80, "A+", "Rockstar"],
  [70, "A", "Seasoned Pro"],
  [60, "B+", "Prolific Builder"],
  [50, "B", "Solid Builder"],
  [40, "C+", "Rising Developer"],
  [30, "C", "Explorer"],
  [0, "D", "Getting Started"],
];

export function computeScore(i: ScoreInput): Score {
  const parts: ScorePart[] = [
    { key: "impact", label: "Impact", weight: 30, value: logScale(i.stars, 5000), detail: `${i.stars.toLocaleString("en")} stars earned` },
    { key: "community", label: "Community", weight: 20, value: logScale(i.followers, 2000), detail: `${i.followers.toLocaleString("en")} followers` },
    { key: "activity", label: "Activity", weight: 20, value: linear(i.activeDays, 30), detail: `${i.activeDays} active days recently` },
    { key: "portfolio", label: "Portfolio", weight: 15, value: logScale(i.originalRepos, 50), detail: `${i.originalRepos} original repos` },
    { key: "versatility", label: "Versatility", weight: 10, value: linear(i.languages, 8), detail: `${i.languages} languages used` },
    { key: "tenure", label: "Tenure", weight: 5, value: linear(i.accountYears, 8), detail: `${i.accountYears.toFixed(1)} years on GitHub` },
  ];
  const total = Math.round(parts.reduce((sum, p) => sum + (p.value * p.weight) / 100, 0));
  const [, grade, title] = GRADES.find(([min]) => total >= min) ?? GRADES[GRADES.length - 1];
  return { total, grade, title, parts };
}
