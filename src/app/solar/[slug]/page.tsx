import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SeoPageTemplate from "@/components/SeoPageTemplate";
import { solar, solarBySlug } from "@/content/solar";

export function generateStaticParams() {
  return solar.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = solarBySlug(slug);
  if (!page) return {};
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: `/solar/${page.slug}` },
    openGraph: { title: page.metaTitle, description: page.metaDescription, images: [page.image] },
  };
}

export default async function SolarSolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = solarBySlug(slug);
  if (!page) notFound();
  return (
    <SeoPageTemplate
      page={page}
      kind="solar"
      crumbs={[
        { name: "Solar & Renewable Energy", href: "/solar" },
        { name: page.title, href: `/solar/${page.slug}` },
      ]}
    />
  );
}
