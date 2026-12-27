import { Compass, GitCompareArrows, Layers, ShieldCheck } from 'lucide-react';
import { HOW_I_WORK } from '../data/portfolioData';

const STEP_ICONS = [Compass, Layers, GitCompareArrows, ShieldCheck];

export function ApproachSection() {
  return (
    <section id="approach" className="relative bg-[#070D19] py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between lg:mb-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
              05 · Business Analysis &amp; Consulting Approach
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-white sm:text-4xl lg:text-5xl">
              How I <span className="italic text-sky-300">Work</span>: from discovery to daily adoption.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Consulting and financial services delivery goes beyond charts. It starts with clear business rules and ends with numbers leadership trusts.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {HOW_I_WORK.map((item, idx) => {
            const Icon = STEP_ICONS[idx] ?? Compass;
            return (
              <article
                key={item.step}
                className="reveal-card group flex flex-col justify-between rounded-3xl border border-slate-800/90 bg-[#0c1526]/85 p-6 transition-all duration-300 hover:border-sky-500/40 hover:bg-[#0f1a30] sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-300">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
                        Phase {item.step}
                      </span>
                    </div>
                    <span className="font-display text-3xl text-slate-700 transition-colors group-hover:text-sky-500/40">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                  {item.deliverables.map((deliv) => (
                    <span
                      key={deliv}
                      className="rounded-lg border border-slate-800 bg-[#070d19] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {deliv}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
