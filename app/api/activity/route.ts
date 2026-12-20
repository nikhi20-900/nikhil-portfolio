// Only publicly displayed contribution counts are read. Keep the last dated
// snapshot on the page if GitHub changes its markup or is unavailable.
export async function GET() {
  try {
    const res = await fetch(
      "https://github.com/users/nikhi20-900/contributions",
      { next: { revalidate: 86400 }, signal: AbortSignal.timeout(5000) },
    );
    if (!res.ok) throw Error();
    const html = await res.text();
    const counts = new Map(
      Array.from(
        html.matchAll(
          /for="(contribution-day-component-[\d-]+)"[^>]*>(No|[\d,]+) contributions? on /g,
        ),
        (m) => [m[1], m[2] === "No" ? 0 : Number(m[2].replaceAll(",", ""))],
      ),
    );
    const days = Array.from(
      html.matchAll(
        /data-date="(\d{4}-\d{2}-\d{2})" id="(contribution-day-component-[\d-]+)" data-level="([0-4])"/g,
      ),
      (m) => ({ date: m[1], level: Number(m[3]), count: counts.get(m[2]) }),
    ).sort((a, b) => a.date.localeCompare(b.date));
    const end = days.findLastIndex((d) => new Date(d.date).getUTCDay() === 6);
    const period = days.slice(end - 181, end + 1);
    if (period.length !== 182 || period.some((d) => d.count === undefined))
      throw Error();
    return Response.json(
      {
        start: period[0].date,
        end: period[181].date,
        total: period.reduce((n, d) => n + d.count!, 0),
        levels: period.map((d) => d.level),
      },
      {
        headers: {
          "Cache-Control":
            "public, s-maxage=86400, stale-while-revalidate=604800",
        },
      },
    );
  } catch {
    return Response.json(null, { status: 503 });
  }
}
