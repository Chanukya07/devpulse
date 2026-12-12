import type { Metadata } from "next";
import { Suspense } from "react";
import { ReportError, ReportSkeleton, ReportView } from "@/components/ReportView";
import { getReport } from "@/lib/github";

export async function generateMetadata({ params }: PageProps<"/u/[username]">): Promise<Metadata> {
  const { username } = await params;
  const result = await getReport(username);
  if (!result.ok) return { title: username, robots: { index: false } };
  const { user, score, stats } = result.report;
  const name = user.name ?? user.login;
  const description = `${name} scores ${score.total}/100 on DevPulse (${score.title}). ${stats.totalStars.toLocaleString("en")} stars, ${user.followers.toLocaleString("en")} followers, ${stats.originalRepos} original repos.`;
  return {
    title: `${name} (@${user.login})`,
    description,
    alternates: { canonical: `/u/${user.login}` },
    openGraph: { title: `${name} · DevPulse report`, description, url: `/u/${user.login}` },
    twitter: { title: `${name} · DevPulse report`, description },
  };
}

async function Report({ params }: { params: PageProps<"/u/[username]">["params"] }) {
  const { username } = await params;
  const result = await getReport(username);
  if (!result.ok) return <ReportError code={result.code} message={result.message} />;
  return <ReportView report={result.report} />;
}

export default function Page({ params }: PageProps<"/u/[username]">) {
  return (
    <Suspense fallback={<ReportSkeleton />}>
      <Report params={params} />
    </Suspense>
  );
}
