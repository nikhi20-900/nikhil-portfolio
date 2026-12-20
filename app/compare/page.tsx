"use client";
import { useState } from "react";
import Link from "next/link";
import { projects, projectPath } from "@/lib/projects";
export default function Compare() {
  const [ids, pick] = useState([0, 1]);
  return (
    <main className="guide-page">
      <Link href="/explore">← Explore</Link>
      <h1>Compare projects</h1>
      <div className="grid grid-cols-2 gap-3 sm:gap-6">
        {ids.map((id, i) => {
          const p = projects[id];
          return (
            <section className="blueprint min-w-0" key={i}>
              <label>
                Project {i + 1}
                <select
                  className="block my-3 w-full py-3 bg-background"
                  value={id}
                  onChange={(e) =>
                    pick(ids.map((n, j) => (j === i ? +e.target.value : n)))
                  }
                >
                  {projects.map((project, n) => (
                    <option
                      key={project.slug}
                      value={n}
                      disabled={ids[1 - i] === n}
                    >
                      {project.title}
                    </option>
                  ))}
                </select>
              </label>
              <Link href={projectPath(p.slug)}>{p.title} ↗</Link>
            </section>
          );
        })}
      </div>
      {(
        [
          "status",
          "summary",
          "stack",
          "contribution",
          "evidence",
          "limits",
        ] as const
      ).map((k) => (
        <section className="compare-row" key={k}>
          <h2>{k === "limits" ? "Limitations" : k}</h2>
          <div className="grid grid-cols-2 gap-5">
            {ids.map((id) => (
              <p key={id}>
                {k === "stack"
                  ? projects[id].stack.join(" · ")
                  : projects[id][k]}
              </p>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
