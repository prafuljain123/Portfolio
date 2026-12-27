import { Award, BookOpen, ExternalLink, GraduationCap, Quote, ShieldCheck } from 'lucide-react';
import {
  ABOUT_BIO,
  ABOUT_PHOTO,
  CORE_VALUE_PILLARS,
  EDUCATION,
} from '../data/portfolioData';
import { EditorialPhoto } from './EditorialPhoto';

export function AboutSection() {
  return (
    <section id="about" className="relative bg-[#070D19] py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between lg:mb-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
              01 · About Me
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-white sm:text-4xl lg:text-5xl">
              Built on accuracy, ownership, and <span className="italic text-sky-300">business adoption</span>.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Sitting at the intersection of business analysis and Microsoft Fabric delivery, turning complex financial data into reliable daily decisions.
          </p>
        </div>

        <div className="editorial-rule mb-10 sm:mb-16" />

        <div className="grid gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Editorial Portrait */}
          <div className="min-w-0 lg:col-span-5">
            <div className="mx-auto max-w-[260px] sm:max-w-sm lg:sticky lg:top-28 lg:mx-0 lg:max-w-[390px]">
              <EditorialPhoto
                src={ABOUT_PHOTO.src}
                alt={ABOUT_PHOTO.alt}
                caption={ABOUT_PHOTO.caption}
                subcaption={ABOUT_PHOTO.subcaption}
                aspectClass="aspect-[4/5]"
                className="reveal-card"
              />
            </div>
          </div>

          {/* Professional Bio & Core Value Pillars */}
          <div className="flex min-w-0 flex-col justify-between gap-10 lg:col-span-7">
            <div className="reveal-up space-y-5">
              {ABOUT_BIO.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'text-xl leading-relaxed text-slate-100 sm:text-2xl sm:leading-relaxed'
                      : 'text-base leading-relaxed text-slate-300'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Core Value Pillars (3 Visual Cards) */}
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
                Core Value Pillars
              </p>
              <div className="grid gap-4 sm:grid-cols-1">
                {CORE_VALUE_PILLARS.map((item, idx) => (
                  <div
                    key={item.title}
                    className="reveal-up rounded-2xl border border-slate-800/80 bg-[#0c1526]/80 p-6 transition-colors hover:border-sky-500/35"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-500/10 font-mono text-xs text-sky-300">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-white">{item.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Recognition Strip */}
            <div className="reveal-up grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-800/80 bg-[#0c1526]/80 p-6">
                <div className="flex items-center gap-2.5 text-sky-400">
                  <GraduationCap className="h-4 w-4" />
                  <span className="font-mono text-xs uppercase tracking-widest">Education</span>
                </div>
                <p className="mt-3 text-base font-semibold text-white">{EDUCATION.degree}</p>
                <p className="mt-1 text-sm text-slate-400">{EDUCATION.institution}</p>
                <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300">
                  <span className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-sky-300">
                    {EDUCATION.grade}
                  </span>
                  <span className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1">
                    {EDUCATION.honors}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800/80 bg-[#0c1526]/80 p-6">
                <div className="flex items-center gap-2.5 text-sky-400">
                  <Award className="h-4 w-4" />
                  <span className="font-mono text-xs uppercase tracking-widest">Recognition</span>
                </div>
                <p className="mt-3 text-base font-semibold text-white">
                  3x Client Appreciation &amp; 2x “Pat on the Back”
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Recognized by US wealth management stakeholders (2025-2026) and twice at Hexaview Technologies for greenfield BI ownership and DirectLake delivery.
                </p>
                <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-sky-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>5 Microsoft Certifications</span>
                </div>
              </div>
            </div>

            {/* Publication & Peer Recommendations */}
            <div className="reveal-up grid gap-5 sm:grid-cols-2">
              <a
                href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4833689"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-slate-800/80 bg-[#0c1526]/80 p-6 transition-colors hover:border-sky-500/40"
              >
                <div className="flex items-center justify-between text-sky-400">
                  <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
                    <BookOpen className="h-4 w-4" />
                    Published Research
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-70 transition-opacity group-hover:opacity-100" />
                </div>
                <p className="mt-3 text-sm font-semibold text-white group-hover:text-sky-300">
                  Ground Control Station Software for Real-Time Telemetry Analytics
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  ICICC 2024 · Elsevier SSRN (DOI: 10.2139/ssrn.4833689) · ISRO CanSat Project
                </p>
              </a>

              <div className="rounded-2xl border border-slate-800/80 bg-[#0c1526]/80 p-6">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sky-400">
                  <Quote className="h-4 w-4" />
                  Peer Endorsement
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-300">
                  “Dependable, proactive, and always ready to take end-to-end ownership across Microsoft Fabric, Power BI, and enterprise analytics. Bridges client requirements and Data Engineering seamlessly to deliver accurate, production-ready reporting on schedule.”
                </p>
                <p className="mt-3 font-mono text-[11px] text-slate-400">
                  Delivery &amp; Engineering Colleagues · Hexaview Technologies
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
