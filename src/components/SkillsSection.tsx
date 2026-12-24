import { useState } from 'react';
import { BarChart3, Database, GitBranch, Layers, ShieldCheck } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

const CATEGORY_ICONS: Record<string, typeof Database> = {
  'data-analysis': Database,
  'business-intelligence': BarChart3,
  'data-platforms': Layers,
  'data-modeling': GitBranch,
  'data-quality': ShieldCheck,
};

export function SkillsSection() {
  const [activeId, setActiveId] = useState<string>(SKILL_GROUPS[0].id);
  const activeGroup = SKILL_GROUPS.find((g) => g.id === activeId) ?? SKILL_GROUPS[0];

  return (
    <section id="expertise" className="relative bg-[#0A1120] py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between lg:mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
              02 · Technical Expertise
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-white sm:text-4xl lg:text-5xl">
              Precision analytics, from <span className="italic text-sky-300">OneLake</span> to executive decisions.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Production capabilities across SQL, Power BI, DAX, and Microsoft Fabric—proven on 100M+ financial and operational records.
          </p>
        </div>

        {/* Interactive Category Selector (horizontal scroll bar on mobile, wrapping tabs on desktop) */}
        <div
          className="no-scrollbar mb-6 flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:mb-10 sm:flex-wrap sm:gap-2.5 sm:overflow-visible sm:pb-0"
          role="tablist"
          aria-label="Technical skill categories"
        >
          {SKILL_GROUPS.map((group) => {
            const Icon = CATEGORY_ICONS[group.id] ?? Database;
            const isActive = group.id === activeId;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(group.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-all sm:gap-2.5 sm:px-4 sm:py-2.5 sm:text-sm ${
                  isActive
                    ? 'border-sky-400/60 bg-blue-600/15 text-white shadow-lg shadow-blue-950/30'
                    : 'border-slate-800 bg-[#0d1629] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-sky-400' : 'text-slate-500'}`} />
                <span>{group.category}</span>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Detail Panel */}
        <div className="rounded-3xl border border-slate-800/90 bg-[#0d1629]/80 p-6 sm:p-10">
          <div className="mb-8 flex flex-col gap-2 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-2xl font-semibold text-white">{activeGroup.category}</h3>
              <p className="mt-1 text-sm text-slate-400">{activeGroup.tagline}</p>
            </div>
            <span className="w-fit rounded-full border border-slate-700 bg-slate-900 px-3 py-1 font-mono text-xs text-sky-300">
              {activeGroup.skills.length} Core Capabilities
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {activeGroup.skills.map((skill) => (
              <div
                key={skill.name}
                className="group rounded-2xl border border-slate-800/80 bg-[#0A1120]/90 p-5 transition-all duration-300 hover:border-sky-500/40 hover:bg-[#0f192d]"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-semibold text-slate-100 transition-colors group-hover:text-sky-300">
                    {skill.name}
                  </h4>
                  <span className="h-2 w-2 rounded-full bg-slate-700 transition-colors group-hover:bg-sky-400" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{skill.context}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Compact All-Stack Overview Strip (hidden on mobile to reduce clutter) */}
        <div className="mt-8 hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-5">
          {SKILL_GROUPS.map((group) => {
            const Icon = CATEGORY_ICONS[group.id] ?? Database;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveId(group.id)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  group.id === activeId
                    ? 'border-sky-500/50 bg-[#0f1b31]'
                    : 'border-slate-800/70 bg-[#0b1322] hover:border-slate-700'
                }`}
              >
                <Icon className="h-4 w-4 text-sky-400" />
                <p className="mt-3 text-sm font-semibold text-slate-100">{group.category}</p>
                <p className="mt-1 font-mono text-[11px] text-slate-400">
                  {group.skills.map((s) => s.name.split(' ')[0]).join(' · ')}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
