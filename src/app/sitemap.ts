import type { MetadataRoute } from "next";
import { projectSummaries } from "@/data/projects";
import { SITE_URL } from "@/data/site";

// Change this date only when page content really changes. Google ignores
// lastmod when every deploy marks every page as new.
const LAST_CONTENT_UPDATE = "2026-12-23";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: LAST_CONTENT_UPDATE },
    ...projectSummaries.map((project) => ({
      url: `${SITE_URL}/projects/${project.slug}`,
      lastModified: LAST_CONTENT_UPDATE,
      images: [`${SITE_URL}${project.image.src}`],
    })),
  ];
}
