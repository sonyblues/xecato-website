import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Reveal, { Rule } from "./Reveal";

/** Underlined text link with a short brass line that lengthens on hover. */
export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-4 border-b border-accent pb-2 font-display text-sm tracking-[0.22em] text-fg uppercase transition-colors duration-500 hover:text-accent ${className}`}
    >
      {children}
      <span aria-hidden className="line-logo h-px w-8 transition-all duration-500 group-hover:w-12" />
    </Link>
  );
}

/** Common section shell: hairline on top, label, large quiet headline. */
export function Section({
  id,
  label,
  headline,
  children,
  className = "",
  aside,
  more,
}: {
  id: string;
  label: string;
  headline?: string;
  children?: ReactNode;
  className?: string;
  aside?: ReactNode;
  more?: { href: string; label: string };
}) {
  return (
    <section id={id} className={`scroll-mt-20 ${className}`}>
      <div className="mx-auto max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-20">
        <Rule />
        <div className="grid gap-8 py-20 md:grid-cols-12 md:py-28">
          <Reveal className="md:col-span-4">
            <p className="label">{label}</p>
          </Reveal>
          <div className="md:col-span-8">
            {headline && (
              <Reveal as="h2" delay={0.15} className="font-display text-3xl font-700 leading-[1.1] tracking-[-0.01em] text-fg md:text-5xl">
                {headline}
              </Reveal>
            )}
            {aside && <Reveal delay={0.3} className="mt-6 max-w-xl text-fg-muted">{aside}</Reveal>}
            {more && (
              <Reveal delay={0.4} className="mt-8">
                <ArrowLink href={more.href}>{more.label}</ArrowLink>
              </Reveal>
            )}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

export type Crumb = { name: string; href: string };

/** "Home / Section / Page" trail used in page heroes. */
export function Breadcrumb({ crumbs, className = "" }: { crumbs: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap gap-2 text-[11px] tracking-[0.2em] text-fg-faint uppercase">
        <li><Link href="/" className="transition-colors hover:text-accent">Home</Link></li>
        {crumbs.map((c, i) => (
          <li key={c.href} className="flex gap-2">
            <span aria-hidden>/</span>
            {i === crumbs.length - 1 ? <span className="text-fg-muted">{c.name}</span> : <Link href={c.href} className="transition-colors hover:text-accent">{c.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Opening block of an inner page: label, headline and a short lead.
 * With `image` it becomes a full-bleed hero with the text set over the lower edge of the photograph.
 */
export function PageHeader({
  label,
  headline,
  lead,
  image,
  imageAlt = "",
  crumbs,
}: {
  label: string;
  headline: string;
  lead?: string;
  image?: string;
  imageAlt?: string;
  crumbs?: Crumb[];
}) {
  if (image) {
    return (
      <header className="relative flex min-h-[62svh] items-end overflow-hidden bg-bg-elevated md:min-h-[72svh]">
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,14,15,1)_0%,rgba(14,14,15,0.72)_38%,rgba(14,14,15,0.2)_75%,rgba(14,14,15,0.35)_100%)]" />
        <div className="relative mx-auto w-full max-w-[1920px] px-6 pb-12 pt-44 md:px-10 md:pb-16 md:pt-56 lg:px-14 xl:px-20">
          {crumbs && (
            <Reveal>
              <Breadcrumb crumbs={crumbs} />
            </Reveal>
          )}
          <Reveal delay={0.1}>
            <p className={`label ${crumbs ? "mt-8" : ""}`}>{label}</p>
          </Reveal>
          <Reveal as="h1" delay={0.2} className="mt-5 max-w-4xl font-display text-4xl font-700 leading-[1.05] tracking-[-0.01em] text-fg md:text-6xl lg:text-7xl">
            {headline}
          </Reveal>
          {lead && (
            <Reveal as="p" delay={0.3} className="mt-7 max-w-xl text-base leading-relaxed text-fg-muted md:text-lg">
              {lead}
            </Reveal>
          )}
        </div>
      </header>
    );
  }
  return (
    <header className="mx-auto max-w-[1920px] px-6 pb-16 pt-40 md:px-10 md:pb-24 md:pt-48 lg:px-14 xl:px-20">
      {crumbs && (
        <Reveal>
          <Breadcrumb crumbs={crumbs} className="mb-8" />
        </Reveal>
      )}
      <Reveal>
        <p className="label">{label}</p>
      </Reveal>
      <Reveal as="h1" delay={0.15} className="mt-6 max-w-4xl font-display text-4xl font-700 leading-[1.05] tracking-[-0.01em] text-fg md:text-6xl">
        {headline}
      </Reveal>
      {lead && (
        <Reveal as="p" delay={0.3} className="mt-8 max-w-xl text-base leading-relaxed text-fg-muted md:text-lg">
          {lead}
        </Reveal>
      )}
    </header>
  );
}
