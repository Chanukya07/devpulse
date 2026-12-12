/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { SearchForm } from "@/components/SearchForm";
import { PulseGrid } from "@/components/PulseGrid";
import { PulseLine } from "@/components/PulseLine";

const EXAMPLES = ["torvalds", "gaearon", "sindresorhus", "yyx990803", "tj"];

const FEATURES = [
  { icon: "◎", title: "Developer score", body: "A 0 to 100 score built from impact, community, activity, portfolio, versatility and tenure." },
  { icon: "◐", title: "Language mix", body: "See which languages power a developer's original work, at a glance." },
  { icon: "★", title: "Best repositories", body: "The most starred projects, with stars, forks and topics." },
  { icon: "∿", title: "Recent activity", body: "A live pulse of daily public activity for the last month, by pushes, PRs, reviews and more." },
  { icon: "⇄", title: "Head to head", body: "Compare two developers side by side and see who leads in each area." },
  { icon: "↗", title: "Made to share", body: "Every report has its own link and a social preview image for LinkedIn and X." },
];

const SAMPLE = [0, 2, 1, 0, 4, 6, 2, 0, 0, 3, 8, 5, 1, 0, 2, 7, 3, 0, 1, 9, 4, 2, 0, 0, 5, 3, 6, 1, 2, 4];

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_70%_65%_at_50%_45%,#000_30%,transparent_80%)]">
          <PulseGrid className="opacity-70 dark:opacity-60" />
        </div>
        <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 pb-20 pt-20 text-center sm:pt-28">
          <span className="rise mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-3 py-1 text-xs font-medium text-zinc-700 backdrop-blur dark:text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fuchsia-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-fuchsia-500" />
            </span>
            Free · No sign-in · Any public profile
          </span>
          <h1 className="rise text-4xl font-bold tracking-tight sm:text-6xl" style={{ ["--i" as string]: 1 }}>
            Your GitHub, <span className="text-gradient">as a report card</span>
          </h1>
          <p className="rise mt-5 max-w-xl text-lg text-zinc-600 dark:text-zinc-400" style={{ ["--i" as string]: 2 }}>
            DevPulse turns any GitHub username into a shareable snapshot of a developer: stats, languages, best work, recent activity
            and an overall score.
          </p>
          <div className="rise relative mt-10 w-full max-w-xl" style={{ ["--i" as string]: 3 }}>
            <div className="bg-brand absolute -inset-3 rounded-3xl opacity-25 blur-2xl dark:opacity-30" aria-hidden />
            <div className="relative">
              <SearchForm autoFocus />
            </div>
          </div>
          <div className="rise mt-6 flex flex-wrap items-center justify-center gap-2 text-sm" style={{ ["--i" as string]: 4 }}>
            <span className="text-zinc-500">Try:</span>
            {EXAMPLES.map((u) => (
              <Link
                key={u}
                href={`/u/${u}`}
                className="flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass)] py-0.5 pl-0.5 pr-3 text-zinc-700 backdrop-blur transition hover:-translate-y-0.5 hover:border-violet-400/60 hover:text-violet-600 dark:text-zinc-300 dark:hover:text-violet-300"
              >
                <img src={`https://github.com/${u}.png?size=48`} alt="" width={22} height={22} className="h-[22px] w-[22px] rounded-full" />
                {u}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sample card */}
      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
        <div className="card rise overflow-hidden !p-0" style={{ ["--i" as string]: 5 }}>
          <div className="flex flex-wrap items-center gap-4 p-5 sm:p-6">
            <div className="bg-brand grid h-14 w-14 place-items-center rounded-2xl text-xl font-bold text-white shadow-lg shadow-violet-500/30">87</div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-medium uppercase tracking-wider text-zinc-500">Sample report</div>
              <div className="font-semibold">Grade A+ · Rockstar</div>
            </div>
            <dl className="flex gap-6 text-sm">
              {[
                ["Stars", "12.4K"],
                ["Followers", "3.1K"],
                ["Active days", "24"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs text-zinc-500">{k}</dt>
                  <dd className="font-semibold tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="border-t border-[var(--glass-border)]">
            <PulseLine values={SAMPLE} height={70} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <div key={f.title} className="card card-glow rise" style={{ ["--i" as string]: i + 6 }}>
              <div className="bg-brand mb-3 grid h-9 w-9 place-items-center rounded-xl text-white shadow-md shadow-violet-500/20">{f.icon}</div>
              <h2 className="font-semibold">{f.title}</h2>
              <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">{f.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
