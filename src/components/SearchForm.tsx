"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { cleanUsername, USERNAME_RE } from "@/lib/format";

export function SearchForm({ size = "lg", autoFocus = false }: { size?: "lg" | "sm"; autoFocus?: boolean }) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const name = cleanUsername(value);
    if (!USERNAME_RE.test(name)) {
      setError("Enter a valid GitHub username, like torvalds.");
      return;
    }
    setError(null);
    startTransition(() => router.push(`/u/${name}`));
  }

  const big = size === "lg";
  return (
    <form onSubmit={submit} className="w-full" role="search">
      <div
        className={`flex items-center gap-2 rounded-2xl border border-[var(--glass-border)] bg-white/85 shadow-lg shadow-violet-500/5 backdrop-blur-xl transition focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-500/15 dark:bg-zinc-900/80 ${big ? "p-2" : "p-1"}`}
      >
        <span className={`pl-3 text-zinc-400 ${big ? "text-lg" : "text-sm"}`}>github.com/</span>
        <input
          aria-label="GitHub username"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="username"
          autoFocus={autoFocus}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          className={`min-w-0 flex-1 bg-transparent outline-none placeholder:text-zinc-400 ${big ? "py-2 text-lg" : "py-1 text-sm"}`}
        />
        <button
          type="submit"
          disabled={pending}
          className={`rounded-xl bg-brand font-medium text-white shadow transition hover:opacity-90 disabled:opacity-60 ${big ? "px-5 py-2.5" : "px-3 py-1.5 text-sm"}`}
        >
          {pending ? "Loading…" : big ? "Generate report" : "Go"}
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-rose-500">{error}</p>}
    </form>
  );
}
