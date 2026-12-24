import { useState } from 'react';
import { Check, Copy, FileDown, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mail client
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="relative border-t border-slate-800/80 bg-[#060B16] py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
              07 · Next Chapter
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Let’s connect and build something{' '}
              <span className="italic text-sky-300">meaningful</span>.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:mt-5 sm:text-base">
              Open to Data Analyst, Analytics Engineer, and BI &amp; Microsoft Fabric roles where data accuracy, ownership, and executive clarity matter.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-blue-500 sm:w-auto"
              >
                <Mail className="h-4 w-4" />
                <span>Email Praful</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-3.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 sm:w-auto"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-400" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.resumePath}
                download="Praful_Jain_Resume.pdf"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-5 py-3.5 text-sm font-medium text-slate-100 transition-colors hover:border-sky-400/60 sm:w-auto"
              >
                <FileDown className="h-4 w-4 text-sky-400" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          <div className="min-w-0 space-y-4 rounded-3xl border border-slate-800/90 bg-[#0A1120] p-6 sm:p-8 lg:col-span-5">
            <h3 className="font-mono text-xs uppercase tracking-widest text-slate-400">
              Direct Channels
            </h3>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0d1629] px-4 py-3.5 text-sm text-slate-200 transition-colors hover:border-sky-500/40 hover:text-white"
            >
              <span className="flex shrink-0 items-center gap-3">
                <Linkedin className="h-4 w-4 text-sky-400" />
                LinkedIn Profile
              </span>
              <span className="truncate font-mono text-xs text-slate-400">praful-j-4612b5202</span>
            </a>

            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0d1629] px-4 py-3.5 text-sm text-slate-200 transition-colors hover:border-sky-500/40 hover:text-white"
            >
              <span className="flex shrink-0 items-center gap-3">
                <Phone className="h-4 w-4 text-sky-400" />
                Phone
              </span>
              <span className="truncate font-mono text-xs text-slate-400">{PROFILE.phone}</span>
            </a>

            {PROFILE.github && (
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0d1629] px-4 py-3.5 text-sm text-slate-200 transition-colors hover:border-sky-500/40 hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-sky-400" />
                  GitHub
                </span>
                <span className="font-mono text-xs text-slate-400">Repositories</span>
              </a>
            )}

            <div className="flex items-center justify-between rounded-xl border border-slate-800/70 bg-[#09101e] px-4 py-3.5 text-sm text-slate-300">
              <span className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-sky-400" />
                Location
              </span>
              <span className="font-mono text-xs text-slate-400">{PROFILE.location}</span>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-slate-800/70 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Praful Jain. All rights reserved.</p>
          <p className="font-mono">Data Analyst · SQL · Power BI · Microsoft Fabric</p>
        </div>
      </div>
    </footer>
  );
}
