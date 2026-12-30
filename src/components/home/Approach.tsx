import Reveal from "../Reveal";
import { Section } from "../Section";
import { site } from "@/content/site";

export default function Approach() {
  const { approach } = site.home;
  return (
    <Section id="approach" label={approach.label} headline={approach.headline} more={approach.more}>
      <ol className="grid gap-5 pb-24 sm:grid-cols-2 md:pb-32 lg:grid-cols-4">
        {approach.steps.map((s, i) => (
          <Reveal as="li" key={s.n} delay={i * 0.1} className="border border-hairline p-7 transition-colors duration-700 hover:bg-bg-elevated">
            <p className="font-display text-sm text-accent">{s.n}</p>
            <h3 className="mt-8 font-display text-xl font-500 text-fg">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-fg-muted">{s.desc}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
