import {milestones} from "@/lib/milestones";
import {projects} from "@/lib/projects";
import Link from "next/link";
import { Activity } from "@/components/activity";
import { profile } from "@/lib/site";
export const metadata = {
  title: "Public engineering activity | Nikhil Chhetri",
};
export const revalidate = 3600;
type Repo = {
  name: string;
  html_url: string;
  language: string | null;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
};
type Release = {
  name: string;
  tag_name: string;
  html_url: string;
  published_at: string;
};
type Commit = {
  sha: string;
  html_url: string;
  commit: { message: string; author: { date: string } };
};
async function github<T>(path: string): Promise<T[]> {
  try {
    const r = await fetch("https://api.github.com/" + path, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (r.ok) return await r.json();
  } catch {}
  return [];
}
export default async function ActivityPage() {
  const all = (
    await github<Repo>(
      "users/nikhi20-900/repos?type=owner&sort=pushed&per_page=100",
    )
  ).filter((r) => !r.fork && !r.archived);
  const repos = all.slice(0, 5);
  const counts = new Map<string, number>();
  for (const r of all)
    if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
  const [commits, releases] = await Promise.all([
    github<Commit>("repos/nikhi20-900/nikhil-portfolio/commits?per_page=4"),
    Promise.all(
      repos.map((r) =>
        github<Release>("repos/nikhi20-900/" + r.name + "/releases?per_page=1"),
      ),
    ),
  ]);
  const latest = releases
    .flat()
    .sort((a, b) => b.published_at.localeCompare(a.published_at))[0];
  return (
    <main className="guide-page">
      <Link href="/explore">← Explore</Link>
      <h1>Currently building</h1>
      <p>
        Public GitHub activity · Repository data refreshes hourly. The calendar
        covers 26 complete weeks.
      </p>
      <section className="blueprint my-5">
        <h2>Contributions</h2>
        <Activity />
      </section>
      <div className="grid gap-4 sm:grid-cols-2">
        <section className="blueprint">
          <h2>Recently updated</h2>
          {repos.map((r) => (
            <p key={r.name}>
              <a href={r.html_url}>{r.name} ↗</a>
              <br />
              {r.pushed_at.slice(0, 10)} · {r.language ?? "Mixed"}
            </p>
          ))}
          {!repos.length && (
            <a href={profile.github}>View repositories on GitHub ↗</a>
          )}
        </section>
        <section className="blueprint">
          <h2>Primary languages</h2>
          <p>By repository, excluding forks and archives</p>
          {[...counts]
            .sort((a, b) => b[1] - a[1])
            .map(([name, n]) => (
              <div key={name} className="my-3">
                {name} · {n}
                <div
                  className="mt-1 h-1.5 rounded bg-orange-400"
                  style={{ width: (n / all.length) * 100 + "%" }}
                />
              </div>
            ))}
          {!counts.size && <p>Language totals are temporarily unavailable.</p>}
        </section>
      </div>
      <section className="blueprint my-5">
        <h2>Portfolio commits</h2>
        {commits.map((c) => (
          <p key={c.sha}>
            <a href={c.html_url}>{c.commit.message.split("\n")[0]} ↗</a> ·{" "}
            {c.commit.author.date.slice(0, 10)}
          </p>
        ))}
        {!commits.length && (
          <a href={profile.github + "/nikhil-portfolio/commits/main"}>
            See commit history ↗
          </a>
        )}
        <h2>Latest release among recent projects</h2>
        {latest ? (
          <a href={latest.html_url}>
            {latest.name || latest.tag_name} ·{" "}
            {latest.published_at.slice(0, 10)}
          </a>
        ) : (
          <p>No published release returned for these repositories.</p>
        )}
      </section>
      <section className="blueprint">
        <h2>Topics in focus</h2>
        <Link href="/writing">
          Model evaluation, graph reasoning and rover control ↗
        </Link>
        <p>
          Portfolio build ·{" "}
          {process.env.VERCEL_ENV === "production"
            ? "Production"
            : process.env.VERCEL_ENV === "preview"
              ? "Preview"
              : "Local"}{" "}
          {process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7)}
        </p>
      </section>
    <section className="blueprint my-6"><h2>Selected contributions</h2>{projects.filter(p=>milestones[p.slug]).map(p=>{const [date,title,url]=milestones[p.slug].events[0];return <p key={p.slug}><small>{date} · {p.title}</small><br/><a href={url}>{title} ↗</a></p>})}</section></main>
  );
}
