import { ImageResponse } from "next/og";
import { LOGO_DATA_URI, OG_BG } from "@/lib/brand";
import { getReport } from "@/lib/github";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "DevPulse developer report card";

const fmt = (n: number) => new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);

export default async function Image({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const result = await getReport(username);
  const bg = OG_BG;

  if (!result.ok) {
    return new ImageResponse(
      (
        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: bg, color: "white", fontSize: 64, fontWeight: 700 }}>
          {`DevPulse · @${username}`}
        </div>
      ),
      size,
    );
  }

  const { user, score, stats, languages } = result.report;
  const stat = (label: string, value: string) => (
    <div style={{ display: "flex", flexDirection: "column", padding: "18px 26px", borderRadius: 20, background: "rgba(255,255,255,0.08)", minWidth: 200 }}>
      <div style={{ display: "flex", fontSize: 22, color: "#a5b4fc" }}>{label}</div>
      <div style={{ display: "flex", fontSize: 46, fontWeight: 700 }}>{value}</div>
    </div>
  );

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: 64, background: bg, color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
          <img src={user.avatarUrl} width={150} height={150} style={{ borderRadius: 32, border: "4px solid rgba(255,255,255,0.2)" }} alt="" />
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ display: "flex", fontSize: 60, fontWeight: 800, lineHeight: 1.1 }}>{(user.name ?? user.login).slice(0, 28)}</div>
            <div style={{ display: "flex", fontSize: 30, color: "#c4b5fd" }}>{`@${user.login}`}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", width: 190, height: 190, borderRadius: 100, border: "12px solid #a855f7", boxShadow: "0 0 40px rgba(168,85,247,0.6)" }}>
            <div style={{ display: "flex", fontSize: 72, fontWeight: 800, lineHeight: 1 }}>{score.total}</div>
            <div style={{ display: "flex", fontSize: 24, color: "#e9d5ff" }}>{`Grade ${score.grade}`}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 20, marginTop: 52 }}>
          {stat("Stars", fmt(stats.totalStars))}
          {stat("Followers", fmt(user.followers))}
          {stat("Repos", fmt(user.publicRepos))}
          {stat("Forks", fmt(stats.totalForks))}
        </div>
        <div style={{ display: "flex", alignItems: "center", marginTop: "auto", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 14 }}>
            {languages.slice(0, 3).map((l) => (
              <div key={l.name} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, padding: "8px 18px", borderRadius: 999, background: "rgba(255,255,255,0.08)" }}>
                <div style={{ display: "flex", width: 16, height: 16, borderRadius: 8, background: l.color }} />
                {l.name}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 700, color: "#e9d5ff" }}>
            <img src={LOGO_DATA_URI} width={44} height={44} alt="" />
            {`DevPulse · ${score.title}`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
