import { BarChart3, BrainCircuit, Code2, Server } from "lucide-react";
import { skillGroups } from "../data/portfolio";
import { accentStyles } from "../lib/accents";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const groupIcons = {
  code: Code2,
  brain: BrainCircuit,
  data: BarChart3,
  server: Server,
};

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={
        <>
          The stack I <span className="text-gradient">build with.</span>
        </>
      }
      description="A practical toolkit spanning data preparation, model selection, computer vision, and delivery — used across four end-to-end projects."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {skillGroups.map((group, index) => {
          const Icon = groupIcons[group.icon];
          const accent = accentStyles[group.accent];
          return (
            <Reveal key={group.title} delay={(index % 2) * 90} className="h-full">
              <article className="glass group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 transition duration-300 hover:-translate-y-0.5 hover:border-white/20">
                <div
                  aria-hidden="true"
                  className={`absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br ${accent.gradient} opacity-[0.08] blur-3xl transition-opacity duration-300 group-hover:opacity-[0.15]`}
                />
                <div className="relative flex items-start gap-3.5">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accent.border} ${accent.bg} ${accent.text}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-slate-50">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">{group.blurb}</p>
                  </div>
                </div>

                <ul className="relative mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[12.5px] leading-5 text-slate-300 transition-colors duration-200 hover:border-cyan-300/30 hover:text-slate-100"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
