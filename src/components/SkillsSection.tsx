import { useState } from 'react';
import {
  BarChart3,
  Bot,
  Briefcase,
  Database,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS: Record<string, typeof Database> = {
  'bi-modeling': BarChart3,
  'fabric-automation': Layers,
  'sql-analysis': Database,
  'governance-ba': ShieldCheck,
  'domain-platforms': Briefcase,
  'ai-collaborative': Bot,
};

type FilterMode = 'all' | 'core' | 'supporting';

export function SkillsSection() {
  const [filter, setFilter] = useState<FilterMode>('all');

  const coreCategories = SKILL_CATEGORIES.filter((c) => c.tier === 'core');
  const supportingCategories = SKILL_CATEGORIES.filter((c) => c.tier === 'supporting');

  const showCore = filter === 'all' || filter === 'core';
  const showSupporting = filter === 'all' || filter === 'supporting';

  return (
    <section id="expertise" className="relative bg-[#0A1120] py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between lg:mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
              04 · Technical Skills Matrix
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-white sm:text-4xl lg:text-5xl">
              Production depth, clearly <span className="italic text-sky-300">separated</span> from exposure.
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="inline-flex w-fit rounded-xl border border-slate-800 bg-[#0d1629] p-1">
            {[
              { id: 'all', label: 'Full Matrix' },
              { id: 'core', label: 'Core Production' },
              { id: 'supporting', label: 'AI & Collaborative' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id as FilterMode)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all sm:text-sm ${
                    active
                      ? 'bg-blue-600 text-white shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tier 1: Core Production Expertise */}
        {showCore && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                <h3 className="text-lg font-semibold text-white sm:text-xl">
                  Core Production Expertise
                </h3>
              </div>
              <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 font-mono text-[11px] text-sky-300">
                Hands-On Daily Production Delivery
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
              {coreCategories.map((group, idx) => {
                const Icon = CATEGORY_ICONS[group.id] ?? Database;
                const colSpan =
                  idx < 3
                    ? 'lg:col-span-2'
                    : idx === 3
                      ? 'lg:col-span-3'
                      : 'md:col-span-2 lg:col-span-3';
                return (
                  <div
                    key={group.id}
                    className={`reveal-card rounded-2xl border border-slate-800/90 bg-[#0d1629]/85 p-6 transition-colors hover:border-sky-500/40 ${colSpan}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-[11px] text-slate-500">
                        {group.items.length} skills
                      </span>
                    </div>

                    <h4 className="mt-4 text-lg font-semibold text-white">{group.category}</h4>
                    <p className="mt-1 text-xs text-slate-400">{group.summary}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-slate-800 bg-[#070d19] px-2.5 py-1.5 text-xs font-medium text-slate-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tier 2: Supporting & Collaborative Exposure */}
        {showSupporting && (
          <div className={showCore ? 'mt-12 space-y-5' : 'space-y-5'}>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-amber-300" />
                <h3 className="text-lg font-semibold text-white sm:text-xl">
                  Supporting &amp; Collaborative Exposure
                </h3>
              </div>
              <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 font-mono text-[11px] text-slate-300">
                UAT POCs · Cross-Team Engineering · Estimation
              </span>
            </div>

            {supportingCategories.map((group) => {
              const Icon = CATEGORY_ICONS[group.id] ?? Bot;
              return (
                <div
                  key={group.id}
                  className="reveal-card rounded-2xl border border-slate-800/90 bg-[#0c1425]/85 p-6 sm:p-8"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-sky-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-white">{group.category}</h4>
                        <p className="mt-1 text-sm text-slate-400">{group.summary}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 rounded-xl border border-slate-800/90 bg-[#070d19]/90 px-4 py-3 text-sm text-slate-200"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
