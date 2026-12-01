import type { MetadataRoute } from "next"
import { pages } from "@/lib/pages"

const base = "https://socialspace.somansh.in"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    ...pages.map((p) => ({ url: `${base}${p.href}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ]
}
