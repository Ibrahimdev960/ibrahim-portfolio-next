"use client";

import { useState } from "react";
import { Mail, MapPin, ArrowUpRight, Check, Loader2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { profile } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

type Status = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverMsg, setServerMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrors({});
    setServerMsg("");

    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      message: String(fd.get("message") || ""),
      company: String(fd.get("company") || ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        setStatus("success");
        form.reset();
        return;
      }
      if (data.errors) setErrors(data.errors);
      setServerMsg(data.message || "Please fix the highlighted fields and try again.");
      setStatus("error");
    } catch {
      setServerMsg("Couldn't reach the server. Please email me directly.");
      setStatus("error");
    }
  }

  const fieldClass =
    "w-full rounded-lg border border-line bg-surface px-4 py-3 text-sm text-fg placeholder:text-faint focus:border-brass/60 focus:outline-none focus:ring-0";

  return (
    <section id="contact" className="shell scroll-mt-24 border-t border-line py-20 md:py-28">
      <SectionHeader
        index="06"
        kicker="Contact"
        title="Let's build something that ships"
        lead="Have a project, a role or a question? Send a message and I'll get back to you — usually within a day."
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Direct channels */}
        <div className="space-y-3">
          <Reveal>
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center gap-4 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-brass/40"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brass-soft text-brass">
                <Mail size={18} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-faint">Email</span>
                <span className="block truncate text-sm text-fg">{profile.email}</span>
              </span>
              <ArrowUpRight size={16} className="ml-auto text-faint transition-colors group-hover:text-brass" />
            </a>
          </Reveal>

          <Reveal delay={0.05}>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-brass/40"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brass-soft text-brass">
                <GithubIcon size={18} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-faint">GitHub</span>
                <span className="block truncate text-sm text-fg">Ibrahimdev960</span>
              </span>
              <ArrowUpRight size={16} className="ml-auto text-faint transition-colors group-hover:text-brass" />
            </a>
          </Reveal>

          {profile.linkedin && (
            <Reveal delay={0.1}>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-brass/40"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brass-soft text-brass">
                  <LinkedinIcon size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-faint">LinkedIn</span>
                  <span className="block truncate text-sm text-fg">Connect with me</span>
                </span>
                <ArrowUpRight size={16} className="ml-auto text-faint transition-colors group-hover:text-brass" />
              </a>
            </Reveal>
          )}

          <Reveal delay={0.15}>
            <div className="flex items-center gap-4 rounded-xl border border-line bg-surface p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brass-soft text-brass">
                <MapPin size={18} />
              </span>
              <span>
                <span className="block text-xs text-faint">Based in</span>
                <span className="block text-sm text-fg">{profile.location}</span>
              </span>
            </div>
          </Reveal>
        </div>

        {/* Form */}
        <Reveal delay={0.1}>
          {status === "success" ? (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-2xl border border-brass/30 bg-surface p-10 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brass text-[#12100a]">
                <Check size={26} />
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold text-fg">
                Message sent
              </h3>
              <p className="mt-2 max-w-sm text-sm text-muted">
                Thanks for reaching out — I&apos;ve got your message and will reply soon.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 text-sm text-brass link-underline"
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-line bg-surface p-7 sm:p-8">
              {/* Honeypot */}
              <div className="absolute left-[-9999px]" aria-hidden="true">
                <label htmlFor="company">Company</label>
                <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm text-muted">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className={fieldClass}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "err-name" : undefined}
                  />
                  {errors.name && (
                    <p id="err-name" className="mt-1.5 text-xs text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm text-muted">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    className={fieldClass}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "err-email" : undefined}
                  />
                  {errors.email && (
                    <p id="err-email" className="mt-1.5 text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="mb-2 block text-sm text-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project, role or question…"
                  className={`${fieldClass} resize-y`}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "err-message" : undefined}
                />
                {errors.message && (
                  <p id="err-message" className="mt-1.5 text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status === "error" && serverMsg && (
                <p className="mt-4 text-sm text-red-400" role="alert">
                  {serverMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> Sending…
                  </>
                ) : (
                  <>Send message</>
                )}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
