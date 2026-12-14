import { Reveal } from "./Reveal";

export function SectionHeader({
  index,
  kicker,
  title,
  lead,
}: {
  index: string;
  kicker: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="max-w-prose">
      <Reveal>
        <p className="kicker">
          <span className="text-brass">{index}</span>
          {kicker}
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-5 font-display text-3xl font-semibold tracking-tightest text-fg sm:text-4xl md:text-[2.75rem] md:leading-[1.05]">
          {title}
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={0.1}>
          <p className="mt-5 text-lg leading-relaxed text-muted">{lead}</p>
        </Reveal>
      )}
    </div>
  );
}
