import { about } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function About() {
  return (
    <section id="about" className="shell scroll-mt-24 border-t border-line py-20 md:py-28">
      <SectionHeader index="01" kicker="About" title="Engineering that reaches production" />

      <div className="mt-14 grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <p className="font-display text-2xl leading-snug text-fg md:text-[1.7rem]">
              {about.lead}
            </p>
          </Reveal>
          <div className="mt-7 space-y-5 text-muted">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <p className="max-w-prose leading-relaxed">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {about.approach.map((a, i) => (
            <Reveal key={a.title} delay={0.05 * i} className="bg-surface p-6">
              <h3 className="font-display text-base font-semibold text-fg">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{a.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
