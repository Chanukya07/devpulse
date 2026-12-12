# DevPulse

**Turn any GitHub profile into a shareable developer report card.**

Live: https://devpulse-ivory-three.vercel.app

DevPulse takes a GitHub username and builds a one-page report: profile details, headline stats, a language breakdown, the most starred repositories, a daily activity chart for the last 30 days, repositories created per year, and an overall 0 to 100 developer score. Every report has its own URL and a generated social preview image, so it looks good when shared on LinkedIn or X. You can also compare two developers side by side.

## Features

- **Report pages** at `/u/<username>` with avatar, bio, location, company and links
- **DevPulse score** (0 to 100, graded D to S) built from six weighted signals:
  impact (stars, 30%), community (followers, 20%), recent activity (20%), portfolio size (15%), language versatility (10%) and tenure (5%)
- **Charts** drawn as lightweight server-rendered SVG: language donut, daily activity bars, activity by type, repositories per year
- **Compare** two developers at `/compare?a=<user>&b=<user>`
- **Dynamic Open Graph images** for every report (`/u/<username>/opengraph-image`)
- **JSON API** at `/api/report/<username>`
- **Dark mode** that follows the system setting, with a manual toggle
- **Caching**: each report is cached for about an hour with Next.js `"use cache"`, which keeps GitHub API usage low; rate-limit errors are not cached
- Responsive layout, loading skeletons and friendly error states for unknown users and rate limits

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, React Server Components, Cache Components, TypeScript)
- [Tailwind CSS 4](https://tailwindcss.com)
- [GitHub REST API](https://docs.github.com/en/rest) (no database)
- `next/og` for image generation
- Deployed on [Vercel](https://vercel.com)

## Getting started

```bash
git clone https://github.com/Chanukya07/devpulse.git
cd devpulse
npm install
npm run dev
```

Open http://localhost:3000.

### Environment variables

All optional. Copy `.env.example` to `.env.local` to set them.

| Variable | Purpose |
| --- | --- |
| `GITHUB_TOKEN` | A GitHub token with no scopes. Raises the API limit from 60 to 5,000 requests per hour and reads more activity history. |
| `NEXT_PUBLIC_SITE_URL` | Base URL used for share links and preview images. Vercel sets this automatically. |
| `GITHUB_API_URL` | Override the GitHub API base URL (useful for testing against a mock server). |

## Project structure

```
src/
  app/
    page.tsx                         Landing page with search
    u/[username]/page.tsx            Report page
    u/[username]/opengraph-image.tsx Social preview image
    compare/page.tsx                 Side-by-side comparison
    api/report/[username]/route.ts   JSON API
  components/                        Charts, report view, forms, theme toggle
  lib/
    github.ts                        GitHub API client, report builder, caching
    score.ts                         Score model
```

## How the score works

Each signal is scaled to 0 to 100. Stars, followers and repository count use a log scale, so the first hundred stars count for more than the next thousand. Activity counts distinct active days in the last 13 weeks of public events. The total is the weighted sum. It is a fun summary, not a measure of anyone's worth as an engineer.

## License

MIT
