import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import type { SeoPage } from "@/content/types";

/** Hairline grid of cards used by the Solutions, Sectors and Locations hub pages. */
export default function PageIndex({ pages, base, withImages = true }: { pages: SeoPage[]; base: string; withImages?: boolean }) {
  return (
    <div className="mx-auto max-w-[1920px] px-6 pb-24 md:px-10 lg:px-14 xl:px-20 md:pb-32">
      <ul className="grid border-s border-t border-hairline sm:grid-cols-2 lg:grid-cols-3">
        {pages.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={(i % 3) * 0.08} className="card-glow border-b border-e border-hairline">
            <Link href={`${base}/${p.slug}`} className="group flex h-full flex-col p-7 transition-colors duration-700 hover:bg-bg-elevated md:p-9">
              {withImages && (
                <div className="relative mb-6 aspect-[16/10] overflow-hidden bg-bg-elevated">
                  <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover opacity-80 transition-transform duration-[1600ms] group-hover:scale-[1.04]" />
                </div>
              )}
              <h2 className="font-display text-xl font-600 text-fg transition-colors duration-500 group-hover:text-accent md:text-2xl">{p.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">{p.intro.length > 150 ? p.intro.slice(0, 147).trimEnd() + "…" : p.intro}</p>
              <span className="mt-auto inline-flex items-center gap-3 pt-6 font-display text-xs tracking-[0.2em] text-accent uppercase">
                Explore
                <span aria-hidden className="line-logo h-px w-6 transition-all duration-500 group-hover:w-10" />
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
