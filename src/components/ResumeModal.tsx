import { Printer, X } from 'lucide-react';
import { ABOUT_BIO, CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      data-lenis-prevent
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-3xl border border-slate-700 bg-[#0A1120] p-6 text-slate-100 shadow-2xl sm:p-10 print:max-h-none print:border-none print:bg-white print:text-black print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between border-b border-slate-800 pb-4 print:hidden">
          <div>
            <h2 id="resume-modal-title" className="text-lg font-semibold text-white">
              Curriculum Vitae | {PROFILE.name}
            </h2>
            <p className="text-xs text-slate-400">
              Use Print / Save as PDF to download a clean copy anytime.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-800 bg-slate-900 p-2 text-slate-400 hover:text-white"
              aria-label="Close resume modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Content */}
        <div id="resume-printable" className="space-y-5 text-sm">
          <div className="border-b border-slate-800 pb-4 print:border-slate-300">
            <h1 className="text-2xl font-bold tracking-tight text-white print:text-black">
              {PROFILE.name}
            </h1>
            <p className="mt-1 font-medium text-sky-400 print:text-blue-700">{PROFILE.headline}</p>
            <p className="mt-2 text-xs text-slate-400 print:text-slate-600">
              {PROFILE.location} | {PROFILE.phone} | {PROFILE.email} | {PROFILE.linkedinDisplay}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-sky-400 print:text-blue-700">
              Professional Summary
            </h3>
            <p className="mt-2 leading-relaxed text-slate-300 print:text-slate-800">
              {ABOUT_BIO[0]} {PROFILE.subHeadline}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-sky-400 print:text-blue-700">
              Experience: {EXPERIENCE.company} ({EXPERIENCE.period})
            </h3>
            <p className="mt-1 font-semibold text-white print:text-black">{EXPERIENCE.role}</p>
            <div className="mt-2.5 space-y-3 text-slate-300 print:text-slate-800">
              {EXPERIENCE.stages.map((stage) => (
                <div key={stage.id}>
                  <p className="font-medium text-white print:text-black">
                    {stage.title} ({stage.period})
                  </p>
                  <ul className="mt-1 list-disc space-y-1 pl-5">
                    {stage.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-sky-400 print:text-blue-700">
              Certifications
            </h3>
            <ul className="mt-2 grid gap-1.5 sm:grid-cols-2 text-slate-300 print:text-slate-800">
              {CERTIFICATIONS.map((c) => (
                <li key={c.code}>
                  <span className="font-mono font-semibold text-white print:text-black">
                    {c.code}
                  </span>{' '}
                  : {c.title.replace('Microsoft Certified: ', '')}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-sky-400 print:text-blue-700">
              Education
            </h3>
            <p className="mt-1.5 font-semibold text-white print:text-black">
              {EDUCATION.institution} ({EDUCATION.period})
            </p>
            <p className="text-slate-300 print:text-slate-800">
              {EDUCATION.degree} · {EDUCATION.grade} · {EDUCATION.honors}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
