import { experience, education, highlights } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Experience() {
  return (
    <section
      id="experience"
      className="shell scroll-mt-24 border-t border-line py-20 md:py-28"
    >
      <SectionHeader
        index="04"
        kicker="Experience & Education"
        title="Where I've built, and where I learned"
      />

      <div className="mt-14 grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        {/* Experience */}
        <div>
          {experience.map((job) => (
            <Reveal key={job.company}>
              <div className="relative border-l border-line pl-7">
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-brass ring-4 ring-ink" />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-xl font-semibold text-fg">
                    {job.role}
                  </h3>
                  <span className="font-mono text-xs text-brass">{job.period}</span>
                </div>
                <p className="mt-1 text-sm text-muted">
                  {job.company} · {job.type} · {job.location}
                </p>
                <ul className="mt-5 space-y-3">
                  {job.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-faint"
                      />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Education + strengths */}
        <div className="space-y-8">
          <Reveal>
            <div className="rounded-2xl border border-line bg-surface p-7">
              <p className="kicker">Education</p>
              <h3 className="mt-5 font-display text-xl font-semibold text-fg">
                {education.degree}
              </h3>
              <p className="mt-2 text-sm text-muted">
                {education.school}
                <br />
                {education.campus}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-line pt-4 font-mono text-xs text-faint">
                <span>{education.period}</span>
                <span className="text-brass">{education.status}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-line bg-surface p-7">
              <p className="kicker">What I bring</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {highlights.map((h) => (
                  <li
                    key={h}
                    className="rounded-md border border-line bg-surface-2 px-3 py-1.5 text-sm text-muted"
                  >
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
