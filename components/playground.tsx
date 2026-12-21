"use client";
import { useState } from "react";
import Link from "next/link";
import { featuredProjects, projectPath } from "@/lib/projects";
import { Viewer } from "./three/viewer";
import type { SceneName } from "./three/models";
import { Architecture } from "./architecture";
import { Experiments } from "./experiments";
import { Demo } from "./demos";

export function Playground({ initial }: { initial?: string }) {
  const [project, select] = useState(
    featuredProjects.find((p) => p.slug === initial) ?? featuredProjects[0],
  );
  const [ai, open] = useState(initial === "ai");
  const [traffic, change] = useState(60);
  const name = project.slug as SceneName;
  return (
    <>
      <div className="choices mb-5 lab-nav">
        {[
          ["Project demos", "fraud-investigation-agent"],
          ["AI experiments", "ai"],
          ["Mission control", "navigen"],
        ].map(([label, slug]) => (
          <button
            key={slug}
            aria-pressed={
              slug === "ai"
                ? ai
                : !ai &&
                  (slug === "navigen" ? name === slug : name !== "navigen")
            }
            onClick={() => {
              open(slug === "ai");
              select(
                featuredProjects.find((p) => p.slug === slug) ??
                  featuredProjects[0],
              );
              window.history.replaceState(null, "", "/lab?project=" + slug);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {ai ? (
        <Experiments />
      ) : (
        <>
          <div className="gallery flex flex-wrap gap-2 mb-7">
            {featuredProjects.map((p) => (
              <button
                key={p.slug}
                aria-pressed={project === p}
                onClick={() => {
                  select(p);
                  window.history.replaceState(
                    null,
                    "",
                    "/lab?project=" + p.slug,
                  );
                }}
              >
                {p.title}
              </button>
            ))}
          </div>
          <div className="grid items-start gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="demo-panel min-w-0">
              <h2 className="font-bold text-xl">{project.title}</h2>
              <Demo key={name} name={name} traffic={traffic} change={change} />
            </div>
            <div className="min-w-0">
              <Viewer
                key={name}
                name={name}
                replicas={
                  name === "scaling-lunch-rush"
                    ? Math.max(1, Math.min(5, Math.ceil(traffic / 100)))
                    : undefined
                }
              />
              <p className="my-4 leading-relaxed text-[#c6c6c0]">
                {project.decision}
              </p>
              <Link
                className="text-orange-300 underline underline-offset-4"
                href={projectPath(name)}
              >
                Read the case study ↗
              </Link>
            </div>
          </div>
          <div className="mt-8">
            <Architecture key={name} slug={name} />
          </div>
        </>
      )}
    </>
  );
}
