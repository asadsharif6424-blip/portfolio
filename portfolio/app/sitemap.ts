import type { MetadataRoute } from "next";
import { projects } from "@/content/data";
import { baseUrl } from "@/lib/url";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/skills", "/projects", "/lab", "/resume", "/contact", ...projects.map((p) => `/projects/${p.slug}`)].map((p) => ({ url: baseUrl + p }));
}
