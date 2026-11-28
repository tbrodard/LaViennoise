import type { MetadataRoute } from "next";
import { bar } from "@/lib/bar";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: bar.url, changeFrequency: "weekly", priority: 1 },
    { url: `${bar.url}/evenements`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${bar.url}/client`, changeFrequency: "monthly", priority: 0.4 },
  ];
}
