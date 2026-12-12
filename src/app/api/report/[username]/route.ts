import { getReport } from "@/lib/github";

const STATUS = { NOT_FOUND: 404, INVALID: 400, RATE_LIMITED: 429, ERROR: 502 } as const;

export async function GET(_request: Request, ctx: RouteContext<"/api/report/[username]">) {
  const { username } = await ctx.params;
  const result = await getReport(username);
  if (!result.ok) {
    return Response.json({ error: result.code, message: result.message }, { status: STATUS[result.code] });
  }
  return Response.json(result.report, {
    headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
  });
}
