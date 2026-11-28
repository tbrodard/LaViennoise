import type { MetadataRoute } from "next";
import { bar } from "@/lib/bar";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api"] },
    sitemap: `${bar.url}/sitemap.xml`,
  };
}
