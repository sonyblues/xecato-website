import type { Metadata } from "next";
import Cta from "@/components/Cta";
import PageIndex from "@/components/PageIndex";
import { PageHeader } from "@/components/Section";
import { locations } from "@/content/locations";

export const metadata: Metadata = {
  title: { absolute: "Lighting Company Serving Dubai, Abu Dhabi & the GCC | XECATO" },
  description: "XECATO delivers lighting design, supply and installation in Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Riyadh, Jeddah, Doha, Manama and Muscat.",
  alternates: { canonical: "/locations" },
};

export default function LocationsPage() {
  return (
    <>
      <PageHeader
        label="Locations"
        headline="Across the UAE and the Gulf."
        lead="Head office in Dubai Media City, site teams across the Emirates, and design and supply for projects in Saudi Arabia, Qatar, Bahrain and Oman."
        image="/images/project-05.jpg"
        imageAlt="City skyline lit at night"
        crumbs={[{ name: "Locations", href: "/locations" }]}
      />
      <div className="pt-16 md:pt-24">
        <PageIndex pages={locations} base="/locations" withImages={false} />
      </div>
      <Cta />
    </>
  );
}
