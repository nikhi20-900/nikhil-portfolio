import Link from "next/link";
import { findProject, projectPath } from "@/lib/projects";
export const metadata = {
  title: "Engineering notes | Nikhil Chhetri",
  description:
    "Four short field notes on graph investigations, URL classifiers, Kubernetes scaling and rover navigation.",
};
const notes = [
  [
    "fraud-investigation-agent",
    "Why I separated risk from uncertainty",
    "An analyst opens CASE-1001. Four accounts point to the same emulator, and three withdrawals total $6,500 in eight minutes. Which links matter? A graph gives the analyst a way to follow those relationships from an account to a device and back to the other accounts.",
    "I use LangGraph to investigate hypotheses, then explicit rules to rank the evidence. That split lets an analyst inspect why an alert deserves attention while still seeing how much uncertainty remains. The example uses synthetic records, so it illustrates the workflow without claiming real-world detection accuracy.",
  ],
  [
    "phishing-url-detection",
    "A slash changed my classifier’s prediction",
    "In the recorded Stanford example, the model gave https://www.stanford.edu a phishing score of 0.21%. Adding a trailing slash took it to 100%. Both strings refer to the same university homepage. That is a false positive with a useful clue about model behavior.",
    "The model sees lexical features, including string length and punctuation. It never loads the page. Holding entire domains out of training helps test whether the model generalizes. Comparing small changes to a single URL probes a different question. How stable is a prediction when the meaning stays the same?",
  ],
  [
    "scaling-lunch-rush",
    "What going from one pod to five actually shows",
    "During a local k6 run, Kubernetes scaled the service from one replica to five. The traffic generator created demand. The autoscaler watched CPU usage relative to the requested resources. Those are different signals, and understanding that distinction matters when reading the dashboard.",
    "Five replicas was the configured ceiling. Reaching it confirms that scaling occurred, but says little about the experience of a person waiting for a response. To evaluate that, I would compare latency and error rates throughout the ramp and recovery. The playground uses an immediate capacity model so you can explore the ceiling yourself.",
  ],
  [
    "navigen",
    "Why our rover needed two control loops",
    "A camera frame has to be captured and processed before the planner can update a route. A motor controller needs to keep working while that happens. On NAVIGEN, the team put perception and navigation on the Raspberry Pi and left the motor loop on the ESP32.",
    "I led perception and navigation for the rover we demonstrated at Smart India Hackathon 2025. The boundary between boards made it possible to think separately about a blocked path and the wheel commands needed to turn. The portfolio model illustrates that division of work. The simulated route is independent of the hardware.",
  ],
];
export default function Notes() {
  return (
    <main className="guide-page max-w-3xl">
      <Link href="/explore">← Explore</Link>
      <h1>Engineering notes</h1>
      <nav className="grid gap-3">
        {notes.map(([slug, title]) => (
          <a key={slug} href={"#" + slug}>
            {title} ↓
          </a>
        ))}
      </nav>
      {notes.map(([slug, title, ...body]) => (
        <article
          key={slug}
          id={slug}
          className="mt-12 pt-7 border-t divider-subtle"
        >
          <span className="demo-kicker">{findProject(slug)?.title}</span>
          <h2>{title}</h2>
          {body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <Link href={projectPath(slug)}>Case study ↗</Link> ·{" "}
          <Link href={"/lab?project=" + slug}>Try the example ↗</Link>
        </article>
      ))}
    </main>
  );
}
