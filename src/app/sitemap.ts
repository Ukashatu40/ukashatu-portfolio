import type { MetadataRoute } from "next";

import { getSiteContent } from "@/lib/content";
import { siteUrl } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects, updatedAt } = await getSiteContent();
  const lastModified = new Date(updatedAt);
  const url = (path: string) => new URL(path, siteUrl).toString();
  return [
    { url: url("/"), lastModified, priority: 1 },
    { url: url("/projects"), lastModified, priority: 0.9 },
    ...projects.map((project) => ({
      url: url(`/projects/${project.slug}`),
      lastModified,
      priority: project.featured ? 0.8 : 0.6,
    })),
  ];
}
