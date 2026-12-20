import { Gallery } from "./gallery";
import type { SceneName } from "./three/models";
import { ProjectVisual } from "./project-visual";
import Image from "next/image";
import fraudDashboard from "@/public/projects/fraud-dashboard.webp";
import type { Project } from "@/lib/projects";

export function ProjectScreenshot({
  project,
  sizes,
}: {
  project: Project;
  sizes: string;
}) {
  if (!project.featured) return null;
  return (
    <Gallery name={project.slug as SceneName}>
      {project.slug === "fraud-investigation-agent" ? (
        <Dashboard sizes={sizes} />
      ) : (
        <ProjectVisual slug={project.slug} />
      )}
    </Gallery>
  );
}

function Dashboard({ sizes }: { sizes: string }) {
  return (
    <figure className="space-y-2">
      <Image
        src={fraudDashboard}
        alt="Fraud Investigation Agent dashboard showing case totals and a priority investigation queue"
        sizes={sizes}
        className="h-auto w-full rounded-xl border border-white/10"
      />
      <figcaption className="text-xs text-[#a6a69f]">
        Dashboard preview with synthetic case data
      </figcaption>
    </figure>
  );
}

export function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className="grid gap-6">
      {project.slug === "fraud-investigation-agent" && (
        <section className="border-t divider-subtle pt-4">
          <h2 className="text-lg font-semibold">
            Try a synthetic investigation
          </h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-[#a6a69f]">
            The dashboard ships with CASE-1001, a synthetic card-testing alert.
            Open that case in the local demo and run an investigation. Review
            the evidence behind the alert, then compare the risk score with the
            uncertainty and the suggested next steps.
          </p>
        </section>
      )}
      {[
        ["My contribution", project.contribution],
        ["Engineering decision", project.decision],
        ["What I can demonstrate", project.evidence],
        ["Scope and limitations", project.limits],
      ].map(([label, description]) => (
        <section key={label} className="border-t divider-subtle pt-4">
          <h2 className="text-lg font-semibold">{label}</h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-[#a6a69f]">
            {description}
          </p>
        </section>
      ))}
    </div>
  );
}
