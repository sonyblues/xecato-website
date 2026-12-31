import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Cta from "@/components/Cta";
import Reveal from "@/components/Reveal";
import { PageHeader } from "@/components/Section";
import { insights } from "@/content/insights";

export const metadata: Metadata = {
  title: { absolute: "Lighting Insights: Guides for the UAE & GCC | XECATO" },
  description: "Practical guides on façade approvals, colour temperature, solar street lighting, LED retrofit payback and lighting controls, written by XECATO's lighting team in Dubai.",
  alternates: { canonical: "/insights" },
};

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function InsightsPage() {
  return (
    <>
      <PageHeader label="Insights" headline="What we have learned, written down." lead="Short, practical guides on the decisions that shape a lighting project in the Gulf: approvals, specifications, controls and cost." image="/images/project-06.jpg" imageAlt="Interior lit with warm linear light" crumbs={[{ name: "Insights", href: "/insights" }]} />
      <div className="mx-auto max-w-[1920px] px-6 pb-24 pt-16 md:pt-24 md:px-10 lg:px-14 xl:px-20 md:pb-32">
        <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {insights.map((a, i) => (
            <Reveal as="li" key={a.slug} delay={(i % 3) * 0.1}>
              <Link href={`/insights/${a.slug}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden bg-bg-elevated">
                  <Image src={a.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover opacity-80 transition-transform duration-[1600ms] group-hover:scale-[1.04]" />
                </div>
                <p className="label mt-5 text-fg-faint">{fmt(a.date)} · {a.readMinutes} min read</p>
                <h2 className="mt-3 font-display text-xl font-600 text-fg transition-colors duration-500 group-hover:text-accent md:text-2xl">{a.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-fg-muted">{a.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
      <Cta />
    </>
  );
}
