import {Architecture} from "@/components/architecture";
import {Journey} from "@/components/journey";
import {Evidence} from "@/components/evidence";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ProjectDetails, ProjectScreenshot } from "@/components/project-details";
import { findProject, projects, projectPath } from "@/lib/projects";
import { profile, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) notFound();
  const title = `${project.title} | ${profile.name}`;
  const canonical = projectPath(project.slug);
  const image = `/share/${project.slug}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical },
    openGraph: {
      title,
      description: project.summary,
      url: canonical,
      type: "article",
      siteName: `${profile.name} Portfolio`,
      images: [{ url: image, width: 1200, height: 630, alt: project.title }],
    },
    twitter: { card: "summary_large_image", title, description: project.summary, images: [image] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = findProject((await params).slug);
  if (!project) notFound();

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-5 py-10 sm:px-8 sm:py-16">
      <nav aria-label="Case study navigation">
        <Link href="/#selected-work" className="inline-flex items-center gap-2 text-sm font-semibold text-[#f97316] hover:underline">
          <ArrowLeft className="size-4" aria-hidden="true" /> Selected work
        </Link>
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"CreativeWork",name:project.title,url:siteUrl+projectPath(project.slug),description:project.summary,keywords:project.stack,author:{"@type":"Person","@id":siteUrl+"/#nikhil",name:profile.name},image:siteUrl+"/share/"+project.slug})}}/>
      <article className="case9">
        <header className="mb-10 mt-10">
          <p className="text-sm font-semibold text-[#f97316]">{project.category} · {project.status}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-tight sm:text-6xl">{project.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#a6a69f]">{project.summary}</p>
          <ul aria-label="Technology stack" className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li key={item} className="rounded-md border border-white/15 px-3 py-1 text-xs">{item}</li>
            ))}
          </ul>
          {(project.source || project.verification) && (
            <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
              {project.source && (
                <a href={project.source} className="inline-flex items-center gap-1.5 text-[#f97316] hover:underline">
                  View source <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
              {project.verification && (
                <a href={project.verification.href} className="inline-flex items-center gap-1.5 hover:underline">
                  {project.verification.label} <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </header>
        {project.featured && <Link href={`/lab?project=${project.slug}`} className="mb-6 inline-flex rounded-full bg-orange-300 px-5 py-3 font-bold text-black">Try interactive demo →</Link>}
        <div className="grid gap-8">
          <Architecture slug={project.slug}/>
          <ProjectScreenshot project={project} sizes="(min-width: 1024px) 960px, 90vw" />
          <ProjectDetails project={project} /><Evidence project={project}/><Journey p={project}/>
        </div>
      </article>
    </main>
  );
}
