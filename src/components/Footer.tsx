import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { profile, navLinks } from "@/lib/data";

export function Footer() {
  const year = 2026;
  return (
    <footer className="border-t border-line">
      <div className="shell py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#top" className="font-display text-xl font-bold text-fg">
              Ibrahim<span className="text-brass">.</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Software Engineer &amp; Full-Stack Developer building production MERN and
              Next.js applications from {profile.location}.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-brass/60 hover:text-brass"
                aria-label="Email Ibrahim"
              >
                <Mail size={17} />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-brass/60 hover:text-brass"
                aria-label="GitHub profile"
              >
                <GithubIcon size={17} />
              </a>
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-brass/60 hover:text-brass"
                  aria-label="LinkedIn profile"
                >
                  <LinkedinIcon size={17} />
                </a>
              )}
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-1" aria-label="Footer">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-muted transition-colors hover:text-fg"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Ibrahim Khan. All rights reserved.</p>
          <p>Designed &amp; built with Next.js and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
