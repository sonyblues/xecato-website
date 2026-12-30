import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SeoPageTemplate from "@/components/SeoPageTemplate";
import { sectorBySlug, sectors } from "@/content/sectors";

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = sectorBySlug(slug);
  if (!page) return {};
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: `/sectors/${page.slug}` },
    openGraph: { title: page.metaTitle, description: page.metaDescription, images: [page.image] },
  };
}

export default async function SectorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = sectorBySlug(slug);
  if (!page) notFound();
  return (
    <SeoPageTemplate
      page={page}
      kind="sector"
      crumbs={[
        { name: "Sectors", href: "/sectors" },
        { name: page.title, href: `/sectors/${page.slug}` },
      ]}
    />
  );
}
