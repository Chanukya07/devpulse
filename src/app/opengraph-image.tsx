import { ImageResponse } from "next/og";
import { LOGO_DATA_URI, OG_BG } from "@/lib/brand";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "DevPulse: your GitHub as a report card";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: OG_BG,
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <img src={LOGO_DATA_URI} width={120} height={120} alt="" />
          <div style={{ display: "flex", fontSize: 104, fontWeight: 800 }}>
            <span>Dev</span>
            <span style={{ backgroundImage: "linear-gradient(90deg, #22d3ee, #a78bfa, #f472b6)", backgroundClip: "text", color: "transparent" }}>Pulse</span>
          </div>
        </div>
        <div style={{ fontSize: 40, color: "#c4b5fd", marginTop: 20, display: "flex" }}>Your GitHub, as a report card</div>
      </div>
    ),
    size,
  );
}
