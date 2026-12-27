import {
  ArrowRight,
  BellRing,
  Bot,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  GitMerge,
  Layers,
  Lock,
  Mail,
  Zap,
} from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolioData';

interface ProjectVisualProps {
  type: ProjectCaseStudy['visualType'];
  compact?: boolean;
}

export function ProjectVisual({ type, compact = false }: ProjectVisualProps) {
  if (type === 'enterprise-fabric') {
    const sources = [
      'Black Diamond Wealth',
      'Black Diamond Trust',
      'Charles Schwab',
      'Tamarac',
      'Salentica CRM',
    ];
    const dashboards = [
      'AUM / AUA Performance',
      'Asset Classification (Daily)',
      'Sales Pipeline',
      'Data Source Monitoring',
    ];

    return (
      <div className="rounded-xl border border-slate-800 bg-[#070d19] p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-slate-400 sm:text-[11px]">
          <span>ENTERPRISE ARCHITECTURE · 2017-2026 (10-YEAR DATASET)</span>
          <span className="text-sky-400">Gold Star Schema → DirectLake → ~250 Daily Users</span>
        </div>

        <div className={`grid gap-3 ${compact ? 'md:grid-cols-3' : 'sm:grid-cols-3'}`}>
          {/* 5 Wealth Platforms */}
          <div className="rounded-lg border border-slate-800/80 bg-[#0c1526] p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
              1 · 5 Wealth Sources
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {sources.map((src) => (
                <span
                  key={src}
                  className="rounded border border-slate-700/80 bg-slate-900/90 px-2 py-0.5 text-[10px] text-slate-300"
                >
                  {src}
                </span>
              ))}
            </div>
          </div>

          {/* Gold Layer & DirectLake */}
          <div className="rounded-lg border border-sky-500/35 bg-[#0c1526] p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-sky-300">
              2 · Gold Warehouse + DirectLake
            </p>
            <div className="mt-2 space-y-1.5 font-mono text-[10px] text-slate-300">
              <p className="rounded border border-slate-800 bg-[#070d19] px-2 py-1 text-sky-200">
                Dims: account · security · date · opportunity
              </p>
              <p className="rounded border border-slate-800 bg-[#070d19] px-2 py-1">
                Facts: Monthly AUM/AUA + Daily Snapshot
              </p>
            </div>
          </div>

          {/* 4 Core Dashboards */}
          <div className="rounded-lg border border-blue-500/35 bg-[#0c1526] p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-blue-300">
              3 · 4 Core Dashboards
            </p>
            <div className="mt-2 grid grid-cols-1 gap-1 text-[10px] text-slate-300">
              {dashboards.map((dash) => (
                <span key={dash} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-400" />
                  <span className="truncate">{dash}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'translytical-udf') {
    const steps = [
      { icon: Zap, label: 'Power BI Button', sub: 'Active Filters → Params', tone: 'border-sky-500/35 text-sky-300' },
      { icon: Layers, label: 'Fabric UDF', sub: 'Gold Semantic Model ID', tone: 'border-blue-500/40 text-blue-300' },
      { icon: FileSpreadsheet, label: 'Excel Invoice', sub: 'Formatted Multi-Section', tone: 'border-emerald-500/35 text-emerald-300' },
      { icon: Mail, label: 'Graph API', sub: 'On-Demand & Qtr-End', tone: 'border-slate-600 text-slate-200' },
    ];
    return (
      <div className="rounded-xl border border-slate-800 bg-[#070d19] p-3.5 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-1.5 font-mono text-[10px] text-slate-400 sm:text-[11px]">
          <span>TRANSLYTICAL TASK FLOW</span>
          <span className="text-sky-400">UDF + Graph API + Data Factory</span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div key={st.label} className="relative flex items-center gap-1.5">
                <div className={`w-full rounded-lg border bg-[#0c1526] p-2.5 ${st.tone}`}>
                  <div className="flex items-center gap-1.5">
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="font-mono text-[11px] font-semibold">{st.label}</span>
                  </div>
                  <p className="mt-1 text-[10px] text-slate-400">{st.sub}</p>
                </div>
                {idx < steps.length - 1 && (
                  <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 text-slate-600 sm:block" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (type === 'sql-dax-reconciliation') {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#070d19] p-3.5 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-1.5 font-mono text-[10px] text-slate-400 sm:text-[11px]">
          <span>SQL RECONCILIATION &amp; SEMI-ADDITIVE DAX</span>
          <span className="text-emerald-400">Zero Dropped Adjustments</span>
        </div>
        <div className="space-y-2 font-mono text-[11px]">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#0c1526] px-3 py-2">
            <span className="flex items-center gap-2 text-slate-300">
              <GitMerge className="h-3.5 w-3.5 shrink-0 text-sky-400" />
              FULL OUTER JOIN + LAG() BMV/EMV
            </span>
            <span className="text-emerald-400">RCA Resolved</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#0c1526] px-3 py-2">
            <span className="flex items-center gap-2 text-slate-300">
              <Database className="h-3.5 w-3.5 shrink-0 text-sky-400" />
              Jan-Jun Selection: Jan BMV · Jun EMV · Sum Flows
            </span>
            <span className="text-sky-300">Field Params</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'governance-automation') {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#070d19] p-3.5 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-1.5 font-mono text-[10px] text-slate-400 sm:text-[11px]">
          <span>IAM GOVERNANCE &amp; SHAREPOINT OPS</span>
          <span className="text-sky-400">~250 Users · Instant Alerts</span>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 font-mono text-[11px]">
          <div className="rounded-lg border border-slate-800 bg-[#0c1526] p-2.5 text-slate-300">
            <span className="flex items-center gap-1.5 text-sky-300">
              <Lock className="h-3.5 w-3.5 shrink-0" />
              Entra ID Security Groups
            </span>
            <p className="mt-1 text-[10px] text-slate-400">
              Regional Static RLS + Per-Report Item Access
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#0c1526] p-2.5 text-slate-300">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <BellRing className="h-3.5 w-3.5 shrink-0" />
              SharePoint → Teams Alert
            </span>
            <p className="mt-1 text-[10px] text-slate-400">
              Uploader + Filename + Exact Nested Path
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-800 bg-[#070d19] p-3.5 sm:p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-1.5 font-mono text-[10px] text-slate-400 sm:text-[11px]">
        <span>PIPELINE TUNING &amp; CONVERSATIONAL BI</span>
        <span className="text-sky-400">~30% Faster + UAT Agent POC</span>
      </div>
      <div className="space-y-2 font-mono text-[11px]">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#0c1526] px-3 py-2">
          <span className="flex items-center gap-2 text-slate-300">
            <Zap className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            Parallel Dim &amp; Fact Pipeline Execution
          </span>
          <span className="text-emerald-400">~30% Runtime Cut (Live)</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-2">
          <span className="flex items-center gap-2 text-sky-200">
            <Bot className="h-3.5 w-3.5 shrink-0 text-sky-400" />
            Fabric Data Agent → Semantic Model → M365 MCP
          </span>
          <span className="text-sky-300">UAT POC</span>
        </div>
      </div>
    </div>
  );
}
