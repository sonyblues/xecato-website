import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import type { SeoPage } from "@/content/types";

type Group = { title: string; slugs: string[] };

const anchor = (t: string) => t.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/**
 * Numbered full-width rows, one per page: image on the start side, number, title, intro,
 * a spec chip and two links. With `groups` the rows are split under group headings with a jump list.
 */
export default function ServiceRows({ pages, base, groups, intro }: { pages: SeoPage[]; base: string; groups?: Group[]; intro?: { label: string; headline: string } }) {
  const bySlug = (slug: string) => pages.find((p) => p.slug === slug);
  const sections = groups
    ? groups.map((g) => ({ title: g.title, id: anchor(g.title), pages: g.slugs.map(bySlug).filter((p): p is SeoPage => !!p) }))
    : [{ title: null, id: "", pages }];
  const total = sections.reduce((n, s) => n + s.pages.length, 0);
  let counter = 0;
  const numbered = sections.map((s) => ({ ...s, pages: s.pages.map((p) => ({ ...p, n: ++counter })) }));

  return (
    <div className="mx-auto max-w-[1920px] px-6 pb-24 md:px-10 md:pb-32 lg:px-14 xl:px-20">
      {intro && (
        <Reveal className="pt-20 md:pt-28">
          <p className="label">{intro.label}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-700 leading-[1.1] tracking-[-0.01em] text-fg md:text-5xl">{intro.headline}</h2>
        </Reveal>
      )}
      {groups && (
        <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          {numbered.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="font-display text-xs tracking-[0.2em] text-fg-muted uppercase transition-colors duration-500 hover:text-accent">
              {s.title}
              <span className="ms-2 text-fg-faint">{s.pages.length}</span>
            </a>
          ))}
        </Reveal>
      )}
      {numbered.map((s) => (
        <div key={s.id || "all"} id={s.id || undefined} className="scroll-mt-24">
          {s.title && (
            <Reveal className="pt-20 pb-6 md:pt-24">
              <p className="label text-fg-faint">{s.title}</p>
            </Reveal>
          )}
          <ol className={s.title ? "" : "mt-14 md:mt-20"}>
            {s.pages.map((p) => (
              <Reveal as="li" key={p.slug} className="grid gap-8 border-t border-hairline py-10 md:grid-cols-12 md:items-center md:py-14 lg:gap-12">
                <Link href={`${base}/${p.slug}`} className="group relative block aspect-[16/10] overflow-hidden bg-bg-elevated md:col-span-5">
                  <Image src={p.image} alt="" fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover opacity-85 transition-transform duration-[1600ms] group-hover:scale-[1.04]" />
                </Link>
                <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
                  <p className="font-display text-sm text-accent">
                    {String(p.n).padStart(2, "0")} <span className="text-fg-faint">/ {String(total).padStart(2, "0")}</span>
                  </p>
                  <h3 className="mt-4 font-display text-2xl font-700 leading-[1.1] text-fg md:text-4xl">
                    <Link href={`${base}/${p.slug}`} className="transition-colors duration-500 hover:text-accent">{p.title}</Link>
                  </h3>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-fg-muted">{p.intro}</p>
                  {p.specs?.[0] && (
                    <span className="mt-5 inline-block border border-hairline px-3 py-1.5 font-display text-[11px] tracking-[0.16em] text-fg-muted uppercase">{p.specs[0]}</span>
                  )}
                  <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                    <Link href={`${base}/${p.slug}`} className="btn-primary">Explore</Link>
                    <Link href="/contact" className="group inline-flex items-center gap-3 font-display text-xs tracking-[0.2em] text-fg-muted uppercase transition-colors duration-500 hover:text-accent">
                      Tell us about your project
                      <span aria-hidden className="line-logo h-px w-6 transition-all duration-500 group-hover:w-10" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
