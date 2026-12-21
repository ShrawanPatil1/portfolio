import { ArrowDown, ArrowUpRight, Download, Mail, Trophy } from "lucide-react";
import { heroStats, profile } from "../data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { NeuralBackground } from "./NeuralBackground";
import { Reveal } from "./Reveal";

const code = {
  keyword: "text-violet-300",
  module: "text-sky-300",
  fn: "text-cyan-200",
  string: "text-emerald-300",
  dim: "text-slate-500",
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28 sm:pb-24 sm:pt-32"
    >
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <NeuralBackground className="absolute inset-0 h-full w-full opacity-50 [mask-image:linear-gradient(to_bottom,black_40%,transparent_95%)]" />
      <div
        aria-hidden="true"
        className="animate-drift absolute -left-32 top-16 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-drift absolute -right-24 top-40 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl [animation-delay:-6s]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-x-12 gap-y-24 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-12">
        <div className="min-w-0">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3.5 py-1.5 font-mono text-[10px] uppercase leading-none tracking-[0.12em] text-emerald-300 sm:text-[11px]">
              <span aria-hidden="true" className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {profile.availability}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.24em] text-slate-400">
              {profile.name} <span className="text-slate-600">·</span> Pune, India
            </p>
            <h1 className="mt-4 font-display text-[2.35rem] font-semibold leading-[1.05] tracking-tight text-slate-50 sm:text-6xl lg:text-[4rem]">
              Building <span className="text-gradient">AI systems</span> that ship
              <span className="text-cyan-300">.</span>
            </h1>
          </Reveal>

          <Reveal delay={150}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              {profile.intro}
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition duration-200 hover:brightness-110"
              >
                Explore projects
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="glass-soft inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-slate-100 transition duration-200 hover:border-cyan-300/35 hover:bg-white/[0.06]"
              >
                <Download className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                Download résumé
              </a>
              <div className="flex items-center gap-2 sm:ml-1">
                {[
                  { href: profile.github, label: "GitHub profile", Icon: GithubIcon },
                  { href: profile.linkedin, label: "LinkedIn profile", Icon: LinkedinIcon },
                  { href: `mailto:${profile.email}`, label: "Send an email", Icon: Mail },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                    aria-label={label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition duration-200 hover:border-cyan-300/35 hover:bg-cyan-400/10 hover:text-cyan-100"
                  >
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <dl className="mt-11 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/[0.07] pt-7 sm:grid-cols-4">
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-[1.7rem]">
                    {stat.value}
                  </dd>
                  <dd className="mt-1 font-mono text-[10px] uppercase leading-snug tracking-[0.1em] text-slate-500">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={180} className="relative min-w-0">
          <div className="relative mx-auto w-full min-w-0 max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-cyan-500/15 via-transparent to-violet-500/20 blur-2xl"
            />

            <div className="glass relative overflow-hidden rounded-2xl">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">churn_pipeline.py</span>
                <span className="rounded-md border border-violet-400/20 bg-violet-400/10 px-2 py-0.5 font-mono text-[10px] text-violet-200">
                  Python
                </span>
              </div>

              <pre className="overflow-x-auto p-5 font-mono text-[11.5px] leading-6 text-slate-300 sm:text-[12.5px]">
                <code>
                  <span className={code.keyword}>from</span>{" "}
                  <span className={code.module}>sklearn.pipeline</span>{" "}
                  <span className={code.keyword}>import</span>{" "}
                  <span className="text-slate-100">Pipeline</span>
                  {"\n"}
                  <span className={code.keyword}>from</span>{" "}
                  <span className={code.module}>sklearn.linear_model</span>{" "}
                  <span className={code.keyword}>import</span>{" "}
                  <span className="text-slate-100">LogisticRegression</span>
                  {"\n\n"}
                  <span className="text-slate-100">model</span> ={" "}
                  <span className={code.fn}>Pipeline</span>([{"\n"}
                  {"    "}(<span className={code.string}>"prep"</span>, preprocessor),{" "}
                  <span className={code.dim}># impute → scale → one-hot</span>
                  {"\n"}
                  {"    "}(<span className={code.string}>"clf"</span>,{" "}
                  <span className={code.fn}>LogisticRegression</span>(
                  <span className={code.string}>class_weight</span>=
                  <span className={code.string}>"balanced"</span>)),{"\n"}
                  {"    "}])
                  {"\n"}
                  <span className="text-slate-100">model</span>.
                  <span className={code.fn}>fit</span>(X_train, y_train)
                  <span className={code.dim}>  # 5-fold CV → 0.846</span>
                  {"\n\n"}
                  <span className={code.dim}># held-out test</span>
                  {"\n"}
                  <span className="text-slate-100">roc_auc</span> ={" "}
                  <span className="text-cyan-200">0.841</span>{" "}
                  <span className="text-emerald-300">✓</span>
                  {"\n"}
                  <span className="text-slate-100">recall</span>  ={" "}
                  <span className="text-cyan-200">0.783</span>{" "}
                  <span className="text-emerald-300">✓</span>
                  <span className="animate-caret ml-1 inline-block h-4 w-[7px] translate-y-[2px] bg-cyan-300" />
                </code>
              </pre>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/[0.07] bg-white/[0.02] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.1em] text-slate-500">
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  Serving via FastAPI
                </span>
                <span>POST /predict</span>
                <span>Docker ready</span>
              </div>
            </div>

            <div className="glass animate-float-slow absolute -top-24 right-0 z-10 rounded-xl px-3.5 py-3 sm:-right-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500">
                Held-out ROC-AUC
              </p>
              <p className="mt-0.5 font-display text-2xl font-semibold tracking-tight text-cyan-300">
                0.841
              </p>
              <p className="text-[10px] text-slate-500">7,043 customers scored</p>
            </div>

            <div className="glass animate-float-delayed absolute -bottom-16 -left-2 z-10 flex items-center gap-3 rounded-xl px-3.5 py-3 sm:-left-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-400/25 bg-amber-400/10 text-amber-300">
                <Trophy className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-xs font-semibold text-slate-100">
                  QCFI–CCQC 2025
                </p>
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-amber-300/80">
                  Gold Medal · Industry 4.0
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <a
        href="#about"
        aria-label="Skip to about section"
        className="glass-soft absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500 transition-colors hover:text-cyan-200 lg:inline-flex"
      >
        Scroll to explore
        <ArrowUpRight className="h-3 w-3 rotate-[135deg]" aria-hidden="true" />
      </a>
    </section>
  );
}
