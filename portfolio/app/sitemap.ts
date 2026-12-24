import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...projects.map((p) => `/projects/${p.slug}`)].map((path) => ({ url: site.url + path }));
}
