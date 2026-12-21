import type { Project } from "../data/portfolio";
import { accentStyles } from "../lib/accents";

interface VisualProps {
  /** Extra right padding in the modal so the close button never covers header content. */
  insetRight?: boolean;
}

const insetStyle = (insetRight?: boolean) =>
  insetRight ? { paddingRight: "4rem" } : undefined;

/** Decorative, project-specific artwork used on cards and in the case-study modal. */
export function ProjectVisual({
  project,
  insetRight = false,
}: {
  project: Project;
  insetRight?: boolean;
}) {
  const accent = accentStyles[project.accent];

  return (
    <div
      aria-hidden="true"
      className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${accent.surface}`}
    >
      <div className="bg-dots absolute inset-0 opacity-40" />
      <div
        className={`absolute -right-16 -top-20 h-56 w-56 rounded-full bg-gradient-to-br ${accent.gradient} opacity-20 blur-3xl`}
      />
      {project.id === "maritime" ? <MaritimeVisual /> : null}
      {project.id === "churn" ? <ChurnVisual insetRight={insetRight} /> : null}
      {project.id === "retail" ? <RetailVisual insetRight={insetRight} /> : null}
      {project.id === "robot" ? <RobotVisual insetRight={insetRight} /> : null}
    </div>
  );
}

function MaritimeVisual() {
  return (
    <div className="absolute inset-0">
      <svg
        viewBox="0 0 400 200"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="ocean-glow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0e7490" stopOpacity="0.35" />
            <stop offset="1" stopColor="#082f49" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <rect width="400" height="200" fill="url(#ocean-glow)" />
        {[40, 80, 120, 160, 200, 240, 280, 320, 360].map((x) => (
          <line
            key={`v${x}`}
            x1={x}
            y1="0"
            x2={x}
            y2="200"
            stroke="#67e8f9"
            strokeOpacity="0.08"
          />
        ))}
        {[40, 80, 120, 160].map((y) => (
          <line
            key={`h${y}`}
            x1="0"
            y1={y}
            x2="400"
            y2={y}
            stroke="#67e8f9"
            strokeOpacity="0.08"
          />
        ))}

        <circle
          cx="265"
          cy="110"
          r="28"
          fill="none"
          stroke="#67e8f9"
          strokeOpacity="0.3"
          strokeDasharray="3 4"
        />
        <circle
          cx="265"
          cy="110"
          r="56"
          fill="none"
          stroke="#67e8f9"
          strokeOpacity="0.17"
          strokeDasharray="3 5"
        />
        <circle
          cx="265"
          cy="110"
          r="84"
          fill="none"
          stroke="#67e8f9"
          strokeOpacity="0.1"
          strokeDasharray="3 6"
        />
        <line x1="265" y1="110" x2="300" y2="75" stroke="#67e8f9" strokeOpacity="0.35" />
        <circle cx="265" cy="110" r="2.5" fill="#67e8f9" />

        <g transform="translate(112 58)">
          <rect
            x="-10"
            y="-12"
            width="72"
            height="46"
            rx="4"
            fill="#22d3ee"
            fillOpacity="0.06"
            stroke="#22d3ee"
            strokeOpacity="0.8"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          <text x="-10" y="-17" fontSize="8" fontFamily="monospace" fill="#a5f3fc">
            ship 0.94
          </text>
          <polygon
            points="10,18 16,8 42,8 48,18 42,26 16,26"
            fill="#0e7490"
            stroke="#67e8f9"
            strokeWidth="1.2"
          />
          <rect x="21" y="2" width="15" height="7" rx="1.5" fill="#67e8f9" fillOpacity="0.75" />
          <line x1="16" y1="13" x2="42" y2="13" stroke="#a5f3fc" strokeOpacity="0.6" />
        </g>

        <g transform="translate(192 114) scale(0.82)">
          <rect
            x="-10"
            y="-12"
            width="72"
            height="46"
            rx="4"
            fill="#22d3ee"
            fillOpacity="0.06"
            stroke="#22d3ee"
            strokeOpacity="0.7"
            strokeWidth="1.1"
            strokeDasharray="4 3"
          />
          <text x="-10" y="-17" fontSize="9" fontFamily="monospace" fill="#a5f3fc">
            ship 0.89
          </text>
          <polygon
            points="10,18 16,8 42,8 48,18 42,26 16,26"
            fill="#0e7490"
            stroke="#67e8f9"
            strokeWidth="1.4"
          />
          <rect x="21" y="2" width="15" height="7" rx="1.5" fill="#67e8f9" fillOpacity="0.75" />
        </g>

        <g transform="translate(250 62) scale(0.62)">
          <rect
            x="-10"
            y="-12"
            width="72"
            height="46"
            rx="4"
            fill="#a78bfa"
            fillOpacity="0.07"
            stroke="#c4b5fd"
            strokeOpacity="0.75"
            strokeWidth="1.4"
            strokeDasharray="5 3.5"
          />
          <text x="-10" y="-18" fontSize="11" fontFamily="monospace" fill="#ddd6fe">
            ship 0.86
          </text>
          <polygon
            points="10,18 16,8 42,8 48,18 42,26 16,26"
            fill="#5b21b6"
            stroke="#c4b5fd"
            strokeWidth="1.5"
          />
          <rect x="21" y="2" width="15" height="7" rx="1.5" fill="#c4b5fd" fillOpacity="0.8" />
        </g>
      </svg>

      <span className="absolute left-4 top-3.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-slate-300/90 sm:left-5 sm:top-4 sm:text-[9px]">
        Satellite tile · 512×512
      </span>
      <div className="absolute inset-x-4 bottom-3.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-[8.5px] uppercase tracking-[0.08em] sm:inset-x-5 sm:bottom-4 sm:text-[9px]">
        <span className="text-cyan-200/90">Global NMS · IoU 0.45</span>
        <span className="text-slate-300/80">YOLOv8n · 128 px overlap</span>
      </div>
    </div>
  );
}

const churnBars = [
  { label: "LogReg", value: "0.846", height: 70, best: true },
  { label: "HistGB", value: "0.837", height: 55, best: false },
  { label: "RForest", value: "0.823", height: 38, best: false },
];

function ChurnVisual({ insetRight }: VisualProps) {
  return (
    <div
      className="absolute inset-0 flex flex-col p-4 sm:p-5"
      style={insetStyle(insetRight)}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate-400">
          5-fold CV ROC-AUC
        </span>
        <span className="shrink-0 rounded-full border border-violet-400/30 bg-violet-400/10 px-2 py-0.5 font-mono text-[9px] text-violet-200">
          Test 0.841
        </span>
      </div>

      <div className="mt-auto">
        <div className="flex h-[70px] items-end gap-4 sm:gap-7">
          {churnBars.map((bar) => (
            <div
              key={bar.label}
              className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
            >
              <span
                className={`font-mono text-[10px] ${
                  bar.best ? "text-violet-200" : "text-slate-400"
                }`}
              >
                {bar.value}
              </span>
              <div
                style={{ height: `${bar.height}px` }}
                className={`w-full max-w-[54px] rounded-t-md ${
                  bar.best
                    ? "bg-gradient-to-t from-violet-500/60 to-violet-300 shadow-[0_0_24px_-4px_rgba(167,139,250,0.65)]"
                    : "bg-gradient-to-t from-slate-700/80 to-slate-500/70"
                }`}
              />
            </div>
          ))}
        </div>
        <div className="mt-2 flex gap-4 border-t border-white/10 pt-2 sm:gap-7">
          {churnBars.map((bar) => (
            <span
              key={bar.label}
              className={`flex-1 text-center font-mono text-[9px] ${
                bar.best ? "text-violet-200" : "text-slate-500"
              }`}
            >
              {bar.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function RetailVisual({ insetRight }: VisualProps) {
  return (
    <div
      className="absolute inset-0 flex flex-col justify-between gap-2 p-4 sm:p-5"
      style={insetStyle(insetRight)}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate-400">
            Revenue analyzed
          </p>
          <p className="mt-0.5 font-display text-2xl font-semibold tracking-tight text-emerald-200">
            £17.07M
          </p>
        </div>
        <div className="space-y-1 text-right font-mono text-[9px] leading-relaxed text-slate-500">
          <p>
            <span className="text-slate-200">36,639</span> orders
          </p>
          <p>
            <span className="text-slate-200">£465.98</span> avg order
          </p>
          <p>
            <span className="text-slate-200">5,861</span> customers
          </p>
        </div>
      </div>

      <svg viewBox="0 0 300 54" preserveAspectRatio="none" className="h-10 w-full">
        <defs>
          <linearGradient id="retail-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#34d399" stopOpacity="0.35" />
            <stop offset="1" stopColor="#34d399" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,42 C18,40 28,28 46,31 C64,34 74,20 94,24 C112,28 124,16 144,20 C164,24 174,36 196,31 C216,26 228,12 250,15 C270,18 284,7 300,5 L300,54 L0,54 Z"
          fill="url(#retail-area)"
        />
        <path
          d="M0,42 C18,40 28,28 46,31 C64,34 74,20 94,24 C112,28 124,16 144,20 C164,24 174,36 196,31 C216,26 228,12 250,15 C270,18 284,7 300,5"
          fill="none"
          stroke="#34d399"
          strokeWidth="1.8"
        />
      </svg>

      <div className="flex flex-wrap gap-1">
        {[
          ["Champion", "1,172"],
          ["Loyal", "1,118"],
          ["Potential", "1,217"],
          ["At risk", "2,354"],
        ].map(([label, count]) => (
          <span
            key={label}
            className="rounded-md border border-emerald-300/15 bg-emerald-400/[0.06] px-1.5 py-0.5 font-mono text-[8.5px] text-emerald-100/80"
          >
            {label} {count}
          </span>
        ))}
      </div>
    </div>
  );
}

const robotBlocks = [
  { color: "from-rose-400 to-amber-400", box: "border-amber-300/70", text: "text-amber-200", score: "0.97" },
  { color: "from-emerald-400 to-teal-400", box: "border-emerald-300/70", text: "text-emerald-200", score: "0.95" },
  { color: "from-sky-400 to-indigo-400", box: "border-sky-300/70", text: "text-sky-200", score: "0.98" },
  { color: "from-violet-400 to-fuchsia-400", box: "border-violet-300/70", text: "text-violet-200", score: "0.93" },
];

function RobotVisual({ insetRight }: VisualProps) {
  return (
    <div
      className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5"
      style={insetStyle(insetRight)}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate-400">
          OpenCV · live color detection
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Running
        </span>
      </div>

      <div className="flex items-center justify-center gap-3 sm:gap-5">
        {robotBlocks.map((block) => (
          <div key={block.score} className="relative">
            <span
              className={`absolute -top-4 left-0 font-mono text-[8px] ${block.text}`}
            >
              {block.score}
            </span>
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-lg border border-dashed ${block.box} bg-white/[0.03]`}
            >
              <div
                className={`h-7 w-7 rounded-md bg-gradient-to-br ${block.color} shadow-lg`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-1.5 font-mono text-[9px] text-slate-500">
        <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-slate-300">
          Camera frame
        </span>
        <span aria-hidden="true">→</span>
        <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-slate-300">
          OpenCV classify
        </span>
        <span aria-hidden="true">→</span>
        <span className="rounded-md border border-amber-300/20 bg-amber-400/[0.07] px-2 py-1 text-amber-200">
          Arm sorts
        </span>
      </div>
    </div>
  );
}
