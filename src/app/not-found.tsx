import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-3 text-zinc-600 dark:text-zinc-400">That page doesn&apos;t exist.</p>
      <Link href="/" className="mt-6 inline-block rounded-xl bg-indigo-500 px-4 py-2 font-medium text-white">
        Back home
      </Link>
    </div>
  );
}
