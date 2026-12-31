import type { Metadata } from "next";
import Cta from "@/components/Cta";
import Approach from "@/components/home/Approach";
import { PageHeader } from "@/components/Section";
import ServiceRows from "@/components/ServiceRows";
import WhereToStart from "@/components/WhereToStart";
import { site } from "@/content/site";
import { solutionBySlug, solutionGroups, solutions } from "@/content/solutions";

export const metadata: Metadata = {
  title: { absolute: "Lighting Solutions in Dubai & the UAE | XECATO" },
  description: "Architectural, façade, landscape, interior, smart control, solar and retrofit lighting solutions, designed, supplied and installed across the UAE and GCC by XECATO.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  const { solutions: copy } = site;
  const starters = copy.starters.map((s) => ({
    situation: s.situation,
    links: s.slugs.map(solutionBySlug).filter((p) => !!p).map((p) => ({ label: p.title, href: `/solutions/${p.slug}` })),
  }));
  return (
    <>
      <PageHeader label={copy.label} headline={copy.headline} lead={copy.intro} image="/images/hero.jpg" imageAlt="Illuminated towers reflected in still water at night" crumbs={[{ name: "Solutions", href: "/solutions" }]} />
      <ServiceRows pages={solutions} base="/solutions" groups={solutionGroups} intro={{ label: `${solutions.length} solutions under one roof`, headline: "From a single luminaire to a whole skyline." }} />
      <WhereToStart items={starters} />
      <Approach />
      <Cta />
    </>
  );
}
