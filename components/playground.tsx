"use client";
import { useState } from "react";
import Link from "next/link";
import { featuredProjects, projectPath } from "@/lib/projects";
import { Viewer } from "./three/viewer";
import type { SceneName } from "./three/models";

export function Playground() {
  const [project, select] = useState(featuredProjects[0]);
  return (
    <div className="grid items-start gap-8 md:grid-cols-[2fr_3fr]">
      <div>
        <div className="gallery flex flex-wrap gap-2">
          {featuredProjects.map((p) => (
            <button
              key={p.slug}
              aria-pressed={project === p}
              onClick={() => select(p)}
            >
              {p.title}
            </button>
          ))}
        </div>
        <h2 className="mt-8 text-2xl font-bold">{project.title}</h2>
        <p className="my-4 leading-relaxed text-[#c6c6c0]">
          {project.decision}
        </p>
        <Link
          className="text-orange-300 underline underline-offset-4"
          href={projectPath(project.slug)}
        >
          Read the case study ↗
        </Link>
      </div>
      <Viewer key={project.slug} name={project.slug as SceneName} />
    </div>
  );
}
