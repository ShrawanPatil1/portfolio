import {
  BadgeCheck,
  GraduationCap,
  Languages,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import {
  activities,
  awards,
  certifications,
  education,
  languages,
} from "../data/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const awardIcons = {
  trophy: Trophy,
  users: Users,
};

export function Highlights() {
  return (
    <Section
      id="highlights"
      eyebrow="Highlights"
      title={
        <>
          Awards, education &amp;{" "}
          <span className="text-slate-400">leadership.</span>
        </>
      }
      description="Recognition for applied automation work, a computer science foundation in AI & ML, and steady involvement in technical competitions."
    >
      <div className="grid gap-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <Reveal className="h-full">
          <article className="glass relative flex h-full flex-col overflow-hidden rounded-2xl p-6 sm:p-7">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl"
            />
            <div className="relative flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                <GraduationCap className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300/80">
                Education
              </p>
            </div>

            <h3 className="relative mt-5 font-display text-xl font-semibold tracking-tight text-slate-50">
              {education.degree}
            </h3>
            <p className="relative mt-1.5 text-sm text-slate-300">{education.institution}</p>
            <p className="relative text-xs text-slate-500">{education.location}</p>

            <div className="relative mt-5 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] text-slate-300">
                {education.period}
              </span>
              <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 font-mono text-[10px] text-emerald-200">
                CGPA {education.cgpa}
              </span>
            </div>

            <div className="relative mt-6 border-t border-white/[0.06] pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                Relevant coursework
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {education.coursework.map((course) => (
                  <li
                    key={course}
                    className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mt-6 border-t border-white/[0.06] pt-5">
              <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                Languages
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {languages.map((language) => (
                  <li
                    key={language}
                    className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300"
                  >
                    {language}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>

        <div className="grid content-start gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {awards.map((award, index) => {
              const Icon = awardIcons[award.icon];
              const isGold = award.icon === "trophy";
              return (
                <Reveal key={award.title} delay={index * 90} className="h-full">
                  <article className="glass group relative flex h-full flex-col overflow-hidden rounded-2xl p-5 transition duration-300 hover:-translate-y-0.5 hover:border-white/20">
                    <div
                      aria-hidden="true"
                      className={`absolute -right-10 -top-10 h-28 w-28 rounded-full blur-2xl ${
                        isGold ? "bg-amber-400/10" : "bg-violet-500/10"
                      }`}
                    />
                    <div className="relative flex items-center justify-between gap-2">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                          isGold
                            ? "border-amber-400/25 bg-amber-400/10 text-amber-300"
                            : "border-violet-400/25 bg-violet-400/10 text-violet-300"
                        }`}
                      >
                        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">{award.year}</span>
                    </div>
                    <p
                      className={`relative mt-4 font-mono text-[9.5px] uppercase tracking-[0.14em] ${
                        isGold ? "text-amber-300/90" : "text-violet-300/90"
                      }`}
                    >
                      {award.tag}
                    </p>
                    <h3 className="relative mt-1.5 font-display text-base font-semibold leading-snug tracking-tight text-slate-50">
                      {award.title}
                    </h3>
                    <p className="relative mt-2 text-[13px] leading-relaxed text-slate-400">
                      {award.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Reveal delay={120} className="h-full">
              <article className="glass h-full rounded-2xl p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  <h3 className="font-display text-base font-semibold tracking-tight text-slate-50">
                    Certifications &amp; training
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {certifications.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-400">
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-cyan-300"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>

            <Reveal delay={190} className="h-full">
              <article className="glass h-full rounded-2xl p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-violet-300" aria-hidden="true" />
                  <h3 className="font-display text-base font-semibold tracking-tight text-slate-50">
                    Activities &amp; community
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {activities.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-400">
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-violet-300"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
