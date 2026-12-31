import Link from "next/link";
import Reveal from "./Reveal";

export type Starter = { situation: string; links: { label: string; href: string }[] };

/** Elevated band that maps common situations to the pages that answer them. */
export default function WhereToStart({
  label = "Where to start",
  headline = "Which one do you need?",
  sub = "Most projects need more than one. Find your situation and start there; we will tell you what else it needs, and what it does not.",
  items,
}: {
  label?: string;
  headline?: string;
  sub?: string;
  items: Starter[];
}) {
  return (
    <section className="bg-bg-elevated">
      <div className="mx-auto max-w-[1920px] px-6 py-20 md:px-10 md:py-28 lg:px-14 xl:px-20">
        <div className="grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="label">{label}</p>
            <h2 className="mt-4 font-display text-3xl font-700 leading-[1.1] tracking-[-0.01em] text-fg md:text-5xl">{headline}</h2>
            <p className="mt-6 max-w-sm text-fg-muted">{sub}</p>
          </Reveal>
          <ul className="grid gap-x-10 sm:grid-cols-2 md:col-span-8">
            {items.map((it, i) => (
              <Reveal as="li" key={it.situation} delay={(i % 2) * 0.08} className="border-t border-hairline py-6">
                <p className="font-display text-lg font-600 text-fg">{it.situation}</p>
                <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                  {it.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="group inline-flex items-center gap-2 text-sm text-accent transition-colors duration-500 hover:text-fg">
                        {l.label}
                        <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
