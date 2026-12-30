import type { Metadata } from "next";
import Cta from "@/components/Cta";
import PageIndex from "@/components/PageIndex";
import { PageHeader } from "@/components/Section";
import { site } from "@/content/site";
import { solutions } from "@/content/solutions";

export const metadata: Metadata = {
  title: { absolute: "Lighting Solutions in Dubai & the UAE | XECATO" },
  description: "Architectural, façade, landscape, interior, smart control, solar and retrofit lighting solutions, designed, supplied and installed across the UAE and GCC by XECATO.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  const { solutions: copy } = site;
  return (
    <>
      <PageHeader label={copy.label} headline={copy.headline} lead={copy.intro} />
      <PageIndex pages={solutions} base="/solutions" />
      <Cta />
    </>
  );
}
