import { ArrowUp, Mail } from "lucide-react";
import { profile } from "../data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
        <p className="text-center font-mono text-[10px] uppercase leading-relaxed tracking-[0.13em] text-slate-500 sm:text-left">
          © 2026 Shrawan Patil · Built with React, TypeScript &amp; Tailwind CSS
        </p>
        <div className="flex items-center gap-2">
          {[
            { href: profile.github, label: "GitHub profile", Icon: GithubIcon, external: true },
            { href: profile.linkedin, label: "LinkedIn profile", Icon: LinkedinIcon, external: true },
            { href: `mailto:${profile.email}`, label: "Send an email", Icon: Mail, external: false },
          ].map(({ href, label, Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-slate-400 transition-colors hover:border-cyan-300/30 hover:text-cyan-200"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}
          <a
            href="#top"
            className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400 transition-colors hover:border-cyan-300/30 hover:text-cyan-200"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
