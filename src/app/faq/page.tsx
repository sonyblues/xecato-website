import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";
import Reveal, { Rule } from "@/components/Reveal";
import { PageHeader } from "@/components/Section";
import { solar } from "@/content/solar";
import { solutions } from "@/content/solutions";

export const metadata: Metadata = {
  title: "Lighting FAQ",
  description: "Answers to the questions we are asked most about architectural, façade, landscape and smart lighting and solar energy systems in the UAE: standards, approvals, costs, lead times and maintenance.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const groups = [
    ...solutions.map((s) => ({ title: s.title, slug: s.slug, href: `/solutions/${s.slug}`, faqs: s.faqs })),
    ...solar.map((s) => ({ title: s.title, slug: s.slug, href: `/solar/${s.slug}`, faqs: s.faqs })),
  ];
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((g) => g.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHeader label="FAQ" headline="The questions we are asked most." lead="Grouped by solution. If yours is not here, send it to us and we will answer it the same day." image="/images/project-07.jpg" imageAlt="Landscape lighting along a garden path" crumbs={[{ name: "FAQ", href: "/faq" }]} />
      <div className="mx-auto max-w-[1920px] px-6 pb-24 pt-8 md:pt-12 md:px-10 lg:px-14 xl:px-20 md:pb-32">
        {groups.map((g) => (
          <div key={g.slug} id={g.slug} className="scroll-mt-28">
            <Rule />
            <div className="grid gap-6 py-12 md:grid-cols-12 md:py-14">
              <Reveal className="md:col-span-4">
                <Link href={g.href} className="font-display text-xl font-600 text-fg transition-colors duration-500 hover:text-accent md:text-2xl">{g.title}</Link>
              </Reveal>
              <dl className="md:col-span-8">
                {g.faqs.map((f, i) => (
                  <Reveal key={f.q} delay={i * 0.06} className="border-b border-hairline py-5 first:border-t">
                    <dt className="font-display text-base font-600 text-fg md:text-lg">{f.q}</dt>
                    <dd className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-muted md:text-[15px]">{f.a}</dd>
                  </Reveal>
                ))}
              </dl>
            </div>
          </div>
        ))}
      </div>
      <Cta />
    </>
  );
}
