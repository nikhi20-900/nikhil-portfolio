import { ImageResponse } from "next/og";
import sharp from "sharp";
import { join } from "node:path";
import { findProject, projects } from "@/lib/projects";
import { profile } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: "portfolio" }, ...projects.map(({ slug }) => ({ slug }))];
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project && slug !== "portfolio") {
    return new Response("Not found", { status: 404 });
  }

  const screenshot = slug === "fraud-investigation-agent"
    ? (await sharp(join(process.cwd(), "public/projects/fraud-dashboard.webp")).resize(525).png().toBuffer()).toString("base64")
    : null;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", padding: 64, background: "#0d0f14", color: "#f5f4ef" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, borderLeft: "6px solid #f97316", paddingLeft: 36, marginRight: screenshot ? 36 : 0 }}>
          <div style={{ color: "#f97316", fontSize: 28 }}>{project?.category ?? "Engineering portfolio"}</div>
          <div style={{ fontSize: screenshot ? 60 : 74, fontWeight: 700, lineHeight: 1.1, marginTop: 20 }}>
            {project?.title ?? profile.name}
          </div>
          <div style={{ color: "#a6a69f", fontSize: screenshot ? 23 : 29, lineHeight: 1.4, marginTop: 24 }}>
            {project?.evidence ?? "Applied AI, full-stack development, and cloud infrastructure"}
          </div>
          {project && <div style={{ color: "#84a98c", fontSize: 24, marginTop: 36 }}>{profile.name}</div>}
        </div>
        {screenshot && (
          <div style={{ display: "flex", alignItems: "center", width: 525 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders its own image elements. */}
            <img alt="" src={`data:image/png;base64,${screenshot}`} width={525} height={328} style={{ borderRadius: 16 }} />
          </div>
        )}
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
