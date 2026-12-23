import type { MetadataRoute } from "next";
import { projectSummaries } from "@/data/projects";
import { LAST_CONTENT_UPDATE, SITE_URL } from "@/data/site";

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
