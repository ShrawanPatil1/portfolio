import { useEffect, useState } from "react";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { navItems, profile } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";
import { assetUrl } from "../lib/assets";

const sectionIds = navItems.map((item) => item.id);

export function Navbar() {
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 12);
      setProgress(docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-white/[0.07] bg-[#050913]/85 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-3" aria-label="Shrawan Patil — back to top">
          <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl border border-cyan-300/30 bg-slate-900 ring-1 ring-white/10 transition duration-300 group-hover:border-cyan-300/60 group-hover:ring-cyan-300/30">
            <img
              src={assetUrl("images/shrawan-patil-avatar.jpg")}
              alt=""
              width={36}
              height={36}
              className="h-full w-full object-cover"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-sm font-semibold tracking-tight text-slate-100">
              Shrawan Patil
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
              AI / ML Engineer
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={`rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                active === item.id
                  ? "bg-white/[0.07] text-cyan-200"
                  : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-100"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-300/40 hover:bg-cyan-400/10 hover:text-cyan-100 sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Résumé
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/[0.08] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-white/[0.07] bg-[#050913]/95 px-5 pb-5 pt-3 backdrop-blur-xl md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                aria-current={active === item.id ? "true" : undefined}
                className={`flex items-center justify-between rounded-xl px-3 py-3 text-sm transition-colors ${
                  active === item.id
                    ? "bg-white/[0.06] text-cyan-200"
                    : "text-slate-300 hover:bg-white/[0.04] hover:text-slate-50"
                }`}
              >
                {item.label}
                <ArrowUpRight className="h-4 w-4 text-slate-600" aria-hidden="true" />
              </a>
            ))}
          </nav>
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-300/25 bg-cyan-400/10 px-4 py-3 text-sm font-medium text-cyan-100"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            View résumé
          </a>
        </div>
      ) : null}

      <div className="absolute inset-x-0 bottom-0 h-px bg-white/[0.04]" aria-hidden="true">
        <div
          className="h-full origin-left bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </header>
  );
}
