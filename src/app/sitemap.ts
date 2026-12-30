import type { MetadataRoute } from "next";
import { SITE_URL } from "@/components/SeoPageTemplate";
import { locations } from "@/content/locations";
import { sectors } from "@/content/sectors";
import { solutions } from "@/content/solutions";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixed = ["", "/solutions", "/sectors", "/locations", "/projects", "/about", "/contact"].map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const dynamic = [
    ...solutions.map((s) => `/solutions/${s.slug}`),
    ...sectors.map((s) => `/sectors/${s.slug}`),
    ...locations.map((l) => `/locations/${l.slug}`),
  ].map((p) => ({ url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 }));
  return [...fixed, ...dynamic];
}
