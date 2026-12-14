import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { projects } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const featured = projects.filter((p) => p.featured);
const secondary = projects.filter((p) => !p.featured);

export function Projects() {
  return (
    <section id="work" className="scroll-mt-24 border-t border-line py-20 md:py-28">
      <div className="shell">
        <SectionHeader
          index="03"
          kicker="Selected Work"
          title="Products shipped to real users"
          lead="A selection of client and in-house projects — travel, government, corporate and commerce — taken from concept to deployment."
        />
      </div>

      {/* Featured — alternating editorial rows */}
      <div className="shell mt-16 space-y-20 md:space-y-28">
        {featured.map((p, i) => (
          <article
            key={p.slug}
            className="grid items-center gap-8 md:grid-cols-2 md:gap-12"
          >
            <Reveal
              className={`relative ${i % 2 === 1 ? "md:order-2" : ""}`}
            >
              <div className="group relative overflow-hidden rounded-2xl border border-line bg-surface">
                <Image
                  src={p.image}
                  alt={`${p.title} — screenshot`}
                  width={960}
                  height={600}
                  className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className={i % 2 === 1 ? "md:order-1" : ""}>
              <div className="flex items-center gap-3 font-mono text-xs text-faint">
                <span className="text-brass">0{i + 1}</span>
                <span>{p.kind}</span>
              </div>
              <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-fg">
                {p.title}
              </h3>
              <p className="mt-4 max-w-prose leading-relaxed text-muted">{p.summary}</p>

              <p className="mt-5 max-w-prose text-sm leading-relaxed text-faint">
                <span className="font-medium text-muted">The problem — </span>
                {p.problem}
              </p>

              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-sm text-muted">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-faint"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-4">
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-fg link-underline"
                  >
                    Live demo <ArrowUpRight size={15} />
                  </a>
                )}
                {p.code && (
                  <a
                    href={p.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-muted link-underline hover:text-fg"
                  >
                    <GithubIcon size={15} /> Source
                  </a>
                )}
              </div>
            </Reveal>
          </article>
        ))}
      </div>

      {/* Secondary — tighter grid */}
      <div className="shell mt-24">
        <Reveal>
          <h3 className="font-mono text-sm uppercase tracking-[0.18em] text-faint">
            More work
          </h3>
        </Reveal>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {secondary.map((p, i) => (
            <Reveal key={p.slug} delay={0.04 * (i % 3)}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-brass/40">
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
                  <Image
                    src={p.image}
                    alt={`${p.title} — screenshot`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[11px] text-faint">{p.kind}</p>
                  <h4 className="mt-2 font-display text-xl font-semibold text-fg">
                    {p.title}
                  </h4>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {p.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-4 pt-1">
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-fg link-underline"
                      >
                        Live <ArrowUpRight size={14} />
                      </a>
                    )}
                    {p.code && (
                      <a
                        href={p.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-muted link-underline hover:text-fg"
                      >
                        <GithubIcon size={14} /> Code
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
