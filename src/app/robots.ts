import type { MetadataRoute } from "next";
import { absoluteUrl, getSiteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/sign-in", "/sign-up", "/api/"],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
    host: new URL(getSiteUrl()).host,
  };
}
