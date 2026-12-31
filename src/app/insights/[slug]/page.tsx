import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cta from "@/components/Cta";
import Reveal, { LightReveal, Rule } from "@/components/Reveal";
import { SITE_URL } from "@/components/SeoPageTemplate";
import { articleBySlug, insights } from "@/content/insights";
import { solutionBySlug } from "@/content/solutions";

export function generateStaticParams() {
  return insights.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = articleBySlug(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.metaDescription,
    alternates: { canonical: `/insights/${a.slug}` },
    openGraph: { title: a.title, description: a.metaDescription, images: [a.image], type: "article", publishedTime: a.date },
  };
}

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articleBySlug(slug);
  if (!a) notFound();
  const related = a.related.map(solutionBySlug).filter((s) => !!s);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.metaDescription,
    datePublished: a.date,
    image: `${SITE_URL}${a.image}`,
    author: { "@type": "Organization", name: "XECATO LLC" },
    publisher: { "@type": "Organization", name: "XECATO LLC", logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/logo-light.png` } },
    mainEntityOfPage: `${SITE_URL}/insights/${a.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <article className="mx-auto max-w-[1920px] px-6 pt-28 md:px-10 lg:px-14 xl:px-20 md:pt-32">
        <nav aria-label="Breadcrumb" className="flex gap-2 text-[11px] tracking-[0.2em] text-fg-faint uppercase">
          <Link href="/" className="hover:text-accent">Home</Link><span aria-hidden>/</span>
          <Link href="/insights" className="hover:text-accent">Insights</Link>
        </nav>
        <header className="grid gap-10 py-10 md:grid-cols-12 md:py-14">
          <div className="md:col-span-7">
            <Reveal><p className="label">{fmt(a.date)} · {a.readMinutes} min read</p></Reveal>
            <Reveal as="h1" delay={0.15} className="mt-6 font-display text-4xl font-700 leading-[1.05] tracking-[-0.01em] text-fg md:text-6xl">{a.title}</Reveal>
            <Reveal as="p" delay={0.3} className="mt-8 max-w-xl text-base leading-relaxed text-fg-muted md:text-lg">{a.excerpt}</Reveal>
          </div>
          <LightReveal delay={0.2} className="relative aspect-[4/3] overflow-hidden bg-bg-elevated md:col-span-5">
            <Image src={a.image} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </LightReveal>
        </header>
        <Rule />
        <div className="grid gap-10 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-7 md:col-start-5">
            {a.sections.map((s, i) => (
              <Reveal key={i} delay={0.05} className="mb-10">
                {s.heading && <h2 className="mb-4 font-display text-2xl font-600 text-fg">{s.heading}</h2>}
                {s.paragraphs.map((p, j) => (
                  <p key={j} className="mb-5 max-w-2xl text-base leading-relaxed text-fg-muted md:text-[17px]">{p}</p>
                ))}
              </Reveal>
            ))}
            {related.length > 0 && (
              <Reveal className="mt-4 border-t border-hairline pt-8">
                <p className="label">Related solutions</p>
                <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/solutions/${r.slug}`} className="font-display text-base text-fg-muted transition-colors duration-500 hover:text-accent">{r.title}</Link></li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
        </div>
      </article>
      <Cta />
    </>
  );
}
