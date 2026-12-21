import { BrainCircuit, ScanEye, Server, Trophy } from "lucide-react";
import { focusAreas, profile } from "../data/portfolio";
import { accentStyles } from "../lib/accents";
import { assetUrl } from "../lib/assets";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const focusIcons = {
  brain: BrainCircuit,
  eye: ScanEye,
  server: Server,
};

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <>
          Engineer&apos;s mindset,{" "}
          <span className="text-slate-400">end-to-end delivery.</span>
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-start lg:gap-14">
        <Reveal className="relative mx-auto w-full max-w-[360px] min-w-0 lg:sticky lg:top-24 lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-cyan-500/20 via-transparent to-violet-500/20 blur-2xl"
          />

          <figure className="glass group relative overflow-hidden rounded-[1.75rem] p-2.5">
            <div className="relative overflow-hidden rounded-[1.35rem] bg-slate-900">
              <picture>
                <source srcSet={assetUrl("images/shrawan-patil.webp")} type="image/webp" />
                <img
                  src={assetUrl("images/shrawan-patil.jpg")}
                  alt="Portrait of Shrawan Patil, AI/ML Engineer, in a navy suit"
                  width={880}
                  height={1100}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03]"
                />
              </picture>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[1.35rem] ring-1 ring-inset ring-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#040913] via-[#040913]/70 to-transparent"
              />

              <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-slate-950/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-amber-200 backdrop-blur-md">
                <Trophy className="h-3 w-3" aria-hidden="true" />
                Gold Medal &apos;25
              </span>

              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-display text-xl font-semibold tracking-tight text-white">
                  Shrawan Patil
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-200/90">
                  AI / ML Engineer · Pune, India
                </p>
              </figcaption>
            </div>
          </figure>

          <div className="glass-soft relative mt-4 flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5">
            <p className="flex items-center gap-2 text-xs text-slate-300">
              <span
                aria-hidden="true"
                className="animate-pulse-dot h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
              />
              Open to 2026 opportunities
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-cyan-300 underline-offset-4 transition-colors hover:text-cyan-200 hover:underline"
            >
              Let&apos;s talk →
            </a>
          </div>
        </Reveal>

        <div className="min-w-0">
          <Reveal delay={80}>
            <div className="space-y-5 text-[15px] leading-relaxed text-slate-400 sm:text-base">
              <p>
                I&apos;m{" "}
                <span className="font-medium text-slate-100">Shrawan Patil</span>, a final-year
                B.Tech Computer Science (AI &amp; ML) student at HIT, DBATU University and a
                QCFI–CCQC 2025 Gold Medalist. I like owning the whole path: cleaning messy
                data, comparing models with cross-validation, understanding what drives
                predictions, and wrapping the result in something people can actually use.
              </p>
              <p>
                That has meant a tiled YOLOv8 pipeline and Django/Leaflet dashboard for
                satellite ship detection, a Dockerized FastAPI churn service backed by a
                7,043-customer model, an analytics pipeline over a million retail
                transactions, and an ESP32-CAM robotic arm that sorts objects by color.
              </p>
              <p>
                Based in Pune, I&apos;m looking for AI/ML Engineer, Computer Vision, or Data
                Science roles where I can keep shipping practical, well-evaluated systems.
              </p>
            </div>

            <div className="mt-8 border-l-2 border-cyan-400/40 pl-5">
              <p className="font-display text-lg font-medium leading-snug text-slate-200">
                &ldquo;A model isn&apos;t finished until someone can use it, understand it,
                and trust its numbers.&rdquo;
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                How I approach every build
              </p>
            </div>
          </Reveal>

          <div className="mt-9">
            <Reveal>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                What I bring
              </p>
            </Reveal>
            <div className="mt-4 grid gap-4">
              {focusAreas.map((area, index) => {
                const Icon = focusIcons[area.icon];
                const accent = accentStyles[area.accent];
                return (
                  <Reveal key={area.title} delay={index * 80}>
                    <article className="glass group relative overflow-hidden rounded-2xl p-5 transition duration-300 hover:-translate-y-0.5 hover:border-white/20 sm:p-6">
                      <div
                        aria-hidden="true"
                        className={`absolute -right-10 -top-12 h-32 w-32 rounded-full bg-gradient-to-br ${accent.gradient} opacity-[0.08] blur-2xl transition-opacity duration-300 group-hover:opacity-[0.16]`}
                      />
                      <div className="relative flex gap-4">
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accent.border} ${accent.bg} ${accent.text}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-display text-base font-semibold tracking-tight text-slate-50 sm:text-lg">
                            {area.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                            {area.description}
                          </p>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
