import { ArrowUpRight, Sparkles } from "lucide-react";
import type { Project } from "../data/portfolio";
import { accentStyles } from "../lib/accents";
import { GithubIcon } from "./BrandIcons";
import { CategoryBadges, MetricGrid, TechChips } from "./ProjectBits";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
}

function ProjectActions({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Open ${project.title} case study`}
        className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-300/25 bg-cyan-400/10 px-3.5 py-2 text-xs font-medium text-cyan-100 transition duration-200 hover:border-cyan-200/50 hover:bg-cyan-400/20"
      >
        Case study
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      {project.links?.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${project.title} repository on GitHub`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition duration-200 hover:border-white/25 hover:text-white"
        >
          <GithubIcon className="h-3.5 w-3.5" />
          {link.label}
        </a>
      ))}
    </div>
  );
}

/** Full-width card for the headline project. */
export function FeaturedProjectCard({ project, onOpen }: ProjectCardProps) {
  const accent = accentStyles[project.accent];

  return (
    <article className="glass group relative overflow-hidden rounded-3xl transition duration-300 hover:border-white/20 hover:shadow-[0_36px_80px_-48px_rgba(34,211,238,0.5)]">
      <div
        aria-hidden="true"
        className={`absolute -right-24 -top-28 h-72 w-72 rounded-full bg-gradient-to-br ${accent.gradient} opacity-[0.09] blur-3xl`}
      />
      <div className="relative grid lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)]">
        <div className="flex flex-col p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-cyan-200">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Featured build
            </span>
            <CategoryBadges project={project} />
            <span className="font-mono text-[10px] text-slate-500">{project.year}</span>
          </div>

          <h3 className="mt-5 font-display text-2xl font-semibold leading-tight tracking-tight text-slate-50 sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate-400">
            {project.tagline}
          </p>

          <div className="border-y border-white/[0.06]">
            <MetricGrid project={project} variant="compact" />
          </div>

          <div className="mt-5">
            <TechChips tech={project.tech} />
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <ProjectActions project={project} onOpen={onOpen} />
          </div>
        </div>

        <div className="relative order-first min-h-[240px] overflow-hidden border-b border-white/[0.06] sm:min-h-[280px] lg:order-last lg:min-h-0 lg:border-b-0 lg:border-l">
          <div className="absolute inset-0">
            <ProjectVisual project={project} />
          </div>
        </div>
      </div>
    </article>
  );
}

/** Standard project card for the supporting grid. */
export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_30px_70px_-42px_rgba(34,211,238,0.45)]">
      <div className="relative h-48 shrink-0 overflow-hidden border-b border-white/[0.06]">
        <ProjectVisual project={project} />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <CategoryBadges project={project} />
          </div>
          <span className="shrink-0 font-mono text-[10px] text-slate-500">
            {project.year}
          </span>
        </div>

        <h3 className="mt-3 font-display text-xl font-semibold leading-snug tracking-tight text-slate-50">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">{project.tagline}</p>

        <div className="border-y border-white/[0.06]">
          <MetricGrid project={project} variant="compact" />
        </div>

        <div className="mt-4">
          <TechChips tech={project.tech} max={4} />
        </div>

        <div className="mt-6 flex flex-1 items-end pt-1">
          <ProjectActions project={project} onOpen={onOpen} />
        </div>
      </div>
    </article>
  );
}
