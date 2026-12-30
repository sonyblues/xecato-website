import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SeoPageTemplate from "@/components/SeoPageTemplate";
import { solutionBySlug, solutions } from "@/content/solutions";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = solutionBySlug(slug);
  if (!page) return {};
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: `/solutions/${page.slug}` },
    openGraph: { title: page.metaTitle, description: page.metaDescription, images: [page.image] },
  };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = solutionBySlug(slug);
  if (!page) notFound();
  return (
    <SeoPageTemplate
      page={page}
      kind="solution"
      crumbs={[
        { name: "Solutions", href: "/solutions" },
        { name: page.title, href: `/solutions/${page.slug}` },
      ]}
    />
  );
}
