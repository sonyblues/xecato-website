import type { MetadataRoute } from "next";
import { SITE_URL } from "@/components/SeoPageTemplate";
import { insights } from "@/content/insights";
import { locations } from "@/content/locations";
import { projects } from "@/content/projects";
import { sectors } from "@/content/sectors";
import { solar } from "@/content/solar";
import { solutions } from "@/content/solutions";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixed = ["", "/solutions", "/solar", "/sectors", "/locations", "/projects", "/insights", "/faq", "/about", "/contact"].map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const dynamic = [
    ...solutions.map((s) => `/solutions/${s.slug}`),
    ...solar.map((s) => `/solar/${s.slug}`),
    ...sectors.map((s) => `/sectors/${s.slug}`),
    ...locations.map((l) => `/locations/${l.slug}`),
    ...projects.map((p) => `/projects/${p.slug}`),
    ...insights.map((a) => `/insights/${a.slug}`),
  ].map((p) => ({ url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 }));
  return [...fixed, ...dynamic];
}
