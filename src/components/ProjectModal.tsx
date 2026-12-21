import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import type { Project } from "../data/portfolio";
import { GithubIcon } from "./BrandIcons";
import { CategoryBadges, MetricGrid, TechChips } from "./ProjectBits";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

/** Accessible case-study dialog: Esc to close, backdrop click, focus trap, scroll lock. */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <div
      className="animate-fade-in fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`case-study-${project.id}`}
        className="animate-modal-in relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-[#080e1c] shadow-2xl shadow-black/60 sm:max-h-[88vh] sm:rounded-3xl"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-950/70 text-slate-300 backdrop-blur transition-colors hover:border-white/30 hover:text-white"
        >
          <X className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>

        <div className="overflow-y-auto overscroll-contain">
          <div className="relative h-48 border-b border-white/[0.07] sm:h-60">
            <ProjectVisual project={project} insetRight />
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <CategoryBadges project={project} />
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500">
                {project.year}
              </span>
            </div>

            <h2
              id={`case-study-${project.id}`}
              className="mt-4 font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl"
            >
              {project.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
              {project.overview}
            </p>

            <div className="mt-6">
              <MetricGrid project={project} variant="detail" />
            </div>

            <div className="mt-8">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300/80">
                What I built
              </h3>
              <ul className="mt-4 space-y-3.5">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-sm leading-relaxed text-slate-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300/80">
                Tech stack
              </h3>
              <div className="mt-3.5">
                <TechChips tech={project.tech} />
              </div>
            </div>

            {project.links && project.links.length > 0 ? (
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-6">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                  >
                    <GithubIcon className="h-4 w-4" />
                    {link.label}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
                <span className="font-mono text-[10px] text-slate-500">
                  Opens in a new tab
                </span>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
