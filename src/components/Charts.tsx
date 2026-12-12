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
  every = 1,
  label,
}: {
  data: { label: string; value: number }[];
  height?: number;
  every?: number;
  label: string;
}) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <figure aria-label={label} className="w-full">
      <div className="relative flex items-end gap-1.5 sm:gap-2" style={{ height }}>
        {[0.25, 0.5, 0.75, 1].map((t) => (
          <div
            key={t}
            aria-hidden
            className="pointer-events-none absolute inset-x-0 border-t border-dashed border-zinc-200 dark:border-zinc-800"
            style={{ bottom: `${t * 100}%` }}
          />
        ))}
        {data.map((d, i) => (
          <div key={d.label + i} className="group relative flex h-full flex-1 items-end" title={`${d.label}: ${d.value}`}>
            <div
              className={`w-full rounded-t-md transition-opacity group-hover:opacity-80 ${d.value === 0 ? "bg-zinc-200 dark:bg-zinc-800" : "bg-gradient-to-t from-cyan-400 via-violet-500 to-fuchsia-500"}`}
              style={{ height: d.value === 0 ? 2 : `${Math.max(3, (d.value / max) * 100)}%` }}
            />
            {d.value > 0 && (
              <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 rounded bg-zinc-900 px-1.5 py-0.5 text-[11px] text-white opacity-0 transition group-hover:opacity-100 dark:bg-zinc-100 dark:text-zinc-900">
                {d.value}
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-1.5 sm:gap-2">
        {data.map((d, i) => (
          <div key={d.label + i} className="flex min-w-0 flex-1 justify-center whitespace-nowrap text-[11px] text-zinc-500">
            {i % every === 0 ? d.label : ""}
          </div>
        ))}
      </div>
    </figure>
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
              className="h-full rounded-full bg-brand"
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
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="50%" stopColor="#8b5cf6" />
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
        strokeDasharray={c}
        strokeDashoffset={c * (1 - value / 100)}
        transform="rotate(-90 80 80)"
        className="ring-draw"
        style={{ ["--ring-len" as string]: c, filter: "drop-shadow(0 0 6px rgb(139 92 246 / 0.45))" }}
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
