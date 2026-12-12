const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset=".5" stop-color="#8b5cf6"/><stop offset="1" stop-color="#ec4899"/></linearGradient></defs><rect width="40" height="40" rx="11" fill="url(#b)"/><path d="M6 20h5.5l3-6.5 4.5 13 4.5-17 3.2 10.5H31" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="33.5" cy="20" r="2.8" fill="#fff"/></svg>`;

/** Logo as a data URI, for social images. */
export const LOGO_DATA_URI = `data:image/svg+xml;base64,${Buffer.from(LOGO_SVG).toString("base64")}`;

export const OG_BG =
  "radial-gradient(circle at 15% 20%, rgba(34,211,238,0.35), transparent 45%), radial-gradient(circle at 85% 30%, rgba(236,72,153,0.35), transparent 45%), linear-gradient(135deg, #07070b 0%, #1e1b4b 60%, #3b0764 100%)";
