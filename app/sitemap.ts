import type { MetadataRoute } from "next";
import { baseUrl } from "@/data/url";

// One-page site — the homepage is the only public route.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = baseUrl;
  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
