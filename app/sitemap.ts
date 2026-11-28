import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/a-propos", priority: 0.8 },
    { path: "/contact", priority: 0.9 },
    { path: "/faq", priority: 0.7 },
    { path: "/politique-de-confidentialite", priority: 0.3 },
  ];
  return pages.map((p) => ({
    url: `${site.url}${p.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}
