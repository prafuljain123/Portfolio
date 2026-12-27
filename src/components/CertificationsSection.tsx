import { useState } from 'react';
import { Award, BadgeCheck, ExternalLink, GraduationCap, Maximize2, Trophy, X } from 'lucide-react';
import {
  AWARDS_RECOGNITION,
  CERTIFICATIONS,
  EDUCATION,
  type Certification,
} from '../data/portfolioData';

function CertImagePreview({
  cert,
  onExpand,
}: {
  cert: Certification;
  onExpand: (cert: Certification) => void;
}) {
  const [hasError, setHasError] = useState(false);
  const credentialId = cert.verifyUrl.split('/').pop() ?? '';

  if (hasError) {
    return (
      <div className="relative mt-4 flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-700/70 bg-gradient-to-br from-[#0e1b34] via-[#091224] to-[#060b16] p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="grid grid-cols-2 gap-0.5" aria-hidden="true">
              <span className="h-2 w-2 bg-[#f25022]" />
              <span className="h-2 w-2 bg-[#7fba00]" />
              <span className="h-2 w-2 bg-[#00a4ef]" />
              <span className="h-2 w-2 bg-[#ffb900]" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-slate-300">
              Microsoft Certified
            </span>
          </div>
          <span className="rounded border border-sky-400/30 bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-300">
            {cert.category}
          </span>
        </div>

        <div className="my-auto flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-2xl tracking-tight text-white">{cert.code}</p>
            <p className="mt-0.5 text-xs font-medium text-slate-300">Issued to Praful Jain</p>
          </div>
          <Award className="h-9 w-9 shrink-0 text-sky-400/80" />
        </div>

        <div className="flex items-center justify-between border-t border-slate-800/80 pt-2 font-mono text-[10px] text-slate-400">
          <span>ID: {credentialId}</span>
          <span className="text-emerald-400">● Active</span>
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onExpand(cert)}
      className="group/img relative mt-4 block aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-800 bg-[#070d19] text-left focus:outline-none focus:ring-2 focus:ring-sky-400/50"
      aria-label={`Preview ${cert.code} certificate image`}
    >
      <img
        src={cert.imageSrc}
        alt={`${cert.title} (${cert.code})`}
        loading="lazy"
        decoding="async"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.03]"
      />
      <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg border border-slate-700/80 bg-[#0A1120]/85 px-2 py-1 font-mono text-[10px] text-slate-200 opacity-0 backdrop-blur-sm transition-opacity group-hover/img:opacity-100">
        <Maximize2 className="h-3 w-3 text-sky-400" />
        Zoom
      </span>
    </button>
  );
}

export function CertificationsSection() {
  const [previewCert, setPreviewCert] = useState<Certification | null>(null);

  return (
    <section id="certifications" className="relative bg-[#070D19] py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between lg:mb-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
              07 · Certifications, Recognition &amp; Education
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-white sm:text-4xl lg:text-5xl">
              5 <span className="italic text-sky-300">Microsoft</span> Certifications &amp; verified honors.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Role-based Microsoft credentials led by PL-300, DP-600, and DP-700, paired with client recognition and academic honors.
          </p>
        </div>

        {/* 5 Microsoft Certifications (3 Associate top row + 2 Fundamentals bottom row on desktop) */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {CERTIFICATIONS.map((cert, idx) => {
            const colSpan =
              idx < 3
                ? 'lg:col-span-2'
                : idx === 3
                  ? 'lg:col-span-3'
                  : 'sm:col-span-2 lg:col-span-3';
            return (
              <article
                key={cert.code}
                className={`reveal-card group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0d1629]/85 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/45 hover:bg-[#101c33] ${colSpan}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg border border-sky-400/30 bg-sky-500/10 px-3 py-1 font-mono text-xs font-semibold text-sky-300">
                      {cert.code}
                    </span>
                    <BadgeCheck className="h-5 w-5 text-sky-400 transition-transform duration-300 group-hover:scale-110" />
                  </div>

                  <h3 className="mt-4 text-lg font-semibold leading-snug text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{cert.description}</p>

                  <CertImagePreview cert={cert} onExpand={setPreviewCert} />
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-400">
                  <span>Earned: {cert.earnedDate}</span>
                  <span>Cert #: {cert.certNumber}</span>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs">
                  <span className="font-mono text-slate-400">
                    {cert.issuer} · {cert.category}
                  </span>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-sky-400 transition-colors hover:text-sky-300"
                  >
                    Verify on Microsoft Learn
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Awards & Recognition + Education Grid */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {AWARDS_RECOGNITION.map((award) => (
            <div
              key={award.id}
              className="reveal-card rounded-2xl border border-slate-800/90 bg-[#0c1526]/90 p-6 transition-colors hover:border-sky-500/35"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sky-400">
                  <Trophy className="h-4 w-4" />
                  {award.badge}
                </span>
                <span className="font-mono text-[11px] text-slate-400">{award.period}</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">{award.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{award.description}</p>
            </div>
          ))}

          {/* Education Card */}
          <div className="reveal-card rounded-2xl border border-slate-800/90 bg-[#0c1526]/90 p-6 transition-colors hover:border-sky-500/35">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sky-400">
                <GraduationCap className="h-4 w-4" />
                Education
              </span>
              <span className="font-mono text-[11px] text-slate-400">{EDUCATION.period}</span>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-white">{EDUCATION.institution}</h3>
            <p className="mt-1 text-sm text-slate-300">{EDUCATION.degree}</p>
            <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs">
              <span className="rounded-md border border-sky-400/30 bg-sky-500/10 px-2.5 py-1 text-sky-300">
                {EDUCATION.grade}
              </span>
              <span className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-slate-200">
                {EDUCATION.honors}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Image Lightbox */}
      {previewCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          data-lenis-prevent
          onClick={() => setPreviewCert(null)}
        >
          <div
            data-lenis-prevent
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-3xl border border-slate-700 bg-[#0A1120] p-5 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <span className="font-mono text-xs text-sky-400">{previewCert.code}</span>
                <h3 className="text-lg font-semibold text-white">{previewCert.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                className="rounded-xl border border-slate-800 bg-slate-900 p-2 text-slate-400 hover:text-white"
                aria-label="Close certificate preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={previewCert.imageSrc}
              alt={previewCert.title}
              className="max-h-[75vh] w-full rounded-xl border border-slate-800 bg-[#070d19] object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
