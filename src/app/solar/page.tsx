import type { Metadata } from "next";
import Image from "next/image";
import Cta from "@/components/Cta";
import ServiceRows from "@/components/ServiceRows";
import WhereToStart from "@/components/WhereToStart";
import Reveal, { LightReveal, Rule } from "@/components/Reveal";
import { ArrowLink, PageHeader } from "@/components/Section";
import { SITE_URL } from "@/components/SeoPageTemplate";
import { solar, solarBySlug, solarGroups, solarOverview as o } from "@/content/solar";

export const metadata: Metadata = {
  title: { absolute: o.metaTitle },
  description: o.metaDescription,
  alternates: { canonical: "/solar" },
  openGraph: { title: o.metaTitle, description: o.metaDescription, images: ["/images/solar/hero.jpg"] },
};

export default function SolarPage() {
  const starters = o.starters.map((s) => ({
    situation: s.situation,
    links: s.slugs.map(solarBySlug).filter((p) => !!p).map((p) => ({ label: p.title, href: `/solar/${p.slug}` })),
  }));
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Solar & Renewable Energy", item: `${SITE_URL}/solar` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Solar & Renewable Energy Solutions",
      serviceType: "Solar and renewable energy engineering",
      description: o.metaDescription,
      url: `${SITE_URL}/solar`,
      areaServed: ["United Arab Emirates", "Saudi Arabia", "Qatar", "Bahrain", "Oman"],
      provider: { "@type": "Organization", name: "XECATO LLC", url: SITE_URL },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Solar & renewable energy solutions",
        itemListElement: solar.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, url: `${SITE_URL}/solar/${s.slug}` } })),
      },
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHeader label={o.label} headline={o.headline} lead={o.intro} image="/images/solar/hero.jpg" imageAlt="Utility-scale solar array at sunset" crumbs={[{ name: "Solar & Renewable Energy", href: "/solar" }]} />

      {/* Overview: three pillars beside the cover visual */}
      <section className="mx-auto max-w-[1920px] px-6 pt-16 md:px-10 md:pt-24 lg:px-14 xl:px-20">
        <div className="grid gap-12 pb-20 md:grid-cols-12 md:pb-28">
          <ul className="grid content-start gap-8 md:col-span-6">
            {o.pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.1} className="border-t border-accent pt-5">
                <h2 className="font-display text-xl font-600 text-fg">{p.title}</h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-fg-muted md:text-[15px]">{p.desc}</p>
              </Reveal>
            ))}
            <Reveal delay={0.4}>
              <a href={o.brochure.href} download className="group inline-flex items-center gap-4 border-b border-accent pb-2 font-display text-sm tracking-[0.22em] text-fg uppercase transition-colors duration-500 hover:text-accent">
                {o.brochure.label}
                <span aria-hidden className="line-logo h-px w-8 transition-all duration-500 group-hover:w-12" />
              </a>
              <p className="mt-2 text-xs text-fg-faint">{o.brochure.note}</p>
            </Reveal>
          </ul>
          <LightReveal delay={0.2} className="relative aspect-[4/3] overflow-hidden bg-bg-elevated md:col-span-6">
            <Image src="/images/solar/hero.jpg" alt="Utility-scale solar array at sunset" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" priority />
          </LightReveal>
        </div>

        {/* Technical capabilities */}
        <Rule />
        <div className="grid gap-8 py-16 md:grid-cols-12 md:py-20">
          <Reveal className="md:col-span-4">
            <p className="label">{o.capabilities.label}</p>
            <h2 className="mt-4 font-display text-2xl font-700 text-fg md:text-3xl">{o.capabilities.headline}</h2>
            <p className="mt-4 max-w-sm text-sm text-fg-muted">{o.capabilities.sub}</p>
          </Reveal>
          <ul className="grid gap-5 md:col-span-8 md:grid-cols-3">
            {o.capabilities.items.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 0.1} className="card-glow border border-hairline p-7">
                <h3 className="font-display text-lg font-600 text-fg">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-muted">{c.desc}</p>
              </Reveal>
            ))}
          </ul>
        </div>
        <Rule />
      </section>

      {/* Solutions portfolio */}
      <ServiceRows pages={solar} base="/solar" groups={solarGroups} intro={{ label: "Solutions portfolio", headline: "Eleven ways to put the sun to work." }} />
      <WhereToStart items={starters} />

      {/* Delivery methodology */}
      <section className="mx-auto max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-20">
        <Rule />
        <div className="grid gap-8 py-16 md:grid-cols-12 md:py-20">
          <Reveal className="md:col-span-4">
            <p className="label">{o.process.label}</p>
            <h2 className="mt-4 font-display text-2xl font-700 text-fg md:text-3xl">{o.process.headline}</h2>
            <p className="mt-4 max-w-sm text-sm text-fg-muted">{o.process.sub}</p>
          </Reveal>
          <ol className="grid gap-5 sm:grid-cols-2 md:col-span-8 lg:grid-cols-3">
            {o.process.steps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 0.08} className="card-glow border border-hairline p-6">
                <p className="font-display text-sm text-accent">{s.n}</p>
                <h3 className="mt-6 font-display text-lg font-600 text-fg">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-muted">{s.desc}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Closing band */}
        <Rule />
        <div className="grid items-center gap-10 py-16 md:grid-cols-12 md:py-20">
          <Reveal className="md:col-span-5">
            <h2 className="font-display text-3xl font-700 leading-[1.1] text-fg md:text-4xl">{o.closing.headline}</h2>
            <div className="mt-8">
              <ArrowLink href="/contact">Start a project</ArrowLink>
            </div>
            <p className="mt-10 max-w-sm text-xs leading-relaxed text-fg-faint">{o.disclaimer}</p>
          </Reveal>
          <LightReveal delay={0.15} className="relative aspect-[16/9] overflow-hidden bg-bg-elevated md:col-span-7">
            <Image src={o.closing.image} alt="" fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
          </LightReveal>
        </div>
      </section>
      <Cta />
    </>
  );
}
