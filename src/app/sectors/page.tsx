import type { Metadata } from "next";
import Cta from "@/components/Cta";
import PageIndex from "@/components/PageIndex";
import { PageHeader } from "@/components/Section";
import { sectors } from "@/content/sectors";

export const metadata: Metadata = {
  title: { absolute: "Lighting by Sector: Hotels, Villas, Retail, Offices & More | XECATO" },
  description: "Lighting for hospitality, residential, retail, commercial, industrial, education, healthcare, public realm, government and mixed-use projects across the UAE and GCC.",
  alternates: { canonical: "/sectors" },
};

export default function SectorsPage() {
  return (
    <>
      <PageHeader label="Sectors" headline="Every kind of building, lit to its purpose." lead="Hotels, homes, malls, offices, warehouses, campuses, hospitals, parks, civic buildings and whole developments: each has its own standards and its own mood, and we design to both." />
      <PageIndex pages={sectors} base="/sectors" />
      <Cta />
    </>
  );
}
