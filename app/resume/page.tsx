import type { Metadata } from "next";
import Link from "next/link";
import { featuredProjects, projectPath } from "@/lib/projects";
import { currentRole, profile } from "@/lib/site";
import { PrintButton } from "./print-button";

export const metadata: Metadata = {
  title: `Résumé | ${profile.name}`,
  description: "Selected engineering projects, skills, education, and contact information for Nikhil Chhetri.",
  alternates: { canonical: "/resume" },
  openGraph: {
    title: `Résumé | ${profile.name}`,
    description: "Selected engineering projects, skills, and education.",
    url: "/resume",
    images: [{ url: "/share/portfolio", width: 1200, height: 630, alt: profile.name }],
  },
};

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[#0d0f14] px-5 py-10 text-[#f5f4ef] print:min-h-0 print:bg-white print:p-0 print:text-black">
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Résumé actions" className="mb-8 flex flex-wrap items-center justify-between gap-4 text-sm print:hidden">
          <Link href="/" className="font-semibold text-[#f97316] hover:underline">Back to portfolio</Link>
          <a href="/Nikhil-Chhetri-Resume.pdf" download className="rounded-full bg-[#f5f4ef] px-4 py-2 font-semibold text-black hover:bg-white">Download résumé PDF</a>
          <PrintButton />
        </nav>
        <div className="rounded-2xl bg-[#f5f4ef] p-6 text-[#17191e] sm:p-10 print:rounded-none print:bg-white print:p-0 print:text-black">
          <h1 className="text-4xl font-black tracking-tight">{profile.name}</h1>
          <p className="mt-2 text-lg font-semibold">Full-stack engineering · Applied AI · Robotics</p>
          <address className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm not-italic">
            <span>{profile.location}</span>
            <a href={`mailto:${profile.email}`} className="underline">{profile.email}</a>
            <a href={profile.github} className="underline">GitHub</a>
            <a href={profile.linkedin} className="underline">LinkedIn</a>
          </address>
          <section className="mt-6 break-inside-avoid border-t border-black/20 pt-4">
            <h2 className="text-lg font-bold">Experience</h2>
            <h3 className="mt-2 font-bold">{currentRole.title}</h3>
            <p className="text-sm">{currentRole.organization}</p>
            <p className="text-sm">{currentRole.category} · {currentRole.location} · {currentRole.year}</p>
          </section>
          <section className="mt-7 border-t border-black/20 pt-4">
            <h2 className="text-lg font-bold">Selected projects</h2>
            <ul className="mt-3 space-y-4 print:space-y-2">
              {featuredProjects.map((project) => (
                <li key={project.slug} className="break-inside-avoid">
                  <h3 className="font-bold"><Link href={projectPath(project.slug)} className="underline">{project.title}</Link></h3>
                  <p className="text-sm leading-relaxed print:leading-snug">{project.summary}</p>
                  <p className="text-sm leading-relaxed print:leading-snug">{project.evidence}</p>
                </li>
              ))}
            </ul>
          </section>
          <section className="mt-6 break-inside-avoid border-t border-black/20 pt-4">
            <h2 className="text-lg font-bold">Technical skills</h2>
            <p className="mt-2 text-sm leading-relaxed print:leading-snug">Python, TypeScript, React, Next.js, FastAPI, Node.js, PostgreSQL, scikit-learn, Kubernetes, Docker, Prometheus, ROS 2, OpenCV</p>
          </section>
          <section className="mt-6 break-inside-avoid border-t border-black/20 pt-4">
            <h2 className="text-lg font-bold">Education</h2>
            <p className="mt-2 text-sm font-semibold">Bachelor of Computer Applications · Dayananda Sagar University</p>
            <p className="text-sm">Bangalore · 2023–2026</p>
          </section>
        </div>
      </div>
    </main>
  );
}
