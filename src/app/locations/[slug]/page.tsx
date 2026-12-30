import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SeoPageTemplate from "@/components/SeoPageTemplate";
import { locationBySlug, locations } from "@/content/locations";

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = locationBySlug(slug);
  if (!page) return {};
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: `/locations/${page.slug}` },
    openGraph: { title: page.metaTitle, description: page.metaDescription, images: [page.image] },
  };
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = locationBySlug(slug);
  if (!page) notFound();
  return (
    <SeoPageTemplate
      page={page}
      kind="location"
      crumbs={[
        { name: "Locations", href: "/locations" },
        { name: page.title, href: `/locations/${page.slug}` },
      ]}
    />
  );
}
