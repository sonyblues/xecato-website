"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import Reveal, { Rule } from "../Reveal";
import { ArrowLink } from "../Section";
import { site } from "@/content/site";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const start = performance.now();
    let frame = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1800);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, value]);
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {suffix}
    </span>
  );
}

export default function WhoWeAre() {
  const { who } = site.home;
  return (
    <section id="who" className="mx-auto max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-20">
      <div className="grid gap-10 py-20 md:grid-cols-12 md:py-28">
        <Reveal className="md:col-span-4">
          <p className="label">{who.label}</p>
        </Reveal>
        <div className="md:col-span-8">
          <Reveal as="h2" delay={0.15} className="font-display text-3xl font-700 leading-[1.1] tracking-[-0.01em] text-fg md:text-5xl">
            {who.headline}
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {who.body.map((p, i) => (
              <Reveal as="p" key={i} delay={0.25 + i * 0.1} className="text-sm leading-relaxed text-fg-muted md:text-[15px]">
                {p}
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.45} className="mt-8">
            <ArrowLink href="/about">About XECATO</ArrowLink>
          </Reveal>
        </div>
      </div>
      <Rule />
      <ul className="grid sm:grid-cols-3">
        {who.stats.map((s, i) => (
          <Reveal
            as="li"
            key={s.label}
            delay={i * 0.12}
            className={`py-10 md:py-12 ${i < 2 ? "border-b border-hairline sm:border-b-0 sm:border-e sm:pe-8" : ""} ${i > 0 ? "sm:ps-8" : ""}`}
          >
            <p className="text-logo font-display text-5xl font-700 leading-none tracking-[-0.02em] md:text-6xl">
              <Counter value={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-4 font-display text-base text-fg">{s.label}</p>
            <p className="mt-1 text-sm text-fg-muted">{s.note}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
