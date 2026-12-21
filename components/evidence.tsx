"use client";
import { useState } from "react";
import { answer } from "@/lib/guide";
import { projects, type Project, projectPath } from "@/lib/projects";
import { siteUrl } from "@/lib/site";
const lessons: Record<string, string> = {
  "fraud-investigation-agent":
    "A shared device can connect unrelated accounts. Treating a connection as a verdict can turn weak evidence into an escalation.",
  navigen:
    "Vision processing can delay time-sensitive motor commands when both compete for the same controller.",
  "meeting-mind":
    "A later meeting can contradict an earlier decision. Automatically turning both statements into tasks would create conflicting work.",
  "phishing-url-detection":
    "A high holdout score hid a serious weakness. In the preliminary external test, the classifier marked 470 of 500 legitimate URLs as phishing.",
  "scaling-lunch-rush":
    "A traffic surge can outpace a single replica while new pods start.",
  schemesaathi:
    "An explanation generated from text alone can miss a hard eligibility rule.",
  "lpg-gas-leakage-dashboard":
    "A network interruption can leave a remote dashboard showing an old reading.",
};
export function Evidence({ project: p }: { project: Project }) {
  const [split, choose] = useState(0);
  const names = ["Random holdout", "Unseen domains", "External URLs"],
    values = [99.72, 99.732, 55.014];
  const text = [
    p.title,
    "Nikhil Chhetri",
    p.status,
    p.stack.join(" · "),
    p.summary,
    p.evidence,
    "My contribution",
    p.contribution,
    "Engineering challenge",
    lessons[p.slug],
    "Design response",
    p.decision,
    "Limitations",
    p.limits,
    siteUrl + projectPath(p.slug),
    p.source || "",
  ].join("\n\n");
  return (
    <section className="blueprint studio">
      <p className="demo-kicker">Engineering review</p>
      <h2>What can go wrong?</h2>
      <p>{lessons[p.slug]}</p>
      <h3>Design response</h3>
      <p>{p.decision}</p>
      {p.slug === "phishing-url-detection" && (
        <>
          <h3>How the test set changes accuracy</h3>
          <div className="choices">
            {names.map((n, i) => (
              <button
                key={n}
                aria-pressed={split === i}
                onClick={() => choose(i)}
              >
                {n}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <strong>{values[split]}% accuracy</strong>
            <div className="meter">
              <div style={{ width: values[split] + "%" }} />
            </div>
            <p>
              {
                [
                  "Random split of PhiUSIIL. This is the original baseline.",
                  "47,037 URLs from unseen domains. The model was retrained for this split.",
                  "1,047 external URLs. Preliminary results need independent verification.",
                ][split]
              }{" "}
              These evaluations use different samples and do not measure
              production accuracy.
            </p>
          </div>
          <a href={p.source + "/tree/main/reports"}>
            Inspect evaluation reports ↗
          </a>
        </>
      )}
      <p>
        <a download href={"/case-studies/" + p.slug + ".pdf"}>
          Get PDF ↓
        </a>
        {" · "}
        <a
          download={p.slug + "-case-study.txt"}
          href={"data:text/plain;charset=utf-8," + encodeURIComponent(text)}
        >
          Download case study · text ↓
        </a>
      </p>
    </section>
  );
}
const tests = [
  ["How does the rover navigate?", 1],
  ["Fraud Investigation Agent", 0],
  ["Which project tracks meeting decisions?", 2],
  ["What is the phishing classifier?", 3],
  ["How do Kubernetes pods scale?", 4],
  ["NAVIGEN", 1],
  ["How does scholarship eligibility work?", 5],
  ["Which dashboard monitors gas leakage?", 6],
] as const;
function measure() {
  return [false, true].map((useGuide) => {
    const start = performance.now();
    let correct = 0;
    for (let i = 0; i < 50; i++)
      for (const [q, id] of tests) {
        const result = useGuide
          ? answer(q).slug
          : projects.find((p) =>
              q.toLowerCase().includes(p.title.toLowerCase()),
            )?.slug;
        if (result === projects[id].slug) correct++;
      }
    return {
      ms: ((performance.now() - start) / 400).toFixed(3),
      correct: correct / 50,
    };
  });
}
export function Benchmark() {
  const [results, set] = useState<ReturnType<typeof measure>>();
  return (
    <section className="studio blueprint mt-6">
      <p className="demo-kicker">Local benchmark</p>
      <h2>Can the assistant find the right project?</h2>
      <p>
        Compare exact title lookup with the guide’s retrieval model on eight
        fixed prompts. Each runs 50 times. Mean time depends on this device.
        This small sample measures project selection only.
      </p>
      <div className="choices">
        <button onClick={() => set(measure())}>Run benchmark</button>
      </div>
      <div aria-live="polite">
        {results?.map((r, i) => (
          <div key={i}>
            <strong>
              {i ? "Portfolio assistant" : "Exact title"} · {r.correct}/8
              correct · {r.ms} ms/query
            </strong>
            <div className="meter">
              <div style={{ width: r.correct * 12.5 + "%" }} />
            </div>
          </div>
        ))}
      </div>
      <details>
        <summary>View test cases</summary>
        {tests.map(([q, i]) => (
          <p key={q}>
            {q} → {projects[i].title}
          </p>
        ))}
      </details>
    </section>
  );
}
