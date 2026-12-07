import type { MetadataRoute } from "next";

import { SITE_CONFIG } from "@/constants/config";
import { PROJECTS } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_CONFIG.url, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_CONFIG.url}/notes/ai-spec-workflow`, changeFrequency: "yearly", priority: 0.5 },
    ...PROJECTS.map((p) => ({
      url: `${SITE_CONFIG.url}/projects/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
