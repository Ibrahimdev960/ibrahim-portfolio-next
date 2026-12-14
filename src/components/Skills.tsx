import { skillGroups } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Skills() {
  return (
    <section id="skills" className="shell scroll-mt-24 border-t border-line py-20 md:py-28">
      <SectionHeader
        index="02"
        kicker="Capabilities"
        title="The stack I build with"
        lead="Technologies I use in production across client and in-house work — organised by where they sit in the stack."
      />

      <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={0.04 * i} className="bg-surface p-7">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs text-brass">0{i + 1}</span>
              <h3 className="font-display text-lg font-semibold text-fg">{group.title}</h3>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-line bg-surface-2 px-3 py-1.5 text-sm text-muted transition-colors hover:border-brass/40 hover:text-fg"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
