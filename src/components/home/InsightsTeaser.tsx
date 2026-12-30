import Image from "next/image";
import Link from "next/link";
import Reveal from "../Reveal";
import { Section } from "../Section";
import { insights } from "@/content/insights";

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function InsightsTeaser() {
  const latest = insights.slice(0, 3);
  return (
    <Section id="insights" label="Insights" headline="Guides from the lighting team." more={{ href: "/insights", label: "All insights" }}>
      <ul className="grid gap-x-8 gap-y-12 pb-24 sm:grid-cols-3 md:pb-32">
        {latest.map((a, i) => (
          <Reveal as="li" key={a.slug} delay={i * 0.1}>
            <Link href={`/insights/${a.slug}`} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden bg-bg-elevated">
                <Image src={a.image} alt="" fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover opacity-80 transition-transform duration-[1600ms] group-hover:scale-[1.04]" />
              </div>
              <p className="label mt-5 text-fg-faint">{fmt(a.date)}</p>
              <h3 className="mt-3 font-display text-lg font-500 text-fg transition-colors duration-500 group-hover:text-accent md:text-xl">{a.title}</h3>
            </Link>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
