import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cta from "@/components/Cta";
import Reveal, { LightReveal, Rule } from "@/components/Reveal";
import { ArrowLink } from "@/components/Section";
import { projectBySlug, projects } from "@/content/projects";
import { site } from "@/content/site";
import { solutionBySlug } from "@/content/solutions";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return {};
  return {
    title: `${p.name}, ${p.location}`,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.name}, ${p.location} | XECATO`, description: p.summary, images: [p.image] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();
  const related = p.related.map(solutionBySlug).filter((s) => !!s);
  return (
    <>
      <section className="relative">
        <LightReveal className="relative h-[70svh] min-h-[460px] w-full overflow-hidden bg-bg-elevated">
          <Image src={p.image} alt={`${p.name}, ${p.location}`} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,14,15,0.95),rgba(14,14,15,0.25)_55%,rgba(14,14,15,0.2))]" />
          {p.placeholder && (
            <span className="absolute end-6 top-28 border border-fg/20 bg-bg/70 px-2 py-1 text-[10px] tracking-[0.2em] text-fg-faint uppercase">{site.projects.placeholderNote}</span>
          )}
        </LightReveal>
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-[1920px] px-6 pb-14 md:px-10 lg:px-14 xl:px-20 md:pb-20">
            <nav aria-label="Breadcrumb" className="mb-6 flex gap-2 text-[11px] tracking-[0.2em] text-fg-faint uppercase">
              <Link href="/" className="hover:text-accent">Home</Link><span aria-hidden>/</span>
              <Link href="/projects" className="hover:text-accent">Projects</Link>
            </nav>
            <Reveal>
              <p className="label">{p.category} · {p.type}</p>
              <h1 className="mt-4 font-display text-4xl font-700 leading-[1.05] tracking-[-0.01em] text-fg md:text-6xl">{p.name}</h1>
              <p className="mt-3 text-base text-fg-muted">{p.location}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-20">
        <div className="grid gap-12 py-16 md:grid-cols-12 md:py-24">
          <Reveal className="md:col-span-4">
            <p className="label">Scope</p>
            <ul className="mt-5 grid gap-2.5 border-t border-hairline pt-5">
              {p.scope.map((s) => (
                <li key={s} className="text-sm text-fg-muted">{s}</li>
              ))}
            </ul>
          </Reveal>
          <div className="md:col-span-7 md:col-start-6">
            <Reveal as="p" className="font-display text-2xl font-700 leading-snug text-fg md:text-3xl">{p.summary}</Reveal>
            {p.body.map((b, i) => (
              <Reveal as="p" key={i} delay={0.1 + i * 0.08} className="mt-6 max-w-xl text-base leading-relaxed text-fg-muted md:text-[17px]">{b}</Reveal>
            ))}
            <Reveal delay={0.3} className="mt-10">
              <ArrowLink href="/contact">Start a similar project</ArrowLink>
            </Reveal>
          </div>
        </div>
        {related.length > 0 && (
          <>
            <Rule />
            <Reveal className="py-14">
              <p className="label">Solutions used</p>
              <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-2">
                {related.map((r) => (
                  <li key={r.slug}><Link href={`/solutions/${r.slug}`} className="font-display text-base text-fg-muted transition-colors duration-500 hover:text-accent">{r.title}</Link></li>
                ))}
              </ul>
            </Reveal>
          </>
        )}
      </section>
      <Cta />
    </>
  );
}
