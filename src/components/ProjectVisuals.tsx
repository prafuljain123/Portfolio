import { ArrowRight, CheckCircle2, Cpu, Database, Layers, ShieldAlert } from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolioData';

interface ProjectVisualProps {
  type: ProjectCaseStudy['visualType'];
  compact?: boolean;
}

export function ProjectVisual({ type, compact = false }: ProjectVisualProps) {
  if (type === 'aum-dashboard') {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#070d19] p-3.5 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-1.5 text-[10px] font-mono text-slate-400 sm:text-[11px]">
          <span>SYNTHETIC WEALTH KPI PREVIEW</span>
          <span className="text-sky-400">Star Schema · DAX</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
          <div className="min-w-0 rounded-lg border border-slate-800/80 bg-[#0c1526] p-2 sm:p-2.5">
            <p className="text-[10px] text-slate-400">Total AUM</p>
            <p className="mt-0.5 font-mono text-xs font-semibold text-white sm:text-sm">$4.82B</p>
          </div>
          <div className="min-w-0 rounded-lg border border-slate-800/80 bg-[#0c1526] p-2 sm:p-2.5">
            <p className="text-[10px] text-slate-400">Net Inflow</p>
            <p className="mt-0.5 font-mono text-xs font-semibold text-sky-400 sm:text-sm">+$142M</p>
          </div>
          <div className="min-w-0 rounded-lg border border-slate-800/80 bg-[#0c1526] p-2 sm:p-2.5">
            <p className="text-[10px] text-slate-400">Liquidity</p>
            <p className="mt-0.5 font-mono text-xs font-semibold text-emerald-400 sm:text-sm">14.6%</p>
          </div>
        </div>
        {!compact && (
          <svg
            viewBox="0 0 360 90"
            className="mt-4 h-20 w-full"
            aria-label="Synthetic AUM trend chart"
          >
            <defs>
              <linearGradient id="aumFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 72 L45 64 L90 67 L135 50 L180 54 L225 38 L270 30 L315 24 L360 14 L360 90 L0 90 Z"
              fill="url(#aumFill)"
            />
            <path
              d="M0 72 L45 64 L90 67 L135 50 L180 54 L225 38 L270 30 L315 24 L360 14"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2"
            />
          </svg>
        )}
      </div>
    );
  }

  if (type === 'medallion-fabric') {
    const stages = [
      { label: 'Bronze', sub: 'CRM / API Raw', color: 'border-amber-500/40 text-amber-300' },
      { label: 'Silver', sub: 'Cleansed Delta', color: 'border-slate-500/50 text-slate-200' },
      { label: 'Gold', sub: 'Star Schema', color: 'border-sky-400/50 text-sky-300' },
      { label: 'DirectLake', sub: 'Power BI Live', color: 'border-blue-400/60 text-blue-300' },
    ];
    return (
      <div className="rounded-xl border border-slate-800 bg-[#070d19] p-3.5 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-1.5 text-[10px] font-mono text-slate-400 sm:text-[11px]">
          <span>ONELAKE MEDALLION FLOW</span>
          <span className="text-sky-400">100M+ Records</span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {stages.map((st, idx) => (
            <div key={st.label} className="relative flex items-center gap-1.5">
              <div className={`w-full rounded-lg border bg-[#0c1526] p-2.5 ${st.color}`}>
                <div className="flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 shrink-0" />
                  <span className="font-mono text-xs font-semibold">{st.label}</span>
                </div>
                <p className="mt-1 text-[10px] text-slate-400">{st.sub}</p>
              </div>
              {idx < stages.length - 1 && (
                <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 text-slate-600 sm:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'mcp-agent') {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#070d19] p-3.5 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-1.5 text-[10px] font-mono text-slate-400 sm:text-[11px]">
          <span>GOVERNED AI QUERY PATH</span>
          <span className="text-sky-400">Fabric Data Agents + MCP</span>
        </div>
        <div className="space-y-2 font-mono text-[11px] sm:text-xs">
          <div className="flex min-w-0 items-start gap-2 rounded-lg border border-slate-800 bg-[#0c1526] px-3 py-2 text-slate-300 sm:items-center">
            <Cpu className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400 sm:mt-0" />
            <span className="min-w-0 break-words sm:truncate">Prompt: “Compare Q3 AUM variance by advisor region”</span>
          </div>
          <div className="flex min-w-0 items-start gap-2 rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-2 text-sky-200 sm:items-center">
            <Database className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400 sm:mt-0" />
            <span className="min-w-0 break-words sm:truncate">MCP → Governed Semantic Model (RLS Enforced)</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-800 bg-[#070d19] p-3.5 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-1.5 text-[10px] font-mono text-slate-400 sm:text-[11px]">
        <span>RECONCILIATION GATE</span>
        <span className="text-emerald-400">Pre-Release Checks</span>
      </div>
      <div className="space-y-2 font-mono text-[11px] sm:text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#0c1526] px-3 py-2">
          <span className="flex items-center gap-2 text-slate-300">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            Source Ledger vs Gold Fact
          </span>
          <span className="text-emerald-400">0.00% Var</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#0c1526] px-3 py-2">
          <span className="flex items-center gap-2 text-slate-300">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-sky-400" />
            Duplicate Key &amp; Null Audit
          </span>
          <span className="text-sky-300">Passed</span>
        </div>
      </div>
    </div>
  );
}
