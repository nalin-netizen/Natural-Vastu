import type { MetadataRoute } from "next";
import { toCanonicalUrl } from "@/lib/seo/canonical";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
    ],
    sitemap: toCanonicalUrl("/sitemap.xml").replace(/\/$/, ""),
  };
}
