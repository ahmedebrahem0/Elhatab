import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    {
      url: "/",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "/products",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "/categories",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];
}
