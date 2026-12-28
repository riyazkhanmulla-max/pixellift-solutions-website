import type { MetadataRoute } from "next";
import { insights } from "@/lib/insights";
import { projects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

const pages = [
  { path: "/about", priority: 0.8 },
  { path: "/services", priority: 0.9 },
  { path: "/solutions", priority: 0.9 },
  { path: "/industries", priority: 0.8 },
  { path: "/customers", priority: 0.6 },
  { path: "/insights", priority: 0.7 },
  { path: "/contact", priority: 0.7 }
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1
    },
    ...pages.map(({ path, priority }) => ({
      url: `${siteUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority
    })),
    ...projects.map((project) => ({
      url: `${siteUrl}/solutions/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8
    })),
    ...insights.map((article) => ({
      url: `${siteUrl}/insights/${article.slug}`,
      lastModified: new Date(article.date),
      changeFrequency: "monthly" as const,
      priority: 0.7
    }))
  ];
}
