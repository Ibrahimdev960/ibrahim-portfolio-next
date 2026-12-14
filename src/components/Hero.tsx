"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { profile, stats } from "@/lib/data";

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: 0.05 },
    },
  };
  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* ambient brass glow — the one decorative flourish */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full opacity-[0.16] blur-[120px]"
        style={{ background: "radial-gradient(circle, var(--brass), transparent 70%)" }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="shell relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.35fr_1fr]"
      >
        <div>
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 px-4 py-1.5 text-sm text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brass" />
            </span>
            Available for work · {profile.location}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-7 font-display text-5xl font-bold leading-[0.98] tracking-tightest text-fg sm:text-6xl md:text-7xl"
          >
            Ibrahim Khan
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-xl leading-relaxed text-muted md:text-2xl"
          >
            Software Engineer &amp; Full-Stack Developer. I design, build and ship
            full-stack products <span className="text-fg">end to end</span> — from
            database schema to the interface people actually use.
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-prose leading-relaxed text-faint">
            {profile.valueProp}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn btn-primary">
              View my projects
              <ArrowUpRight size={18} />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact me
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-brass/60 hover:text-brass"
              aria-label="GitHub profile"
            >
              <GithubIcon size={18} />
            </a>
          </motion.div>

          <motion.dl variants={item} className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-line pt-7">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-2xl font-semibold text-brass md:text-3xl">
                  {s.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-faint">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Portrait */}
        <motion.div variants={item} className="relative mx-auto w-full max-w-[340px] lg:mx-0">
          <div className="absolute inset-0 -z-10 translate-x-4 translate-y-4 rounded-[28px] border border-brass/30" />
          <div className="relative overflow-hidden rounded-[24px] border border-line bg-gradient-to-b from-surface-2 to-surface">
            <Image
              src="/img/profile.png"
              alt="Portrait of Ibrahim Khan"
              width={335}
              height={576}
              priority
              className="relative z-10 mx-auto h-auto w-full max-w-[300px] object-contain"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-surface to-transparent"
            />
          </div>
          <div className="absolute bottom-4 left-4 z-30 rounded-full border border-line bg-ink/70 px-3.5 py-1.5 font-mono text-[11px] text-muted backdrop-blur">
            MERN · Next.js · Supabase
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
