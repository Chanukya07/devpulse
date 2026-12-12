"use client";

import { useState } from "react";

export function ShareButtons({ login, score }: { login: string; score: number }) {
  const [copied, setCopied] = useState(false);

  function url() {
    return `${window.location.origin}/u/${login}`;
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(url());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }
  function open(target: "x" | "linkedin") {
    const text = `My DevPulse developer score is ${score}/100. See the full report:`;
    const href =
      target === "x"
        ? `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url())}`
        : `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url())}`;
    window.open(href, "_blank", "noopener,noreferrer");
  }

  const btn =
    "rounded-lg border border-zinc-200 px-3 py-1.5 text-sm font-medium transition hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800";
  return (
    <div className="flex flex-wrap gap-2">
      <button onClick={copy} className={btn}>
        {copied ? "Link copied ✓" : "Copy link"}
      </button>
      <button onClick={() => open("x")} className={btn}>
        Share on X
      </button>
      <button onClick={() => open("linkedin")} className={btn}>
        Share on LinkedIn
      </button>
    </div>
  );
}
