import Reveal from "../Reveal";
import { Section } from "../Section";
import { site } from "@/content/site";

export default function Philosophy() {
  const { philosophy } = site.home;
  return (
    <Section id="philosophy" label={philosophy.label} headline={philosophy.headline} aside={philosophy.sub} className="bg-bg-elevated">
      <ul className="grid gap-px border-t border-hairline pb-24 md:grid-cols-3 md:pb-32">
        {philosophy.items.map((p, i) => (
          <Reveal as="li" key={p.n} delay={i * 0.12} className="py-10 md:pe-10">
            <p className="font-display text-sm text-accent">{p.n}</p>
            <h3 className="mt-6 font-display text-3xl font-700 tracking-[-0.01em] text-fg md:text-4xl">{p.title}</h3>
            <p className="label mt-3 text-fg-faint">{p.tag}</p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-fg-muted md:text-[15px]">{p.desc}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
