import type { Metadata } from "next";
import { siteConfig } from "./data";

const preview = "/social.jpg?v=ai-roles";

export function pageMeta(path: string, name: string, description: string): Metadata {
  const title = path === "/" ? name : name + " | " + siteConfig.name;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      title,
      description,
      siteName: siteConfig.name,
      url: path,
      images: [{ url: preview, width: 1200, height: 630, alt: siteConfig.name + " | " + siteConfig.title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [preview] },
  };
}
