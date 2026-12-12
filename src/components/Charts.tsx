import type { Language } from "@/lib/types";

export function Donut({ data, size = 180 }: { data: Language[]; size?: number }) {
  const r = 70;
  const c = 2 * Math.PI * r;
  const total = data.reduce((s, d) => s + d.count, 0);
  const offsets = data.map((_, i) => data.slice(0, i).reduce((s, d) => s + (d.percent / 100) * c, 0));
  return (
    <svg viewBox="0 0 180 180" width={size} height={size} role="img" aria-label="Top languages chart">
      <circle cx="90" cy="90" r={r} fill="none" strokeWidth="22" className="stroke-zinc-100 dark:stroke-zinc-800" />
      {data.map((d, i) => {
        const len = (d.percent / 100) * c;
        return (
          <circle
            key={d.name}
            cx="90"
            cy="90"
            r={r}
            fill="none"
            stroke={d.color}
            strokeWidth="22"
            strokeDasharray={`${Math.max(len - 1.5, 0.5)} ${c}`}
            strokeDashoffset={-offsets[i]}
            transform="rotate(-90 90 90)"
          >
            <title>{`${d.name}: ${d.count} repos (${d.percent.toFixed(1)}%)`}</title>
          </circle>
        );
      })}
      <text x="90" y="86" textAnchor="middle" className="fill-zinc-900 text-[26px] font-semibold dark:fill-zinc-100">
        {data.length ? total : 0}
      </text>
      <text x="90" y="108" textAnchor="middle" className="fill-zinc-500 text-[11px]">
        repos
      </text>
    </svg>
  );
}

export function Bars({
  data,
  height = 160,
  color = "url(#barGradient)",
  every = 1,
  label,
}: {
  data: { label: string; value: number }[];
  height?: number;
  color?: string;
  every?: number;
  label: string;
}) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const w = 600;
  const chartH = height - 24;
  const gap = 6;
  const bw = (w - gap * (data.length - 1)) / Math.max(1, data.length);
  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="h-auto w-full" role="img" aria-label={label} preserveAspectRatio="none">
      <defs>
        <linearGradient id="barGradient" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75, 1].map((t) => (
        <line
          key={t}
          x1="0"
          x2={w}
          y1={chartH - chartH * t}
          y2={chartH - chartH * t}
          className="stroke-zinc-200 dark:stroke-zinc-800"
          strokeDasharray="3 4"
        />
      ))}
      {data.map((d, i) => {
        const h = d.value === 0 ? 2 : Math.max(4, (d.value / max) * (chartH - 8));
        const x = i * (bw + gap);
        return (
          <g key={d.label + i}>
            <rect
              x={x}
              y={chartH - h}
              width={bw}
              height={h}
              rx={Math.min(6, bw / 3)}
              fill={d.value === 0 ? undefined : color}
              className={d.value === 0 ? "fill-zinc-200 dark:fill-zinc-800" : undefined}
            >
              <title>{`${d.label}: ${d.value}`}</title>
            </rect>
            {i % every === 0 && (
              <text x={x + bw / 2} y={height - 6} textAnchor="middle" className="fill-zinc-500 text-[11px]">
                {d.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function HBars({ data, total }: { data: { label: string; value: number }[]; total?: number }) {
  const max = total ?? Math.max(1, ...data.map((d) => d.value));
  return (
    <ul className="space-y-2.5">
      {data.map((d) => (
        <li key={d.label}>
          <div className="mb-1 flex justify-between text-sm">
            <span className="text-zinc-600 dark:text-zinc-400">{d.label}</span>
            <span className="font-medium tabular-nums">{d.value}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
              style={{ width: `${Math.max(2, (d.value / max) * 100)}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ScoreRing({ value, grade, size = 168 }: { value: number; grade: string; size?: number }) {
  const r = 64;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 160 160" width={size} height={size} role="img" aria-label={`Score ${value} out of 100`}>
      <defs>
        <linearGradient id="scoreGradient" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="50%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      <circle cx="80" cy="80" r={r} fill="none" strokeWidth="12" className="stroke-zinc-100 dark:stroke-zinc-800" />
      <circle
        cx="80"
        cy="80"
        r={r}
        fill="none"
        stroke="url(#scoreGradient)"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray={`${(value / 100) * c} ${c}`}
        transform="rotate(-90 80 80)"
      />
      <text x="80" y="82" textAnchor="middle" className="fill-zinc-900 text-[40px] font-bold dark:fill-zinc-50">
        {value}
      </text>
      <text x="80" y="106" textAnchor="middle" className="fill-zinc-500 text-[12px] font-medium">
        Grade {grade}
      </text>
    </svg>
  );
}
