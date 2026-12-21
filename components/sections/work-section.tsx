"use client";

import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ProjectScreenshot } from "@/components/project-details";
import { GithubIcon } from "@/components/ui/icons";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { featuredProjects, projects, projectPath, type Project } from "@/lib/projects";

const actionClass = "inline-flex items-center gap-1.5 rounded-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f97316]";

export function WorkSection() {
  const [focus,focusOn]=useState("All");
  const priority:Record<string,string[]>={"AI Engineering":["fraud-investigation-agent","phishing-url-detection","meeting-mind"],Robotics:["navigen"],"Full Stack":["meeting-mind","fraud-investigation-agent","scaling-lunch-rush"]};
  const order=priority[focus]||[];
  const rank=(p:Project)=>order.includes(p.slug)?order.indexOf(p.slug):10;
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstCloseRef = useRef<HTMLButtonElement>(null);
  const lastCloseRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (activeProject && dialog && !dialog.open) dialog.showModal();
  }, [activeProject]);

  function keepDossierFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;

    const first = firstCloseRef.current;
    const last = lastCloseRef.current;
    if (event.shiftKey && event.target === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && event.target === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  function restoreDossierFocus() {
    setActiveProject(null);
    triggerRef.current?.focus({ preventScroll: true });
  }

  return (
    <section id="selected-work" className="relative z-10 scroll-mt-16 border-t divider-subtle px-5 py-24 sm:px-8 sm:py-32 md:px-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 border-b divider-subtle pb-6">
          <h2 className="text-3xl font-black tracking-tight sm:text-5xl md:text-6xl">Selected work</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#bdbdb7] sm:text-base">
            Case studies in applied AI, robotics, full-stack development, and cloud infrastructure.
          </p>
          <Link href="/lab" className="mt-4 inline-flex items-center gap-2 font-mono text-sm text-orange-300 hover:underline">Open engineering playground <ArrowUpRight size={16}/></Link>
          <Link href="/compare" className="ml-4 text-sm underline">Compare projects</Link>
        <div className="choices mt-5" aria-label="Prioritize work by role">{["All",...Object.keys(priority)].map(role=><button key={role} aria-pressed={role===focus} onClick={()=>focusOn(role)}>{role}</button>)}</div>
          <p className="text-sm" aria-live="polite">{focus==="All"?"Showing all featured projects":focus+" projects first"} · <Link href="/studio" className="underline">Match a job description ↗</Link></p></header>

        <div className="grid gap-5 md:grid-cols-2">
          {[...featuredProjects].sort((a,b)=>rank(a)-rank(b)).map((project, index) => (
            <SpotlightCard
              key={project.slug}
              maxTilt={1.2}
              className={index === 0 ? "p-6 sm:p-8 md:col-span-full" : "p-6 sm:p-8"}
            >
              <article id={project.slug} className="scroll-mt-24">
                <div className={index === 0 ? "grid items-center gap-6 md:grid-cols-2" : "flex flex-col-reverse gap-6"}>
                  <div>
                    <p className="text-xs font-semibold text-[#f97316]">{project.category}</p>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                      <Link href={projectPath(project.slug)} className="rounded-sm hover:underline">
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#f5f4ef]/90">{project.summary}</p>
                    <p className="mt-4 border-l-2 border-[#84a98c] pl-3 text-sm leading-relaxed text-[#bdbdb7]">
                      {project.evidence}
                    </p>
                    <p className="mt-4 text-xs leading-relaxed text-[#bdbdb7]">{project.stack.join(" · ")}</p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
                      <Link href={projectPath(project.slug)} className={actionClass + " text-[#f97316]"} aria-label={`Read case study for ${project.title}`}>
                        Case study <ArrowUpRight className="size-4" aria-hidden="true" />
                      </Link>
                      <Link className={actionClass} aria-label={`Try demo for ${project.title}`} href={`/lab?project=${project.slug}`}>Try demo ↗</Link>
                      {project.source && (
                        <a href={project.source} className={actionClass} aria-label={`View source for ${project.title} on GitHub`}>
                          <GithubIcon className="size-4" aria-hidden="true" /> Source
                        </a>
                      )}
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        aria-label={`Open quick view for ${project.title}`}
                        className={actionClass + " cursor-pointer text-[#bdbdb7]"}
                        onClick={(event) => {
                          triggerRef.current = event.currentTarget;
                          setActiveProject(project);
                        }}
                      >
                        Quick view
                      </button>
                    </div>
                  </div>
                  <ProjectScreenshot project={project} sizes="(min-width: 768px) 480px, 82vw" />
                </div>
              </article>
            </SpotlightCard>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="text-xl font-bold">Additional builds</h3>
          <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
            {projects.filter((project) => !project.featured).map((project) => (
              <li key={project.slug} id={project.slug} className="scroll-mt-24 py-4">
                <Link href={projectPath(project.slug)} className={actionClass}>
                  {project.title} <ArrowUpRight className="size-4 text-[#f97316]" aria-hidden="true" />
                </Link>
                <p className="mt-1 text-sm leading-relaxed text-[#bdbdb7]">{project.evidence}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {activeProject && (
        <dialog
          ref={dialogRef}
          aria-labelledby="case-dossier-title"
          data-lenis-prevent
          onClose={restoreDossierFocus}
          onKeyDown={keepDossierFocus}
          onClick={(event) => {
            if (event.target !== event.currentTarget) return;
            const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
            if (
              event.clientX < left || event.clientX > right ||
              event.clientY < top || event.clientY > bottom
            ) {
              dialogRef.current?.close();
            }
          }}
          className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-3xl border border-white/15 bg-[#11141d] p-6 text-[#f5f4ef] sm:p-8 backdrop:bg-black/80 backdrop:backdrop-blur-md"
        >
          <button
            ref={firstCloseRef}
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label="Close project quick view"
            className={actionClass + " absolute right-6 top-6 cursor-pointer p-1"}
          >
            <X className="size-5" aria-hidden="true" />
          </button>
          <h2 id="case-dossier-title" className="pr-10 text-2xl font-bold">{activeProject.title}</h2>
          <p className="mt-2 text-sm text-[#f97316]">{activeProject.status}</p>
          <p className="mt-4 leading-relaxed">{activeProject.contribution}</p>
          <p className="mt-3 leading-relaxed text-[#bdbdb7]">{activeProject.limits}</p>
          <div className="mt-6 flex flex-wrap justify-between gap-4 border-t divider-subtle pt-5 text-sm">
            <Link href={projectPath(activeProject.slug)} className={actionClass + " text-[#f97316]"}>Read the full case study</Link>
            <button
              ref={lastCloseRef}
              type="button"
              onClick={() => dialogRef.current?.close()}
              className={actionClass + " cursor-pointer"}
            >
              Close
            </button>
          </div>
        </dialog>
      )}
    </section>
  );
}
