import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/* Required by `output: "export"`: the route reads an environment variable, so
   Next needs telling that the result is still static. */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const origin = site.url.replace(/\/+$/, "");
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${origin}/sitemap.xml`,
  };
}
