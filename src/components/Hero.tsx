"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLink } from "./Section";
import { site } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();
  const { hero, home } = site;
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.4, delay, ease },
  });

  return (
    <section id="top" className="relative overflow-hidden bg-bg">
      <div className="relative flex min-h-svh items-end">
        {/* The building, revealed slowly out of black: looping video when supplied, otherwise the still */}
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.6, ease }}
        >
          {hero.video ? (
            <video
              src={hero.video}
              poster={hero.image.src}
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover"
            />
          ) : (
            <Image src={hero.image.src} alt={hero.image.alt} fill priority sizes="100vw" className="object-cover object-[60%_center]" />
          )}
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,14,15,0.96)_0%,rgba(14,14,15,0.55)_40%,rgba(14,14,15,0.15)_70%,rgba(14,14,15,0.4)_100%)]" />
        <div className="absolute inset-y-0 start-0 w-1/2 bg-[linear-gradient(to_right,rgba(14,14,15,0.7),transparent)] rtl:bg-[linear-gradient(to_left,rgba(14,14,15,0.7),transparent)]" />

        <div className="relative mx-auto w-full max-w-[1920px] px-6 pb-20 pt-40 md:px-10 lg:px-14 xl:px-20 md:pb-28">
          <motion.p {...fade(0.9)} className="label mb-6">
            {hero.label}
          </motion.p>
          <motion.h1
            {...fade(1.1)}
            className="max-w-4xl font-display text-[2.6rem] font-700 leading-[1.05] tracking-[-0.01em] text-fg sm:text-6xl md:text-7xl"
          >
            We shape how architecture is <em className="font-serif-italic text-logo">seen</em> after dark.
          </motion.h1>
          <motion.div {...fade(1.4)} className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-base leading-relaxed text-fg-muted md:text-lg">{hero.sub}</p>
            <div className="flex flex-wrap items-center gap-6">
              <Link href="/contact" className="btn-primary">Start a project</Link>
              <ArrowLink href="/projects">{hero.cta}</ArrowLink>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Three disciplines strip under the hero, like a lit index of what we do */}
      <motion.ul
        {...fade(1.8)}
        className="relative grid border-t border-hairline sm:grid-cols-3"
      >
        {home.categories.map((c, i) => (
          <li key={c.title} className={`group relative h-28 overflow-hidden md:h-36 ${i < 2 ? "border-b border-hairline sm:border-b-0 sm:border-e" : ""}`}>
            <Image src={c.image} alt="" fill sizes="33vw" className="object-cover opacity-40 transition-all duration-[1400ms] group-hover:scale-105 group-hover:opacity-60" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(14,14,15,0.9),rgba(14,14,15,0.4))]" />
            <Link href={c.href} className="absolute inset-0 flex items-center justify-between px-6 md:px-10 lg:px-14 xl:px-20">
              <span>
                <span className="block font-display text-xl font-600 text-fg md:text-2xl">{c.title}</span>
                <span className="mt-1 block text-xs text-fg-muted md:text-sm">{c.desc}</span>
              </span>
              <span aria-hidden className="line-logo h-px w-8 transition-all duration-500 group-hover:w-14" />
            </Link>
          </li>
        ))}
      </motion.ul>
    </section>
  );
}
