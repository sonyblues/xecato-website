import Image from "next/image";
import Link from "next/link";
import Cta from "./Cta";
import Reveal, { Rule } from "./Reveal";
import { PageHeader, type Crumb } from "./Section";
import { sectorBySlug } from "@/content/sectors";
import { solarBySlug } from "@/content/solar";
import { solutionBySlug } from "@/content/solutions";
import type { SeoPage } from "@/content/types";

export const SITE_URL = "https://xecato.com";

/** One template for solution, solar, sector and location pages: hero, body with specification card, benefits, FAQ, related pages, schema. */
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
  const relatedLabel = kind === "solar" ? "Other solar solutions" : "Related solutions";
  const relatedAll = kind === "solar" ? { href: "/solar", label: "All solar solutions" } : { href: "/solutions", label: "All solutions" };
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

      <PageHeader label={page.label} headline={page.headline} lead={page.intro} image={page.image} imageAlt={page.title} crumbs={crumbs} />

      {/* Body beside a sticky specification card */}
      <section className="mx-auto max-w-[1920px] px-6 pt-16 md:px-10 md:pt-24 lg:px-14 xl:px-20">
        <div className="grid gap-12 pb-20 md:grid-cols-12 md:pb-28 lg:gap-16">
          <div className="md:col-span-7">
            {page.body.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 0.08} className="mb-6 max-w-2xl text-base leading-relaxed text-fg-muted md:text-lg">
                {p}
              </Reveal>
            ))}
            {page.benefits && (
              <Reveal delay={0.2} className="mt-12">
                <p className="label">What this covers</p>
                <ul className="mt-6 grid gap-6 sm:grid-cols-3">
                  {page.benefits.map((b) => (
                    <li key={b.title} className="border-t border-accent pt-4">
                      <h2 className="font-display text-base font-600 text-fg">{b.title}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-fg-muted">{b.desc}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
          <aside className="md:col-span-5 lg:col-span-4 lg:col-start-9">
            <Reveal delay={0.15} className="card-glow sticky top-28 border border-hairline bg-bg-elevated p-7 md:p-9">
              <p className="label text-fg-faint">Typical specification</p>
              {page.specs?.[0] && <p className="mt-4 font-display text-2xl font-700 text-fg md:text-3xl">{page.specs[0]}</p>}
              {page.specs && page.specs.length > 1 && (
                <ul className="mt-6 grid gap-3">
                  {page.specs.slice(1).map((s) => (
                    <li key={s} className="flex items-baseline gap-3 border-t border-hairline pt-3 text-sm text-fg-muted">
                      <span aria-hidden className="line-logo mt-2 h-px w-4 shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              )}
              {sectors.length > 0 && (
                <>
                  <p className="label mt-8 text-fg-faint">Sectors we serve</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {sectors.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/sectors/${s.slug}`} className="inline-block border border-hairline px-3 py-1.5 text-xs text-fg-muted transition-colors duration-500 hover:border-accent hover:text-accent">
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <Link href="/contact" className="btn-primary mt-8 inline-flex">Request a quote</Link>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Questions, in a narrow reading column */}
      <section className="mx-auto max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-20">
        <Rule />
        <div className="mx-auto max-w-[880px] py-16 md:py-24">
          <Reveal>
            <p className="label">Questions</p>
            <h2 className="mt-4 font-display text-2xl font-700 text-fg md:text-4xl">{page.title}: common questions</h2>
          </Reveal>
          <div className="mt-10">
            {page.faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.06}>
                <details className="group border-b border-hairline first:border-t">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-base font-600 text-fg transition-colors duration-500 hover:text-accent md:text-lg [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden className="shrink-0 text-accent transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="max-w-2xl pb-6 text-sm leading-relaxed text-fg-muted md:text-[15px]">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related pages as an image strip on an elevated band */}
      {related.length > 0 && (
        <section className="bg-bg-elevated">
          <div className="mx-auto max-w-[1920px] px-6 py-20 md:px-10 md:py-28 lg:px-14 xl:px-20">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="label">Also from XECATO</p>
                <h2 className="mt-4 font-display text-2xl font-700 text-fg md:text-4xl">{relatedLabel}</h2>
              </div>
              <Link href={relatedAll.href} className="group inline-flex items-center gap-3 font-display text-xs tracking-[0.2em] text-fg-muted uppercase transition-colors duration-500 hover:text-accent">
                {relatedAll.label}
                <span aria-hidden className="line-logo h-px w-6 transition-all duration-500 group-hover:w-10" />
              </Link>
            </Reveal>
            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.slice(0, 3).map((r, i) => (
                <Reveal as="li" key={r.slug} delay={i * 0.1}>
                  <Link href={`${relatedBase}/${r.slug}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden bg-bg">
                      <Image src={r.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover opacity-85 transition-transform duration-[1600ms] group-hover:scale-[1.04]" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-600 text-fg transition-colors duration-500 group-hover:text-accent">{r.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-fg-muted">{r.intro.length > 140 ? r.intro.slice(0, 137).trimEnd() + "…" : r.intro}</p>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}
      <div className="pt-24 md:pt-32">
        <Cta />
      </div>
    </>
  );
}
