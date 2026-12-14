import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data";
import { projects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projects.map(project => project.href)].map(path => ({ url: siteConfig.url + path }));
}
