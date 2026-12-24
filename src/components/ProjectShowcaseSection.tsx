import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisuals';

export function ProjectShowcaseSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="projects" className="relative bg-[#070D19] py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between lg:mb-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
              05 · Selected Case Studies
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-white sm:text-4xl lg:text-5xl">
              Production systems &amp; <span className="italic text-sky-300">analytical</span> impact.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Real enterprise architectures and BI deliverables from financial services workflows, demonstrated with sanitized data.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="reveal-card group flex min-w-0 cursor-pointer flex-col justify-between rounded-3xl border border-slate-800/90 bg-[#0c1526]/90 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/45 hover:bg-[#0f1a30] sm:p-8"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                  <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
                    {project.code}
                  </span>
                  <span className="rounded-full border border-slate-700/80 bg-slate-900 px-3 py-1 text-[11px] text-slate-300">
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-sky-300 sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-slate-400">{project.subtitle}</p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">{project.overview}</p>

                <div className="mt-6">
                  <ProjectVisual type={project.visualType} compact />
                </div>
              </div>

              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-[#070d19] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-slate-400">{project.sanitizedNote}</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 transition-transform group-hover:translate-x-0.5">
                    Inspect Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Expandable Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-700/80 bg-[#0A1120] p-6 shadow-2xl sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
                  {selectedProject.code} · {selectedProject.category}
                </span>
                <h3 id="case-study-title" className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">{selectedProject.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-xl border border-slate-800 bg-slate-900 p-2 text-slate-400 transition-colors hover:text-white"
                aria-label="Close case study details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <ProjectVisual type={selectedProject.visualType} />

              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400">
                  Business Problem
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
                  {selectedProject.businessProblem}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400">
                  Analytical Approach
                </h4>
                <ul className="mt-2.5 space-y-2.5">
                  {selectedProject.analyticalApproach.map((step) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-sky-500/25 bg-sky-500/10 p-5">
                <h4 className="font-mono text-xs uppercase tracking-widest text-sky-300">
                  Verified Outcome
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-100">
                  {selectedProject.verifiedResult}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400">
                  Technical Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
