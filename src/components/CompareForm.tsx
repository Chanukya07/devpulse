"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { cleanUsername, USERNAME_RE } from "@/lib/format";

export function CompareForm({ a = "", b = "" }: { a?: string; b?: string }) {
  const router = useRouter();
  const [left, setLeft] = useState(a);
  const [right, setRight] = useState(b);
  const [error, setError] = useState<string | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const x = cleanUsername(left);
    const y = cleanUsername(right);
    if (!USERNAME_RE.test(x) || !USERNAME_RE.test(y)) {
      setError("Enter two valid GitHub usernames.");
      return;
    }
    setError(null);
    router.push(`/compare?a=${x}&b=${y}`);
  }

  const input =
    "w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/15 dark:border-zinc-800 dark:bg-zinc-900";
  return (
    <form onSubmit={submit} className="w-full">
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
        <input aria-label="First username" className={input} placeholder="first username" value={left} onChange={(e) => setLeft(e.target.value)} spellCheck={false} autoCapitalize="none" />
        <span className="text-center text-sm font-semibold text-zinc-400">VS</span>
        <input aria-label="Second username" className={input} placeholder="second username" value={right} onChange={(e) => setRight(e.target.value)} spellCheck={false} autoCapitalize="none" />
        <button className="rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-2.5 font-medium text-white shadow hover:opacity-90">
          Compare
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-rose-500">{error}</p>}
    </form>
  );
}
