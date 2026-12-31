import Image from "next/image";
import Link from "next/link";
import Reveal, { LightReveal, Rule } from "../Reveal";
import { ArrowLink } from "../Section";
import { solarGroups, solarBySlug, solarOverview as o } from "@/content/solar";

/** Home-page introduction to the Solar & Renewable Energy division. */
export default function SolarBand() {
  const picks = solarGroups.flatMap((g) => g.slugs.slice(0, 2)).map(solarBySlug).filter(Boolean);
  return (
    <section id="solar" className="scroll-mt-20">
      <div className="mx-auto max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-20">
        <Rule />
        <div className="grid gap-10 py-20 md:grid-cols-12 md:py-28">
          <LightReveal className="relative aspect-[4/3] overflow-hidden bg-bg-elevated md:col-span-6 md:aspect-auto">
            <Image src="/images/solar/hero.jpg" alt="Solar array at sunset" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,14,15,0.7),transparent_50%)]" />
            <p className="label absolute bottom-6 left-6">Also from XECATO</p>
          </LightReveal>
          <div className="md:col-span-6 md:ps-6">
            <Reveal>
              <p className="label">{o.label}</p>
            </Reveal>
            <Reveal as="h2" delay={0.15} className="mt-5 font-display text-3xl font-700 leading-[1.1] tracking-[-0.01em] text-fg md:text-5xl">
              {o.headline}
            </Reveal>
            <Reveal delay={0.25} className="mt-6 max-w-lg text-fg-muted">
              {o.intro}
            </Reveal>
            <Reveal delay={0.35}>
              <ul className="mt-8 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
              {picks.map((s) =>
                s ? (
                  <li key={s.slug}>
                    <Link href={`/solar/${s.slug}`} className="font-display text-sm font-600 text-fg-muted transition-colors duration-500 hover:text-accent">
                      {s.title}
                    </Link>
                  </li>
                ) : null,
              )}
              </ul>
            </Reveal>
            <Reveal delay={0.45} className="mt-10">
              <ArrowLink href="/solar">Explore solar &amp; energy</ArrowLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
