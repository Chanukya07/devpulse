import { useId } from "react";

/** DevPulse mark: a heartbeat line over a gradient tile, with a live "ping" dot. */
export function LogoMark({ size = 32, animated = false }: { size?: number; animated?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden className="shrink-0">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="50%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
        <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="60%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill={`url(#${id}-bg)`} />
      <rect width="40" height="40" rx="11" fill={`url(#${id}-shine)`} />
      <g fill="#fff" opacity="0.22">
        <rect x="6" y="29" width="4" height="4" rx="1" />
        <rect x="12" y="29" width="4" height="4" rx="1" />
        <rect x="18" y="29" width="4" height="4" rx="1" opacity="0.5" />
        <rect x="24" y="29" width="4" height="4" rx="1" />
        <rect x="30" y="29" width="4" height="4" rx="1" opacity="0.5" />
      </g>
      <path
        d="M6 20h5.5l3-6.5 4.5 13 4.5-17 3.2 10.5H31"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? "logo-trace" : undefined}
      />
      <circle cx="33.5" cy="20" r="2.6" fill="#fff" className={animated ? "logo-ping" : undefined} />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={30} animated />
      <span className="text-[17px] font-semibold tracking-tight">
        Dev<span className="text-gradient">Pulse</span>
      </span>
    </span>
  );
}
