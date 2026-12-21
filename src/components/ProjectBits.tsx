import type { Project } from "../data/portfolio";
import { accentStyles } from "../lib/accents";

export function CategoryBadges({ project }: { project: Project }) {
  const accent = accentStyles[project.accent];
  return (
    <>
      {project.categories.map((category) => (
        <span
          key={category}
          className={`rounded-full border ${accent.border} ${accent.bg} px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] ${accent.text}`}
        >
          {category}
        </span>
      ))}
    </>
  );
}

export function TechChips({ tech, max }: { tech: string[]; max?: number }) {
  const shown = max ? tech.slice(0, max) : tech;
  const extra = max ? tech.length - shown.length : 0;
  return (
    <div className="flex flex-wrap gap-1.5">
      {shown.map((item) => (
        <span
          key={item}
          className="rounded-md border border-white/[0.06] bg-white/[0.025] px-2 py-0.5 font-mono text-[10px] text-slate-400"
        >
          {item}
        </span>
      ))}
      {extra > 0 ? (
        <span className="rounded-md border border-white/[0.06] bg-white/[0.025] px-2 py-0.5 font-mono text-[10px] text-slate-500">
          +{extra}
        </span>
      ) : null}
    </div>
  );
}

export function MetricGrid({
  project,
  variant,
}: {
  project: Project;
  variant: "compact" | "detail";
}) {
  if (variant === "compact") {
    return (
      <dl className="mt-5 grid grid-cols-3 gap-2 border-y border-white/[0.06] py-3.5">
        {project.metrics.map((metric) => (
          <div key={metric.label}>
            <dt className="sr-only">{metric.label}</dt>
            <dd className="font-display text-[15px] font-semibold leading-tight tracking-tight text-slate-100 sm:text-base">
              {metric.value}
            </dd>
            <dd className="mt-0.5 text-[10.5px] leading-snug text-slate-500">
              {metric.label}
            </dd>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <dl className="grid gap-3 sm:grid-cols-3">
      {project.metrics.map((metric) => (
        <div key={metric.label} className="glass-soft rounded-xl p-4">
          <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-500">
            {metric.label}
          </dt>
          <dd className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-slate-50">
            {metric.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
