"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { locations } from "@/content/locations";
import { sectors } from "@/content/sectors";
import { solar, solarBySlug, solarGroups } from "@/content/solar";
import { solutionBySlug, solutionGroups } from "@/content/solutions";

type Panel = "solutions" | "solar" | "sectors" | "locations" | null;

const top = [
  { href: "/solutions", label: "Solutions", panel: "solutions" as const },
  { href: "/solar", label: "Solar", panel: "solar" as const },
  { href: "/sectors", label: "Sectors", panel: "sectors" as const },
  { href: "/projects", label: "Projects", panel: null },
  { href: "/insights", label: "Insights", panel: null },
  { href: "/locations", label: "Locations", panel: "locations" as const },
  { href: "/about", label: "About", panel: null },
];

export default function Navbar() {
  const [open, setOpen] = useState(false); // mobile drawer
  const [panel, setPanel] = useState<Panel>(null); // desktop mega menu
  const [accordion, setAccordion] = useState<Panel>(null); // mobile accordion
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPanel(null);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const show = (p: Panel) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setPanel(p);
  };
  const hide = () => {
    closeTimer.current = window.setTimeout(() => setPanel(null), 160);
  };
  const closeAll = () => {
    setPanel(null);
    setOpen(false);
    setAccordion(null);
  };

  const solid = scrolled || open || panel !== null || pathname !== "/";
  const featured = solutionBySlug("facade-lighting");
  const featuredSolar = solarBySlug("solar-pv-engineering");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ${
        solid ? "border-b border-hairline bg-bg/90 backdrop-blur-md" : "border-b border-transparent"
      }`}
      onMouseLeave={hide}
    >
      <nav className="mx-auto flex max-w-[1920px] items-center justify-between px-6 py-5 md:px-10 lg:px-14 xl:px-20">
        <Link href="/" aria-label="XECATO home" onClick={closeAll}>
          <Logo className="h-6 w-auto md:h-7" />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {top.map((l) => {
            const active = pathname === l.href || pathname.startsWith(`${l.href}/`);
            return (
              <li key={l.href} onMouseEnter={() => (l.panel ? show(l.panel) : show(null))}>
                <Link
                  href={l.href}
                  onClick={closeAll}
                  aria-current={active ? "page" : undefined}
                  aria-haspopup={l.panel ? "true" : undefined}
                  aria-expanded={l.panel ? panel === l.panel : undefined}
                  className={`label border-b pb-1 transition-colors duration-500 hover:text-accent ${
                    active || panel === l.panel ? "border-accent text-fg" : "border-transparent text-fg-muted"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
          <li onMouseEnter={() => show(null)}>
            <Link href="/contact" onClick={closeAll} className="btn-primary">
              Start a project
            </Link>
          </li>
        </ul>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`h-px w-6 bg-fg transition-transform duration-500 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`h-px w-6 bg-fg transition-transform duration-500 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* Desktop mega menu */}
      <div
        className={`hidden border-t border-hairline bg-bg/95 backdrop-blur-md transition-all duration-500 lg:block ${
          panel ? "visible max-h-[70vh] opacity-100" : "invisible max-h-0 overflow-hidden opacity-0"
        }`}
        onMouseEnter={() => panel && show(panel)}
      >
        <div className="mx-auto max-w-[1920px] px-6 py-10 md:px-10 lg:px-14 xl:px-20">
          {panel === "solutions" && (
            <div className="grid gap-10 lg:grid-cols-12">
              {solutionGroups.map((g) => (
                <div key={g.title} className="lg:col-span-2">
                  <p className="label text-fg-faint">{g.title}</p>
                  <ul className="mt-4 grid gap-2">
                    {g.slugs.map((slug) => {
                      const s = solutionBySlug(slug);
                      return s ? (
                        <li key={slug}>
                          <Link href={`/solutions/${slug}`} onClick={closeAll} className="block text-sm text-fg-muted transition-colors duration-300 hover:text-fg">
                            {s.title}
                          </Link>
                        </li>
                      ) : null;
                    })}
                  </ul>
                </div>
              ))}
              {featured && (
                <Link href={`/solutions/${featured.slug}`} onClick={closeAll} className="group relative hidden overflow-hidden lg:col-span-4 lg:block">
                  <div className="relative aspect-[4/3]">
                    <Image src={featured.image} alt="" fill sizes="30vw" className="object-cover opacity-80 transition-transform duration-[1600ms] group-hover:scale-[1.04]" />
                    <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,14,15,0.95),rgba(14,14,15,0.1))]" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <p className="label">Featured</p>
                      <p className="mt-2 font-display text-xl font-700 text-fg">{featured.title}</p>
                      <p className="mt-1 text-sm text-fg-muted">{featured.headline}</p>
                    </div>
                  </div>
                </Link>
              )}
            </div>
          )}
          {panel === "solar" && (
            <div className="grid gap-10 lg:grid-cols-12">
              {solarGroups.map((g) => (
                <div key={g.title} className="lg:col-span-3">
                  <p className="label text-fg-faint">{g.title}</p>
                  <ul className="mt-4 grid gap-2">
                    {g.slugs.map((slug) => {
                      const s = solarBySlug(slug);
                      return s ? (
                        <li key={slug}>
                          <Link href={`/solar/${slug}`} onClick={closeAll} className="block text-sm text-fg-muted transition-colors duration-300 hover:text-fg">
                            {s.title}
                          </Link>
                        </li>
                      ) : null;
                    })}
                  </ul>
                </div>
              ))}
              {featuredSolar && (
                <Link href="/solar" onClick={closeAll} className="group relative hidden overflow-hidden lg:col-span-3 lg:block">
                  <div className="relative aspect-[4/3]">
                    <Image src="/images/solar/hero.jpg" alt="" fill sizes="25vw" className="object-cover opacity-80 transition-transform duration-[1600ms] group-hover:scale-[1.04]" />
                    <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,14,15,0.95),rgba(14,14,15,0.1))]" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <p className="label">Solar & renewable energy</p>
                      <p className="mt-2 font-display text-xl font-700 text-fg">Powering practical energy solutions.</p>
                      <p className="mt-1 text-sm text-fg-muted">Generation, storage and integrated power systems.</p>
                    </div>
                  </div>
                </Link>
              )}
            </div>
          )}
          {panel === "sectors" && (
            <div className="grid gap-10 lg:grid-cols-12">
              <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:col-span-8">
                {sectors.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/sectors/${s.slug}`} onClick={closeAll} className="group flex items-baseline justify-between border-b border-hairline py-3">
                      <span className="font-display text-base font-600 text-fg transition-colors duration-300 group-hover:text-accent">{s.title}</span>
                      <span className="line-logo h-px w-6 transition-all duration-500 group-hover:w-10" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="lg:col-span-4">
                <p className="label text-fg-faint">Every kind of building</p>
                <p className="mt-4 font-display text-2xl font-700 text-fg">Lit to its purpose, built for the Gulf.</p>
                <Link href="/sectors" onClick={closeAll} className="btn-primary mt-6 inline-flex">
                  All sectors
                </Link>
              </div>
            </div>
          )}
          {panel === "locations" && (
            <div className="grid gap-10 lg:grid-cols-12">
              <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:col-span-8">
                {locations.map((l) => (
                  <li key={l.slug}>
                    <Link href={`/locations/${l.slug}`} onClick={closeAll} className="group flex items-baseline justify-between border-b border-hairline py-3">
                      <span className="font-display text-base font-600 text-fg transition-colors duration-300 group-hover:text-accent">{l.title}</span>
                      <span className="text-xs text-fg-faint">{l.label.split(", ")[1]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="lg:col-span-4">
                <p className="label text-fg-faint">Head office</p>
                <p className="mt-4 font-display text-2xl font-700 text-fg">Dubai Media City, UAE.</p>
                <p className="mt-2 text-sm text-fg-muted">Site teams across the Emirates; design and supply across the GCC.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="max-h-[calc(100svh-72px)] overflow-y-auto border-t border-hairline bg-bg lg:hidden">
          <ul className="flex flex-col px-6 py-2">
            {top.map((l) => (
              <li key={l.href} className="border-b border-hairline">
                <div className="flex items-center justify-between">
                  <Link href={l.href} onClick={closeAll} className="block py-4 font-display text-lg font-700 text-fg">
                    {l.label}
                  </Link>
                  {l.panel && (
                    <button
                      type="button"
                      aria-label={`Show ${l.label}`}
                      aria-expanded={accordion === l.panel}
                      onClick={() => setAccordion((a) => (a === l.panel ? null : l.panel))}
                      className="flex h-10 w-10 items-center justify-center text-accent"
                    >
                      <span className={`inline-block transition-transform duration-300 ${accordion === l.panel ? "rotate-45" : ""}`}>+</span>
                    </button>
                  )}
                </div>
                {l.panel && accordion === l.panel && (
                  <ul className="grid gap-2 pb-4 ps-1">
                    {(l.panel === "solutions"
                      ? solutionGroups.flatMap((g) => g.slugs.map((slug) => ({ href: `/solutions/${slug}`, label: solutionBySlug(slug)?.title ?? slug })))
                      : l.panel === "solar"
                        ? solar.map((s) => ({ href: `/solar/${s.slug}`, label: s.title }))
                        : l.panel === "sectors"
                          ? sectors.map((s) => ({ href: `/sectors/${s.slug}`, label: s.title }))
                        : locations.map((x) => ({ href: `/locations/${x.slug}`, label: x.title }))
                    ).map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} onClick={closeAll} className="block py-1.5 text-sm text-fg-muted">
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="py-5">
              <Link href="/contact" onClick={closeAll} className="btn-primary inline-flex">
                Start a project
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
