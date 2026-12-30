"use client";

import Image from "next/image";
import Link from "next/link";
import type { MouseEvent } from "react";
import Reveal from "../Reveal";
import { Section } from "../Section";
import { site } from "@/content/site";

function trackGlow(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
  e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
}

/** "What are you lighting?" — nine solution cards with a spec chip each. */
export default function SolutionsGrid() {
  const { grid } = site.home;
  return (
    <Section id="solutions" label={grid.label} headline={grid.headline} aside={grid.sub} more={grid.more}>
      <ul className="grid gap-5 pb-24 sm:grid-cols-2 md:pb-32 lg:grid-cols-3">
        {grid.items.map((s, i) => (
          <Reveal as="li" key={s.title} delay={(i % 3) * 0.1}>
            <Link href={s.href} onMouseMove={trackGlow} className="glow-card group relative block aspect-[4/5] overflow-hidden bg-bg-elevated">
              <Image
                src={s.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover opacity-70 transition-all duration-[1600ms] ease-out group-hover:scale-[1.04] group-hover:opacity-90"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,14,15,0.95)_0%,rgba(14,14,15,0.45)_45%,rgba(14,14,15,0.15)_100%)]" />
              <span className="absolute start-5 top-5 border border-fg/15 bg-bg/60 px-2.5 py-1 font-display text-[10px] tracking-[0.18em] text-fg-muted uppercase">
                {s.chip}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-xl font-600 text-fg md:text-2xl">{s.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-fg-muted">{s.desc}</p>
                <span className="mt-4 inline-flex items-center gap-3 font-display text-xs tracking-[0.2em] text-accent uppercase">
                  Explore
                  <span aria-hidden className="line-logo h-px w-6 transition-all duration-500 group-hover:w-10" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
