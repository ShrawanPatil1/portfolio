import type { Accent } from "../data/portfolio";

export interface AccentStyle {
  text: string;
  border: string;
  bg: string;
  gradient: string;
  glow: string;
  surface: string;
}

export const accentStyles: Record<Accent, AccentStyle> = {
  cyan: {
    text: "text-cyan-300",
    border: "border-cyan-400/25",
    bg: "bg-cyan-400/10",
    gradient: "from-cyan-400 to-sky-500",
    glow: "shadow-[0_24px_60px_-32px_rgba(34,211,238,0.55)]",
    surface: "from-cyan-500/15 via-slate-950 to-slate-950",
  },
  violet: {
    text: "text-violet-300",
    border: "border-violet-400/25",
    bg: "bg-violet-400/10",
    gradient: "from-violet-400 to-fuchsia-500",
    glow: "shadow-[0_24px_60px_-32px_rgba(167,139,250,0.55)]",
    surface: "from-violet-500/15 via-slate-950 to-slate-950",
  },
  emerald: {
    text: "text-emerald-300",
    border: "border-emerald-400/25",
    bg: "bg-emerald-400/10",
    gradient: "from-emerald-400 to-teal-500",
    glow: "shadow-[0_24px_60px_-32px_rgba(52,211,153,0.5)]",
    surface: "from-emerald-500/15 via-slate-950 to-slate-950",
  },
  amber: {
    text: "text-amber-300",
    border: "border-amber-400/25",
    bg: "bg-amber-400/10",
    gradient: "from-amber-400 to-orange-500",
    glow: "shadow-[0_24px_60px_-32px_rgba(251,191,36,0.5)]",
    surface: "from-amber-500/15 via-slate-950 to-slate-950",
  },
};
