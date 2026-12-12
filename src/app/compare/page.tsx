/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ScoreRing } from "@/components/Charts";
import { CompareForm } from "@/components/CompareForm";
import { compact } from "@/lib/format";
import { getReport } from "@/lib/github";
import type { Report } from "@/lib/types";

export const metadata: Metadata = {
  title: "Compare developers",
  description: "Put two GitHub profiles side by side and see who leads in each area.",
};

type Row = { label: string; get: (r: Report) => number; format?: (n: number) => string };

const ROWS: Row[] = [
  { label: "DevPulse score", get: (r) => r.score.total },
  { label: "Total stars", get: (r) => r.stats.totalStars, format: compact },
  { label: "Followers", get: (r) => r.user.followers, format: compact },
  { label: "Original repos", get: (r) => r.stats.originalRepos },
  { label: "Total forks", get: (r) => r.stats.totalForks, format: compact },
  { label: "Languages", get: (r) => r.languages.filter((l) => l.name !== "Other").length },
  { label: "Active days (13 wks)", get: (r) => r.activity.activeDays },
  { label: "Years on GitHub", get: (r) => Math.round(r.stats.accountYears * 10) / 10 },
];

function Head({ r, winner }: { r: Report; winner: boolean }) {
  return (
    <div className={`card rise flex flex-col items-center text-center ${winner ? "ring-2 ring-fuchsia-500/70 shadow-xl shadow-fuchsia-500/15" : ""}`}>
      <img src={r.user.avatarUrl} alt="" width={72} height={72} className="h-18 w-18 rounded-2xl" />
      <Link href={`/u/${r.user.login}`} className="mt-3 font-semibold hover:text-violet-500">
        {r.user.name ?? r.user.login}
      </Link>
      <div className="text-sm text-zinc-500">@{r.user.login}</div>
      <ScoreRing value={r.score.total} grade={r.score.grade} size={130} />
      <div className="text-sm font-medium text-violet-600 dark:text-violet-400">{winner ? "🏆 Higher score" : r.score.title}</div>
    </div>
  );
}

async function Comparison({ searchParams }: { searchParams: PageProps<"/compare">["searchParams"] }) {
  const sp = await searchParams;
  const a = typeof sp.a === "string" ? sp.a : "";
  const b = typeof sp.b === "string" ? sp.b : "";
  const form = (
    <div className="mx-auto max-w-3xl">
      <CompareForm a={a} b={b} />
    </div>
  );
  if (!a || !b) return form;

  const [ra, rb] = await Promise.all([getReport(a), getReport(b)]);
  if (!ra.ok || !rb.ok) {
    const errors = [ra, rb].flatMap((r) => (r.ok ? [] : [r.message]));
    return (
      <>
        {form}
        <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
          {errors.join(" ")}
        </div>
      </>
    );
  }
  const A = ra.report;
  const B = rb.report;
  const rows = ROWS.map((row) => ({ ...row, va: row.get(A), vb: row.get(B) }));
  const winsA = rows.filter((r) => r.va > r.vb).length;
  const winsB = rows.filter((r) => r.vb > r.va).length;
  const cls = (win: boolean) =>
    `w-1/3 px-4 py-3 text-center tabular-nums ${win ? "font-semibold text-violet-600 dark:text-violet-400" : "text-zinc-600 dark:text-zinc-400"}`;

  return (
    <>
      {form}
      <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-4 sm:gap-6">
        <Head r={A} winner={A.score.total > B.score.total} />
        <Head r={B} winner={B.score.total > A.score.total} />
      </div>
      <div className="card mx-auto mt-6 max-w-4xl !p-0">
        <table className="w-full text-sm">
          <tbody>
            {rows.map((row) => {
              const f = row.format ?? ((n: number) => String(n));
              return (
                <tr key={row.label} className="border-b border-zinc-100 last:border-0 dark:border-zinc-800">
                  <td className={cls(row.va > row.vb)}>{f(row.va)}</td>
                  <td className="w-1/3 px-4 py-3 text-center text-zinc-500">{row.label}</td>
                  <td className={cls(row.vb > row.va)}>{f(row.vb)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-center text-sm text-zinc-500">
        @{A.user.login} leads in {winsA} {winsA === 1 ? "area" : "areas"}, @{B.user.login} in {winsB}.
      </p>
    </>
  );
}

export default function ComparePage({ searchParams }: PageProps<"/compare">) {
  return (
    <div className="px-4 py-12 sm:px-6">
      <div className="mx-auto mb-8 max-w-3xl text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Compare developers</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">Two GitHub profiles, side by side.</p>
      </div>
      <Suspense fallback={<div className="mx-auto h-14 max-w-3xl animate-pulse rounded-xl bg-zinc-200/70 dark:bg-zinc-800/70" />}>
        <Comparison searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
