import type { MetadataRoute } from "next";
import { projects, projectPath } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/lab", "/studio", "/activity", "/explore", "/writing", "/compare", "/recruiter", "/resume", ...projects.map(({ slug }) => projectPath(slug))].map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
