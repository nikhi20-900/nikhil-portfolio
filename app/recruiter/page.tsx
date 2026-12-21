import Link from "next/link";
import { currentRole, profile } from "@/lib/site";
import { featuredProjects, projectPath } from "@/lib/projects";
export const metadata = {
  title: "Nikhil Chhetri | Recruiter overview",
  description:
    "AI engineering internship, selected projects, education and résumé for Nikhil Chhetri in Bangalore.",
  alternates: { canonical: "/recruiter" },
};
export default function Recruiter() {
  return (
    <main className="brief mx-auto max-w-4xl px-5 py-9 sm:px-10">
      <nav className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <Link href="/">← Full portfolio</Link>
        <a href="/Nikhil-Chhetri-Resume.pdf" download>
          Download résumé PDF ↓
        </a>
      </nav>
      <p className="demo-kicker mt-12">Recruiter view · {profile.location}</p>
      <h1 className="text-4xl font-bold tracking-tight my-3 sm:text-6xl">
        {profile.name}
      </h1>
      <p className="text-lg">
        AI Engineer intern at Imaginext Innovations. I build full-stack tools
        for fraud investigations, decision tracking and autonomous navigation.
      </p>
      <div className="flex flex-wrap gap-4 my-5 text-sm">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={profile.linkedin}>LinkedIn ↗</a>
        <a href={profile.github}>GitHub ↗</a>
      </div>
      <div className="choices mb-6"><Link href="/studio">Match a job description ↗</Link><Link href="/studio#brief">Interview brief ↗</Link><Link href="/studio#schedule">Propose an interview ↗</Link></div><div className="grid gap-6 sm:grid-cols-2">
        <section>
          <h2>Experience</h2>
          <strong>
            {currentRole.title} · {currentRole.category}
          </strong>
          <p>{currentRole.organization}</p>
          <p>
            {currentRole.year} · {currentRole.location}
          </p>
        </section>
        <section>
          <h2>Education</h2>
          <strong>Bachelor of Computer Applications</strong>
          <p>Dayananda Sagar University</p>
          <p>2023–2026 · Bangalore</p>
        </section>
      </div>
      <section>
        <h2>Technical skills</h2>
        <p>
          Python, FastAPI, LangGraph, scikit-learn, TypeScript, React, Next.js,
          PostgreSQL, ROS 2, OpenCV, Docker and Kubernetes
        </p>
      </section>
      <section>
        <h2>Selected projects</h2>
        {featuredProjects.slice(0, 3).map((p) => (
          <article key={p.slug} className="mb-6">
            <div className="flex justify-between flex-wrap gap-2">
              <h3 className="font-bold">
                <Link href={projectPath(p.slug)}>{p.title}</Link>
              </h3>
              <Link href={`/lab?project=${p.slug}`} className="text-sm">
                Try demo ↗
              </Link>
            </div>
            <p>
              {p.summary} {p.evidence}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
