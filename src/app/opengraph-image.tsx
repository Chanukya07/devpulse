import { ImageResponse } from "next/og";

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
          background: "linear-gradient(135deg, #0b0b12 0%, #1e1b4b 55%, #4c1d95 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 800 }}>DevPulse</div>
        <div style={{ fontSize: 40, color: "#c4b5fd", marginTop: 12 }}>Your GitHub, as a report card</div>
      </div>
    ),
    size,
  );
}
