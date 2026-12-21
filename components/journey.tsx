"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { milestones } from "@/lib/milestones";
import { projects, projectPath, type Project } from "@/lib/projects";
import { flows } from "@/lib/architecture";
const tour = [
  [
    "Investigate a fraud alert",
    "Follow links between accounts and devices in a synthetic graph. The agent proposes hypotheses and the analyst reviews the evidence.",
    "fraud-investigation-agent",
  ],
  [
    "Navigate a rocky course",
    "I led perception and navigation for our team’s NAVIGEN rover. In this simulation you can build an obstacle course and compare two planners.",
    "navigen",
  ],
  [
    "Test a model’s limits",
    "A small change to a URL can flip a prediction. See how the classifier behaved when I moved beyond the original holdout.",
    "phishing-url-detection",
  ],
];
export function Tour() {
  const modal = useRef<HTMLDialogElement>(null);
  const [i, step] = useState(0),
    [running, play] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => {
      if (i === 2) play(false);
      else step(i + 1);
    }, 10000);
    return () => clearTimeout(id);
  }, [i, running]);
  return (
    <>
      <button
        className="underline underline-offset-4"
        onClick={() => {
          step(0);
          play(
            !matchMedia("(prefers-reduced-motion: reduce)").matches &&
              !["lightweight", "reduced motion"].includes(
                document.documentElement.dataset.mode || "",
              ),
          );
          modal.current?.showModal();
        }}
      >
        30-second tour
      </button>
      <dialog
        ref={modal}
        className="tour9 blueprint studio"
        data-lenis-prevent
        aria-label="Portfolio tour"
        onClose={() => play(false)}
      >
        <div className="flex justify-between">
          <span className="demo-kicker">Portfolio tour · {i + 1} / 3</span>
          <button onClick={() => modal.current?.close()}>Close ×</button>
        </div>
        <h2>{tour[i][0]}</h2>
        <p>{tour[i][1]}</p>
        <div className="choices">
          {tour.map((t, n) => (
            <button
              key={t[2]}
              aria-pressed={n === i}
              onClick={() => {
                step(n);
                play(false);
              }}
            >
              {n + 1}
            </button>
          ))}
          <button
            onClick={() => {
              if (!running && i === 2) step(0);
              play(!running);
            }}
          >
            {running ? "Pause tour" : i === 2 ? "Replay tour" : "Play tour"}
          </button>
        </div>
        <Link href={"/lab?project=" + tour[i][2]}>Try this demo ↗</Link>
      </dialog>
    </>
  );
}
const baseline: Record<string, string> = {
  navigen: "Camera → One controller → Motors",
  "fraud-investigation-agent": "Alert → Single score → Decision",
  "meeting-mind": "Transcript → Automatic task creation",
  "phishing-url-detection": "URL features → Prediction only",
  "scaling-lunch-rush": "Requests → Fixed replica count",
  schemesaathi: "Profile → Free-form eligibility advice",
  "lpg-gas-leakage-dashboard": "Sensor → Cloud → Remote actuation",
};
export function Journey({ p }: { p: Project }) {
  const [built, show] = useState(true);
  const history = milestones[p.slug];
  const next =
    projects[
      (projects.findIndex((x) => x.slug === p.slug) + 1) % projects.length
    ];
  return (
    <>
      <section className="studio blueprint">
        <h2>Architecture comparison</h2>
        <div className="choices">
          <button aria-pressed={!built} onClick={() => show(false)}>
            Simple baseline
          </button>
          <button aria-pressed={built} onClick={() => show(true)}>
            Implemented design
          </button>
        </div>
        <div className="instrument" aria-live="polite">
          <h3>
            {built
              ? flows[p.slug].map((s) => s[0]).join(" → ")
              : baseline[p.slug]}
          </h3>
          <p>
            {built
              ? p.decision
              : "Illustrative alternative for comparison. This is not a historical release."}
          </p>
        </div>
        <h2>Development timeline</h2>
        {history ? (
          history.events.map(([date, title, url]) => (
            <p key={url}>
              <time className="font-mono text-xs mr-3">{date}</time>
              <a href={url}>{title} ↗</a>
            </p>
          ))
        ) : (
          <p>
            2025 · Our team demonstrated NAVIGEN at Smart India Hackathon. The
            hardware repository is private.
          </p>
        )}
        {history && <a href={history.file}>View the implementation ↗</a>}
      </section>
      <Link className="blueprint next-case" href={projectPath(next.slug)}>
        Next case study · {next.title} →
      </Link>
    </>
  );
}
