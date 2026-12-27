import { useState } from 'react';
import { Award, Building2, Calendar, CheckCircle2, MapPin, Users, X } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export function ExperienceSection() {
  const [awardOpen, setAwardOpen] = useState(false);

  return (
    <section id="experience" className="relative bg-[#0A1120] py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between lg:mb-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
              02 · Experience &amp; Career Progression
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-white sm:text-4xl lg:text-5xl">
              From fresher to <span className="italic text-sky-300">Greenfield BI Owner</span>.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/90 px-3.5 py-1.5">
              <Calendar className="h-3.5 w-3.5 text-sky-400" />
              {EXPERIENCE.period}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/90 px-3.5 py-1.5">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              {EXPERIENCE.location}
            </span>
          </div>
        </div>

        {/* Role & Recognition Banner */}
        <div className="reveal-up mb-14 flex flex-col justify-between gap-6 rounded-3xl border border-slate-800/90 bg-gradient-to-br from-[#0e1930] to-[#0A1120] p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/10 text-sky-300">
                <Building2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white sm:text-2xl">{EXPERIENCE.role}</h3>
                <p className="mt-1 text-sm text-slate-300">
                  {EXPERIENCE.company}, {EXPERIENCE.location} · {EXPERIENCE.period}
                </p>
              </div>
            </div>

            <div className="inline-flex items-start gap-2.5 rounded-xl border border-sky-500/25 bg-sky-500/10 px-4 py-2.5 text-sm text-sky-200">
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
              <span>{EXPERIENCE.recognitionSummary}</span>
            </div>
          </div>

          {/* Inline Small Frame for Pat on the Back Award */}
          <button
            type="button"
            onClick={() => setAwardOpen(true)}
            className="group relative w-full shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-slate-700/80 bg-[#070d19] text-left transition-all hover:border-sky-400/60 sm:w-56"
            aria-label="View Pat on the Back Award photo in full screen"
          >
            <img
              src="photos/Pat on the back award.jpg"
              alt="Praful Jain receiving the Pat on the Back Award at Hexaview Technologies"
              loading="lazy"
              className="aspect-[4/4] w-full object-cover object-[50%_58%] transition-transform duration-500 group-hover:scale-105"
            />
            <div className="flex items-center justify-between border-t border-slate-800 bg-[#0b1324] px-3 py-2 text-[11px]">
              <span className="font-mono text-sky-300">Pat on the Back Award</span>
              <span className="text-slate-400 group-hover:text-white">Zoom</span>
            </div>
          </button>
        </div>

        {/* 3-Stage Career Progression Timeline */}
        <div className="relative pl-0 sm:pl-10">
          {/* Timeline Track */}
          <div
            className="absolute top-2 bottom-2 left-4 hidden w-[2px] bg-slate-800 sm:block"
            aria-hidden="true"
          >
            <div className="timeline-progress h-full w-full origin-top bg-gradient-to-b from-sky-400 via-blue-500 to-transparent" />
          </div>

          <div className="space-y-6 sm:space-y-8">
            {EXPERIENCE.stages.map((stage) => (
              <article
                key={stage.id}
                className={`reveal-up relative rounded-3xl border p-6 transition-all duration-300 sm:p-8 ${
                  stage.isCurrent
                    ? 'border-sky-500/45 bg-gradient-to-br from-[#0e1b33]/95 to-[#0c1526]/95 shadow-lg shadow-blue-950/25'
                    : 'border-slate-800/80 bg-[#0c1526]/85 hover:border-sky-500/35'
                }`}
              >
                {/* Timeline Node */}
                <span
                  className={`absolute top-8 -left-[31px] hidden h-3.5 w-3.5 rounded-full border-2 sm:block ${
                    stage.isCurrent
                      ? 'border-sky-300 bg-sky-400 ring-4 ring-sky-400/20'
                      : 'border-sky-400 bg-[#0A1120]'
                  }`}
                  aria-hidden="true"
                />

                <div className="flex flex-col gap-3 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${
                          stage.isCurrent
                            ? 'border border-sky-400/40 bg-sky-500/15 text-sky-300'
                            : 'border border-slate-700 bg-slate-900 text-slate-300'
                        }`}
                      >
                        {stage.stageLabel}
                      </span>
                      <span className="font-mono text-xs text-slate-400">{stage.period}</span>
                    </div>
                    <h4 className="mt-3 text-xl font-semibold text-white sm:text-2xl">
                      {stage.title}
                    </h4>
                    {stage.teamContext && (
                      <p className="mt-1.5 flex items-start gap-2 text-xs text-slate-400 sm:items-center">
                        <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400/80 sm:mt-0" />
                        <span>{stage.teamContext}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5 sm:max-w-xs sm:justify-end">
                    {stage.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-slate-700/80 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="mt-5 space-y-3">
                  {stage.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-sky-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Award Photo Lightbox */}
      {awardOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          data-lenis-prevent
          onClick={() => setAwardOpen(false)}
        >
          <div
            data-lenis-prevent
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-3xl border border-slate-700 bg-[#0A1120] p-5 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <span className="font-mono text-xs text-sky-400">Hexaview Technologies</span>
                <h3 className="text-lg font-semibold text-white">
                  “Pat on the Back” Award Recognition
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAwardOpen(false)}
                className="rounded-xl border border-slate-800 bg-slate-900 p-2 text-slate-400 hover:text-white"
                aria-label="Close award photo"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src="photos/Pat on the back award.jpg"
              alt="Praful Jain receiving the Pat on the Back Award at Hexaview Technologies"
              className="max-h-[75vh] w-full rounded-2xl border border-slate-800 bg-[#070d19] object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
