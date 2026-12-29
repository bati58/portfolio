import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://bati-portfolio.vercel.app"
  ).replace(/\/$/, "");

  return [
    { url: baseUrl },
    { url: `${baseUrl}/projects` },
    ...projects.map((project) => ({
      url: `${baseUrl}/projects/${project.slug}`,
    })),
  ];
}
