import type { MetadataRoute } from "next";
import { nav, site } from "@/content/site";

/* Required by `output: "export"`: the route reads an environment variable, so
   Next needs telling that the result is still static. */
export const dynamic = "force-static";

/**
 * `new URL(path, base)` cannot be used here. Under a project repository the
 * canonical URL carries a subdirectory, and an absolute pathname replaces it,
 * which would publish every entry at the domain root.
 */
function canonical(path: string): string {
  const origin = site.url.replace(/\/+$/, "");
  return path === "/" ? `${origin}/` : `${origin}${path}/`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>(["/"]);
  for (const item of nav) {
    paths.add(item.href);
    item.children?.forEach((child) => paths.add(child.href));
  }

  return [...paths].map((path) => ({
    url: canonical(path),
    lastModified: new Date(),
    changeFrequency: path === "/" ? "monthly" : "yearly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
