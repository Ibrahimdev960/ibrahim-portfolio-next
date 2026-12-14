import { services } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Services() {
  return (
    <section id="services" className="shell scroll-mt-24 border-t border-line py-20 md:py-28">
      <SectionHeader
        index="05"
        kicker="Services"
        title="How I can help your team"
        lead="Whether you need a product built from scratch or an extra pair of hands across the stack, here's where I add the most value."
      />

      <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={0.05 * i} className="group bg-surface p-8">
            <div className="flex items-start justify-between">
              <h3 className="font-display text-xl font-semibold text-fg">{s.title}</h3>
              <span className="font-mono text-sm text-faint">0{i + 1}</span>
            </div>
            <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted">{s.body}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {s.items.map((it) => (
                <span
                  key={it}
                  className="rounded-full border border-line px-3 py-1 text-xs text-faint transition-colors group-hover:border-brass/40 group-hover:text-muted"
                >
                  {it}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
