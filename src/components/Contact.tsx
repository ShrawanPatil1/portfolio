import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { profile } from "../data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = profile.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2200);
  };

  const channels = [
    {
      label: "GitHub",
      value: `@${profile.githubHandle}`,
      href: profile.github,
      Icon: GithubIcon,
    },
    {
      label: "LinkedIn",
      value: profile.linkedinHandle,
      href: profile.linkedin,
      Icon: LinkedinIcon,
    },
    {
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      Icon: Mail,
    },
    {
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s+/g, "")}`,
      Icon: Phone,
    },
  ];

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={
        <>
          Let&apos;s build something <span className="text-gradient">intelligent.</span>
        </>
      }
      description="I'm open to AI/ML Engineer, Computer Vision, and Data Science roles starting in 2026 — full-time, internship, or collaboration."
    >
      <Reveal>
        <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-10">
          <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />
          <div
            aria-hidden="true"
            className="animate-drift absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="animate-drift absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl [animation-delay:-7s]"
          />

          <div className="relative grid gap-9 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-12">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Available for 2026 opportunities
              </p>
              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
                Have a role or a hard problem in mind?
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-400 sm:text-base">
                The fastest way to reach me is email. I&apos;m happy to walk through any of
                the projects above, share code, or talk through a problem your team is
                solving.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition duration-200 hover:brightness-110"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email me
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="glass-soft inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-slate-200 transition duration-200 hover:border-cyan-300/35 hover:bg-white/[0.06]"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  )}
                  {copied ? "Email copied!" : "Copy email address"}
                </button>
                <span aria-live="polite" className="sr-only">
                  {copied ? "Email address copied to clipboard" : ""}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-slate-300 underline-offset-4 transition-colors hover:text-cyan-200 hover:underline"
                >
                  <Download className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  Download résumé (PDF)
                </a>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {profile.location}
                </span>
              </div>
            </div>

            <ul className="grid gap-2.5">
              {channels.map(({ label, value, href, Icon }) => {
                const isExternal = href.startsWith("http");
                return (
                  <li key={label}>
                    <a
                      href={href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noreferrer" : undefined}
                      className="glass-soft group flex items-center gap-3.5 rounded-xl px-4 py-3.5 transition duration-200 hover:border-cyan-300/30 hover:bg-white/[0.05]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-cyan-300">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-500">
                          {label}
                        </span>
                        <span className="block truncate text-sm text-slate-200">
                          {value}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-slate-600 transition-colors group-hover:text-cyan-300"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
