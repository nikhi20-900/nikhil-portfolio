"use client";
import { useState } from "react";
import Link from "next/link";
import { projects, projectPath } from "@/lib/projects";
import { profile } from "@/lib/site";
import { answer } from "@/lib/guide";

const tech = [...new Set(projects.flatMap((p) => p.stack))];
const aliases: Record<string, string[]> = {
  "ROS 2": ["ros2"],
  "Next.js": ["nextjs"],
  "Node.js": ["nodejs"],
  PostgreSQL: ["postgres"],
  Kubernetes: ["k8s"],
  "scikit-learn": ["sklearn"],
  React: ["reactjs", "react.js"],
  TypeScript: ["ts"],
};
const extras = [
  "AWS",
  "Java",
  "C++",
  "C#",
  "Golang",
  "Docker",
  "Azure",
  "PyTorch",
  "TensorFlow",
  "Rust",
  "Redis",
  "GCP",
  "Terraform",
  "Spark",
  "Django",
  "Flask",
  "Vue",
  "Angular",
  "Kafka",
  "LLM",
  "RAG",
  "SQL",
  "JavaScript",
  "MongoDB",
  "Linux",
];
function contains(text: string, key: string) {
  return new RegExp(
    "(^|[^a-z0-9])" +
      key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") +
      "(?![a-z0-9])",
    "i",
  ).test(text);
}
const questions = [
  "How did you separate risk scoring from the investigation loop?",
  "What happens if camera frames arrive late?",
  "How do you prevent conflicting decisions from creating duplicate tasks?",
  "Why did the classifier struggle on external links?",
  "How did you validate autoscaling under load?",
  "Where does eligibility logic run?",
  "What happens when the dashboard loses connectivity?",
];
export function Studio() {
  const [jd, write] = useState(""),
    [date, setDate] = useState(""),
    [open, show] = useState(false);
  const terms = [...tech, ...extras].filter((t) =>
    [t, ...(aliases[t] ?? [])].some((a) => contains(jd, a)),
  );
  const hits = terms.filter((t) => tech.includes(t)),
    missing = terms.filter((t) => !tech.includes(t));
  const suggested = new Set(
    jd
      .split(/[!?\n]+|\.\s+/)
      .filter((s) => s.trim())
      .slice(0, 20)
      .map((s) => answer(s.slice(0, 300)).slug),
  );
  const ranked = projects
    .map((p, i) => ({
      p,
      i,
      matched: p.stack.filter((t) => hits.includes(t)),
      score:
        p.stack.filter((t) => hits.includes(t)).length * 3 +
        Number(suggested.has(p.slug)),
    }))
    .sort((a, b) => b.score - a.score);
  const picks = ranked.filter((x) => x.score).slice(0, 3);
  const instant = date ? new Date(date) : null;
  const [now, stamp] = useState(0);
  const valid = instant && Number.isFinite(+instant) && +instant > now;
  const query = valid
    ? encodeURIComponent(
        "Hi Nikhil,\n\nCould we schedule a 30-minute interview on " +
          instant.toUTCString() +
          " (" +
          instant.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) +
          " IST)? Please confirm or suggest another time.\n\nRole and company: ",
      )
    : "";
  return (
    <div className="grid gap-6 studio">
      <section className="blueprint">
        <p className="demo-kicker">01 / Local résumé match</p>
        <h2>Which projects fit the role?</h2>
        <p>
          Paste a job description to match named tools and search project topics
          with the portfolio assistant. Text stays in this tab.
        </p>
        <textarea
          aria-label="Job description"
          maxLength={6000}
          rows={5}
          placeholder="We’re looking for a Python engineer with FastAPI and graph investigation experience…"
          value={jd}
          onChange={(e) => write(e.target.value)}
        />
        <div className="choices">
          <button
            onClick={() =>
              write(
                "Build fraud investigation systems using Python, FastAPI, React and AWS.",
              )
            }
          >
            Try sample role
          </button>
          {jd && <button onClick={() => write("")}>Clear</button>}
        </div>
        {jd.trim() && (
          <div aria-live="polite">
            <h3>
              {terms.length
                ? hits.length +
                  " of " +
                  terms.length +
                  " recognized tools in project stacks"
                : "No listed tools recognized"}
            </h3>
            <p>Project evidence · {hits.join(", ") || "No exact matches"}</p>
            {!!missing.length && (
              <p>
                Ask about · {missing.join(", ")}. These aren’t listed in the
                project stacks.
              </p>
            )}
            <small>
              Limited vocabulary. Check unrecognized requirements manually. This
              is not a hiring score.
            </small>
            {picks.map(({ p, matched }) => (
              <p key={p.slug}>
                <Link href={projectPath(p.slug)}>{p.title} ↗</Link> ·{" "}
                {matched.join(", ") || "Related topic"}
              </p>
            ))}
          </div>
        )}
      </section>
      <section className="blueprint" id="brief">
        <p className="demo-kicker">02 / Interview prep</p>
        <h2>Technical interview brief</h2>
        <p>
          {picks.length
            ? "Based on the matching projects above."
            : "Start with three featured projects."}{" "}
          Allow ten minutes per project.
        </p>
        <div className="choices">
          <button aria-expanded={open} onClick={() => show(!open)}>
            {open ? "Hide brief" : "Generate interview brief"}
          </button>
        </div>
        {open &&
          (picks.length ? picks : ranked.slice(0, 3)).map(({ p, i }) => (
            <article key={p.slug}>
              <h3>
                <Link href={projectPath(p.slug)}>{p.title} ↗</Link>
              </h3>
              <p>{p.contribution}</p>
              <strong>{questions[i]}</strong>
              <p>
                Listen for how the candidate explains this constraint.{" "}
                {p.limits}
              </p>
            </article>
          ))}
      </section>
      <section className="blueprint" id="schedule">
        <p className="demo-kicker">03 / Scheduling</p>
        <h2>Propose an interview</h2>
        <label>
          30 minutes · Your local time
          <input
            type="datetime-local"
            value={date}
            onChange={(e) => {
              stamp(Date.now());
              setDate(e.target.value);
            }}
          />
        </label>
        {valid ? (
          <a
            href={
              "mailto:" +
              profile.email +
              "?subject=Interview%20request&body=" +
              query
            }
          >
            Draft interview request ↗
          </a>
        ) : date ? (
          <p>Choose a future time.</p>
        ) : null}
        <p>
          Opens an email with the time in UTC and India. Nikhil will need to
          confirm the slot.
        </p>
      </section>
    </div>
  );
}
export function SkillMap() {
  const [index, select] = useState(0);
  const p = projects[index];
  return (
    <section className="blueprint my-8 studio">
      <h3>Skills by project</h3>
      <div className="choices">
        {projects.map((item, i) => (
          <button
            key={item.slug}
            aria-pressed={i === index}
            onClick={() => select(i)}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div className="skillnet">
        <svg viewBox="0 0 320 200" aria-hidden="true">
          {p.stack.map((t, i) => {
            const y = 20 + (i * 160) / (p.stack.length - 1);
            return (
              <g key={t}>
                <path
                  d={"M 21 100 C 85 100 76 " + y + " 142 " + y}
                  fill="none"
                  stroke="currentColor"
                  opacity=".6"
                />
                <circle cx="142" cy={y} r="3" fill="#fb923c" />
                <text x="154" y={y + 5} fill="currentColor" fontSize="13">
                  {t}
                </text>
              </g>
            );
          })}
          <circle cx="21" cy="100" r="11" fill="#fb923c" />
          <circle cx="21" cy="100" r="17" stroke="#fb923c" fill="none" />
        </svg>
        <div aria-live="polite">
          <p className="demo-kicker">{p.category}</p>
          <h3>{p.title}</h3>
          <p>{p.contribution}</p>
          <Link href={projectPath(p.slug)}>Read case study ↗</Link>
        </div>
      </div>
    </section>
  );
}
