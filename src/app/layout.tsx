import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { ThemeToggle, themeScript } from "@/components/ThemeToggle";
import { Logo } from "@/components/Logo";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "DevPulse · GitHub developer report cards", template: "%s · DevPulse" },
  description:
    "Turn any GitHub profile into a shareable developer report card with stats, top languages, best repos, recent activity and an overall score.",
  openGraph: { siteName: "DevPulse", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="relative flex min-h-full flex-col font-sans">
        <div className="aurora" aria-hidden />
        <header className="sticky top-0 z-20 border-b border-[var(--glass-border)] bg-zinc-50/70 backdrop-blur-xl dark:bg-[#07070b]/70">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
            <Link href="/" aria-label="DevPulse home">
              <Logo />
            </Link>
            <nav className="flex items-center gap-1 text-sm sm:gap-2">
              <Link href="/compare" className="rounded-lg px-3 py-2 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800">
                Compare
              </Link>
              <a
                href="https://github.com/Chanukya07/devpulse"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg px-3 py-2 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                Source
              </a>
              <ThemeToggle />
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-[var(--glass-border)] py-8 text-center text-sm text-zinc-500">
          Built with Next.js and the GitHub REST API. Data is public and cached for about an hour.
        </footer>
      </body>
    </html>
  );
}

