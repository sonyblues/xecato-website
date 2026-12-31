import Image from "next/image";
import Reveal, { LightReveal } from "../Reveal";
import { ArrowLink } from "../Section";
import { site } from "@/content/site";

/** Full-bleed featured project with the caption sitting on the image. */
export default function FeaturedProject() {
  const { featured } = site.home;
  return (
    <section className="relative">
      <LightReveal className="relative h-[70svh] min-h-[460px] w-full overflow-hidden bg-bg-elevated">
        <Image src={featured.image} alt={featured.name} fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,14,15,0.95),rgba(14,14,15,0.2)_55%,rgba(14,14,15,0.1))]" />
        {featured.placeholder && (
          <span className="absolute end-6 top-6 border border-fg/20 bg-bg/70 px-2 py-1 text-[10px] tracking-[0.2em] text-fg-faint uppercase">
            {site.projects.placeholderNote}
          </span>
        )}
      </LightReveal>
      <div className="absolute inset-x-0 bottom-0">
        <div className="mx-auto grid max-w-[1920px] gap-6 px-6 pb-14 md:grid-cols-12 md:items-end md:px-10 lg:px-14 xl:px-20 md:pb-20">
          <Reveal className="md:col-span-7">
            <p className="label">{featured.label}</p>
            <h2 className="mt-4 font-display text-3xl font-700 leading-[1.1] tracking-[-0.01em] text-fg md:text-5xl">{featured.name}</h2>
            <p className="mt-3 text-sm text-fg-muted">{featured.type}</p>
          </Reveal>
          <Reveal delay={0.15} className="md:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-fg-muted md:text-[15px]">{featured.desc}</p>
            <ArrowLink href={featured.href} className="mt-6">
              View projects
            </ArrowLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
