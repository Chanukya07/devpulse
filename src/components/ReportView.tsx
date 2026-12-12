/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Bars, Donut, HBars, ScoreRing } from "@/components/Charts";
import { ShareButtons } from "@/components/ShareButtons";
import { compact, monthYear, relativeDays } from "@/lib/format";
import type { Report } from "@/lib/types";

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="card !p-4">
      <div className="text-xs font-medium uppercase tracking-wide text-zinc-500">{label}</div>
      <div className="mt-1 text-2xl font-semibold tabular-nums">{value}</div>
      {hint && <div className="mt-0.5 text-xs text-zinc-500">{hint}</div>}
    </div>
  );
}

function Section({ title, subtitle, children, className = "" }: { title: string; subtitle?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`card ${className}`}>
      <h2 className="font-semibold">{title}</h2>
      {subtitle && <p className="mt-0.5 text-sm text-zinc-500">{subtitle}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className="py-8 text-center text-sm text-zinc-500">{children}</p>;
}

function Highlights({ report }: { report: Report }) {
  const { languages, topRepos, stats, activity } = report;
  const topLang = languages.find((l) => l.name !== "Other");
  const best = topRepos[0];
  const busiest = [...activity.daily].sort((a, b) => b.value - a.value)[0];
  const items = [
    { label: "Main language", value: topLang ? `${topLang.name} · ${topLang.percent.toFixed(0)}%` : "—" },
    { label: "Best project", value: best ? `${best.name} · ★ ${compact(best.stars)}` : "—" },
    { label: "Stars per repo", value: stats.originalRepos ? compact(Math.round(stats.totalStars / stats.originalRepos)) : "0" },
    { label: "Busiest day", value: busiest && busiest.value ? `${busiest.label} · ${busiest.value} events` : "—" },
  ];
  return (
    <div className="card col-span-2 !p-4 sm:col-span-3">
      <div className="text-xs font-medium uppercase tracking-wide text-zinc-500">Highlights</div>
      <dl className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {items.map((i) => (
          <div key={i.label} className="flex items-baseline justify-between gap-3 border-b border-zinc-100 pb-2 last:border-0 dark:border-zinc-800 sm:[&:nth-last-child(2)]:border-0">
            <dt className="text-sm text-zinc-500">{i.label}</dt>
            <dd className="truncate text-sm font-medium">{i.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function ReportView({ report }: { report: Report }) {
  const { user, stats, score, languages, topRepos, activity, reposPerYear } = report;
  const now = new Date(report.fetchedAt).getTime();
  const blogHref = user.blog ? (user.blog.startsWith("http") ? user.blog : `https://${user.blog}`) : null;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6">
      {/* Profile header */}
      <section className="card flex flex-col gap-6 sm:flex-row sm:items-center">
        <img src={user.avatarUrl} alt={`${user.login}'s avatar`} width={112} height={112} className="h-28 w-28 rounded-2xl border border-zinc-200 dark:border-zinc-800" />
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-2xl font-bold sm:text-3xl">{user.name ?? user.login}</h1>
          <a href={user.htmlUrl} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-indigo-500">
            @{user.login}
          </a>
          {user.bio && <p className="mt-2 max-w-2xl text-zinc-700 dark:text-zinc-300">{user.bio}</p>}
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-zinc-500">
            {user.company && <span>🏢 {user.company}</span>}
            {user.location && <span>📍 {user.location}</span>}
            {blogHref && (
              <a href={blogHref} target="_blank" rel="noreferrer nofollow" className="hover:text-indigo-500">
                🔗 {user.blog}
              </a>
            )}
            {user.twitter && (
              <a href={`https://x.com/${user.twitter}`} target="_blank" rel="noreferrer" className="hover:text-indigo-500">
                𝕏 @{user.twitter}
              </a>
            )}
            <span>📅 Joined {monthYear(user.createdAt)}</span>
          </div>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <ShareButtons login={user.login} score={score.total} />
          <Link href={`/compare?a=${user.login}`} className="text-sm text-indigo-600 hover:underline dark:text-indigo-400">
            Compare with someone →
          </Link>
        </div>
      </section>

      {/* Score + stats */}
      <div className="grid gap-6 lg:grid-cols-5">
        <Section title="DevPulse score" subtitle={score.title} className="lg:col-span-2">
          <div className="flex flex-col items-center gap-6 sm:flex-row lg:flex-col xl:flex-row">
            <ScoreRing value={score.total} grade={score.grade} />
            <ul className="w-full flex-1 space-y-2.5">
              {score.parts.map((p) => (
                <li key={p.key} title={p.detail}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-zinc-600 dark:text-zinc-400">
                      {p.label} <span className="text-xs text-zinc-400">({p.weight}%)</span>
                    </span>
                    <span className="font-medium tabular-nums">{p.value}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                    <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-pink-500" style={{ width: `${Math.max(2, p.value)}%` }} />
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-500">{p.detail}</div>
                </li>
              ))}
            </ul>
          </div>
        </Section>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-3 lg:content-start">
          <Stat label="Total stars" value={compact(stats.totalStars)} hint="on original repos" />
          <Stat label="Followers" value={compact(user.followers)} hint={`following ${compact(user.following)}`} />
          <Stat label="Public repos" value={compact(user.publicRepos)} hint={`${stats.originalRepos} original · ${stats.forkedRepos} forks`} />
          <Stat label="Total forks" value={compact(stats.totalForks)} hint="of their projects" />
          <Stat label="Active days" value={String(activity.activeDays)} hint="last 13 weeks" />
          <Stat label="Last active" value={activity.lastActive ? relativeDays(activity.lastActive, now) : "—"} hint="public activity" />
          <Highlights report={report} />
        </div>
      </div>

      {/* Languages + activity */}
      <div className="grid gap-6 lg:grid-cols-5">
        <Section title="Top languages" subtitle="Main language of each original repository" className="lg:col-span-2">
          {languages.length ? (
            <div className="flex flex-col items-center gap-6 sm:flex-row">
              <Donut data={languages} />
              <ul className="w-full flex-1 space-y-2 text-sm">
                {languages.map((l) => (
                  <li key={l.name} className="flex items-center gap-2">
                    <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: l.color }} />
                    <span className="flex-1 truncate">{l.name}</span>
                    <span className="tabular-nums text-zinc-500">{l.percent.toFixed(1)}%</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <Empty>No languages detected in public repositories.</Empty>
          )}
        </Section>
        <Section
          title="Recent activity"
          subtitle={
            activity.truncated && activity.since
              ? `Latest ${activity.events} public events, since ${new Date(activity.since).toLocaleDateString("en", { month: "short", day: "numeric", timeZone: "UTC" })}`
              : `${activity.events} public events over the last 13 weeks`
          }
          className="lg:col-span-3"
        >
          {activity.events ? (
            <div className="grid gap-6 md:grid-cols-5">
              <div className="md:col-span-3">
                <Bars data={activity.daily} every={7} label="Daily public activity, last 30 days" />
                <p className="mt-1 text-center text-xs text-zinc-500">Events per day, last 30 days</p>
              </div>
              <div className="md:col-span-2">
                <HBars data={activity.byType.slice(0, 6)} />
              </div>
            </div>
          ) : (
            <Empty>No public activity in the last 13 weeks.</Empty>
          )}
        </Section>
      </div>

      {/* Top repos */}
      <Section title="Most starred repositories" subtitle="Original work, ranked by stars">
        {topRepos.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topRepos.map((r) => (
              <a
                key={r.name}
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col rounded-xl border border-zinc-200 p-4 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-zinc-800 dark:hover:border-indigo-700"
              >
                <div className="truncate font-semibold text-indigo-600 group-hover:underline dark:text-indigo-400">{r.name}</div>
                <p className="mt-1 line-clamp-2 flex-1 text-sm text-zinc-600 dark:text-zinc-400">{r.description ?? "No description"}</p>
                {r.topics.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {r.topics.map((t) => (
                      <span key={t} className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 whitespace-nowrap text-xs text-zinc-500">
                  {r.language && (
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: r.color }} />
                      {r.language}
                    </span>
                  )}
                  <span>★ {compact(r.stars)}</span>
                  <span>⑂ {compact(r.forks)}</span>
                  <span className="ml-auto">updated {relativeDays(r.pushedAt, now)}</span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <Empty>No original public repositories yet.</Empty>
        )}
      </Section>

      <Section title="Repositories created per year" subtitle="Original repositories, by year created">
        <Bars data={reposPerYear} height={180} every={reposPerYear.length > 8 ? 2 : 1} label="Repositories created per year" />
      </Section>

      <p className="text-center text-xs text-zinc-500">
        Generated {new Date(report.fetchedAt).toUTCString()} from {stats.reposAnalyzed} repositories. Activity covers public events only.
      </p>
    </div>
  );
}

export function ReportError({ message, code }: { message: string; code: string }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-rose-50 text-2xl dark:bg-rose-950/50">
        {code === "RATE_LIMITED" ? "⏳" : "🔍"}
      </div>
      <h1 className="text-2xl font-bold">{code === "RATE_LIMITED" ? "Slow down a little" : "Couldn't build that report"}</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">{message}</p>
      <Link href="/" className="mt-6 inline-block rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-2 font-medium text-white">
        Search another profile
      </Link>
    </div>
  );
}

export function ReportSkeleton() {
  const block = "animate-pulse rounded-2xl bg-zinc-200/70 dark:bg-zinc-800/70";
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6" aria-busy="true" aria-label="Loading report">
      <div className={`${block} h-40`} />
      <div className="grid gap-6 lg:grid-cols-5">
        <div className={`${block} h-80 lg:col-span-2`} />
        <div className={`${block} h-80 lg:col-span-3`} />
      </div>
      <div className={`${block} h-64`} />
    </div>
  );
}
