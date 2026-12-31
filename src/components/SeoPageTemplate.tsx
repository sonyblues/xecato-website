import Image from "next/image";
import Link from "next/link";
import Cta from "./Cta";
import Reveal, { LightReveal, Rule } from "./Reveal";
import { ArrowLink, PageHeader } from "./Section";
import { sectorBySlug } from "@/content/sectors";
import { solarBySlug } from "@/content/solar";
import { solutionBySlug } from "@/content/solutions";
import type { SeoPage } from "@/content/types";

export const SITE_URL = "https://xecato.com";

type Crumb = { name: string; href: string };

/** One template for solution, sector and location pages: header, body, specs, benefits, FAQ, related links, schema. */
export default function SeoPageTemplate({
  page,
  crumbs,
  kind,
}: {
  page: SeoPage;
  crumbs: Crumb[];
  kind: "solution" | "sector" | "location" | "solar";
}) {
  const relatedBase = kind === "solar" ? "/solar" : "/solutions";
  const related = (page.related ?? []).map(kind === "solar" ? solarBySlug : solutionBySlug).filter((s): s is SeoPage => !!s);
  const sectors = (page.sectors ?? []).map(sectorBySlug).filter((s): s is SeoPage => !!s);
  const url = `${SITE_URL}${crumbs[crumbs.length - 1].href}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [{ name: "Home", href: "/" }, ...crumbs].map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: `${SITE_URL}${c.href}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    kind === "solution" || kind === "solar"
      ? {
          "@context": "https://schema.org",
          "@type": "Service",
          name: page.title,
          serviceType: page.title,
          description: page.metaDescription,
          url,
          areaServed: ["United Arab Emirates", "Saudi Arabia", "Qatar", "Bahrain", "Oman"],
          provider: { "@type": "Organization", name: "XECATO LLC", url: SITE_URL },
        }
      : null,
  ].filter(Boolean);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <nav aria-label="Breadcrumb" className="mx-auto max-w-[1280px] px-6 pt-28 md:px-10 md:pt-32">
        <ol className="flex flex-wrap gap-2 text-[11px] tracking-[0.2em] text-fg-faint uppercase">
          <li><Link href="/" className="hover:text-accent">Home</Link></li>
          {crumbs.map((c, i) => (
            <li key={c.href} className="flex gap-2">
              <span aria-hidden>/</span>
              {i === crumbs.length - 1 ? <span className="text-fg-muted">{c.name}</span> : <Link href={c.href} className="hover:text-accent">{c.name}</Link>}
            </li>
          ))}
        </ol>
      </nav>

      <div className="[&>header]:pt-8 md:[&>header]:pt-10">
        <PageHeader label={page.label} headline={page.headline} lead={page.intro} />
      </div>

      <section className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid gap-12 pb-20 md:grid-cols-12 md:pb-28">
          <div className="md:col-span-7">
            {page.body.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 0.08} className="mb-5 max-w-xl text-base leading-relaxed text-fg-muted md:text-[17px]">
                {p}
              </Reveal>
            ))}
            {page.specs && (
              <Reveal delay={0.3} className="mt-8 flex flex-wrap gap-2">
                {page.specs.map((s) => (
                  <span key={s} className="border border-hairline px-3 py-1.5 font-display text-[11px] tracking-[0.16em] text-fg-muted uppercase">
                    {s}
                  </span>
                ))}
              </Reveal>
            )}
            <Reveal delay={0.4} className="mt-10">
              <ArrowLink href="/contact">Tell us about your project</ArrowLink>
            </Reveal>
          </div>
          <LightReveal delay={0.2} className="relative aspect-[4/5] overflow-hidden bg-bg-elevated md:col-span-4 md:col-start-9">
            <Image src={page.image} alt={page.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
          </LightReveal>
        </div>

        {page.benefits && (
          <>
            <Rule />
            <ul className="grid gap-8 py-16 md:grid-cols-3 md:py-20">
              {page.benefits.map((b, i) => (
                <Reveal as="li" key={b.title} delay={i * 0.1} className="border-t border-accent pt-5">
                  <h2 className="font-display text-xl font-600 text-fg">{b.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-fg-muted">{b.desc}</p>
                </Reveal>
              ))}
            </ul>
          </>
        )}

        <Rule />
        <div className="grid gap-8 py-16 md:grid-cols-12 md:py-20">
          <Reveal className="md:col-span-4">
            <p className="label">Questions</p>
            <h2 className="mt-4 font-display text-2xl font-700 text-fg md:text-3xl">Frequently asked</h2>
          </Reveal>
          <dl className="md:col-span-8">
            {page.faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.08} className="border-b border-hairline py-6 first:border-t">
                <dt className="font-display text-lg font-600 text-fg">{f.q}</dt>
                <dd className="mt-3 max-w-2xl text-sm leading-relaxed text-fg-muted md:text-[15px]">{f.a}</dd>
              </Reveal>
            ))}
          </dl>
        </div>

        {(related.length > 0 || sectors.length > 0) && (
          <>
            <Rule />
            <div className="grid gap-10 py-16 md:grid-cols-12 md:py-20">
              {related.length > 0 && (
                <Reveal className="md:col-span-6">
                  <p className="label">Related solutions</p>
                  <ul className="mt-5 grid gap-2.5">
                    {related.map((r) => (
                      <li key={r.slug}>
                        <Link href={`${relatedBase}/${r.slug}`} className="font-display text-base text-fg-muted transition-colors duration-500 hover:text-accent">
                          {r.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
              {sectors.length > 0 && (
                <Reveal delay={0.1} className="md:col-span-6">
                  <p className="label">Sectors we serve</p>
                  <ul className="mt-5 grid gap-2.5">
                    {sectors.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/sectors/${s.slug}`} className="font-display text-base text-fg-muted transition-colors duration-500 hover:text-accent">
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
            </div>
          </>
        )}
      </section>
      <Cta />
    </>
  );
}
