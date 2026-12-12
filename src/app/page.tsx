import Link from "next/link";
import { SearchForm } from "@/components/SearchForm";

const EXAMPLES = ["torvalds", "gaearon", "sindresorhus", "yyx990803", "tj"];

const FEATURES = [
  { title: "Developer score", body: "A 0 to 100 score built from impact, community, activity, portfolio, versatility and tenure." },
  { title: "Language mix", body: "See which languages power a developer's original work, at a glance." },
  { title: "Best repositories", body: "The most starred projects, with stars, forks and topics." },
  { title: "Recent activity", body: "Daily public activity for the last month, broken down by pushes, PRs, reviews and more." },
  { title: "Head to head", body: "Compare two developers side by side and see who leads in each area." },
  { title: "Made to share", body: "Every report has its own link and a social preview image for LinkedIn and X." },
];

export default function Home() {
  return (
    <div className="bg-grid">
      <section className="mx-auto flex max-w-3xl flex-col items-center px-4 pb-16 pt-20 text-center sm:pt-28">
        <span className="mb-6 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300">
          Free · No sign-in · Works for any public profile
        </span>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Your GitHub,{" "}
          <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-pink-500 bg-clip-text text-transparent">as a report card</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
          DevPulse turns any GitHub username into a shareable snapshot of a developer: stats, languages, best work, recent activity and an
          overall score.
        </p>
        <div className="mt-10 w-full max-w-xl">
          <SearchForm autoFocus />
        </div>
        <div className="mt-5 flex flex-wrap justify-center gap-2 text-sm">
          <span className="text-zinc-500">Try:</span>
          {EXAMPLES.map((u) => (
            <Link
              key={u}
              href={`/u/${u}`}
              className="rounded-full border border-zinc-200 bg-white px-3 py-0.5 text-zinc-700 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              {u}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="card">
              <h2 className="font-semibold">{f.title}</h2>
              <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">{f.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
