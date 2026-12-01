import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://socialspace.somansh.in/", changeFrequency: "monthly", priority: 1 }]
}
