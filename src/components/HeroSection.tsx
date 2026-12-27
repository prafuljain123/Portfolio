import { ArrowDown, ArrowUpRight, FileDown, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { HERO_PHOTO, KEY_FACTS, PROFILE } from '../data/portfolioData';
import { EditorialPhoto } from './EditorialPhoto';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0A1120] pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-24 lg:pb-12"
    >
      {/* Subtle architectural data grid + restrained radial depth */}
      <div className="bg-data-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 right-0 h-[540px] w-[540px] rounded-full bg-blue-600/10 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-[420px] w-[420px] rounded-full bg-sky-500/8 blur-[130px]"
        aria-hidden="true"
      />

      {/* Subtle SVG data-inspired background lines */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-40 680 C 260 620, 420 740, 720 560 C 980 404, 1180 480, 1480 280"
          stroke="url(#heroLine1)"
          strokeWidth="1.25"
        />
        <path
          d="M-40 760 C 310 700, 520 620, 820 640 C 1080 656, 1250 510, 1480 410"
          stroke="url(#heroLine2)"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <defs>
          <linearGradient id="heroLine1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="0.5" stopColor="#38BDF8" stopOpacity="0.8" />
            <stop offset="1" stopColor="#2563EB" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="heroLine2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#94A3B8" stopOpacity="0" />
            <stop offset="0.5" stopColor="#94A3B8" stopOpacity="0.6" />
            <stop offset="1" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid items-start gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Typography Column */}
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
            {/* Location & Availability Pill */}
            <div className="hero-reveal mb-4 inline-flex max-w-full items-start gap-2 rounded-2xl border border-slate-800 bg-slate-900/75 px-3.5 py-1.5 backdrop-blur-sm sm:items-center sm:rounded-full">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400 sm:mt-0" />
              <span className="font-mono text-[11px] leading-snug text-slate-300">
                <span className="font-medium text-white">{PROFILE.location}</span>
                <span className="mx-1.5 text-slate-600">|</span>
                <span>Open to Consulting, Wealth Management &amp; BFSI Roles (Remote / Hybrid / Onsite across India)</span>
              </span>
            </div>

            <p className="hero-reveal text-xs font-semibold uppercase tracking-[0.22em] text-sky-400 sm:text-sm">
              {PROFILE.name}
            </p>

            <h1 className="hero-reveal mt-2.5 font-display text-3xl leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.2rem]">
              BI &amp; Data Analyst{' '}
              <span className="font-sans font-light text-slate-500">|</span>{' '}
              <span className="italic text-sky-300">Power BI, Microsoft Fabric &amp; SQL</span>
            </h1>

            <p className="hero-reveal mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base lg:text-[17px]">
              {PROFILE.subHeadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-reveal mt-5 flex flex-wrap items-center gap-2.5 sm:mt-6">
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-950/50 transition-all hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-sky-400/60 sm:px-5 sm:py-3 sm:text-sm"
              >
                <FileDown className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/85 px-4 py-2.5 text-xs font-semibold text-slate-100 transition-all hover:border-sky-400/60 hover:bg-slate-800/85 focus:outline-none focus:ring-2 focus:ring-sky-400/40 sm:px-5 sm:py-3 sm:text-sm"
              >
                <span>View Case Studies</span>
                <ArrowUpRight className="h-4 w-4 text-sky-400" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-[#0d1629] px-3.5 py-2.5 text-xs font-medium text-slate-200 transition-all hover:border-sky-400/50 hover:text-white sm:px-4 sm:py-3 sm:text-sm"
              >
                <Linkedin className="h-4 w-4 text-sky-400" />
                <span>Connect on LinkedIn</span>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-[#0d1629] px-3.5 py-2.5 text-xs font-medium text-slate-200 transition-all hover:border-sky-400/50 hover:text-white sm:px-4 sm:py-3 sm:text-sm"
              >
                <Mail className="h-4 w-4 text-sky-400" />
                <span>Email Me</span>
              </a>
            </div>

            {/* Direct Contact Row */}
            <div className="hero-reveal mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-sky-300"
              >
                <Mail className="h-3.5 w-3.5 text-sky-400" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-sky-300"
              >
                <Phone className="h-3.5 w-3.5 text-sky-400" />
                <span>{PROFILE.phone}</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-sky-300"
              >
                <Linkedin className="h-3.5 w-3.5 text-sky-400" />
                <span>{PROFILE.linkedinDisplay}</span>
              </a>
            </div>

            {/* Quick Impact Highlights (4 Stat Cards) */}
            <div className="hero-reveal mt-6 grid grid-cols-2 gap-3 border-t border-slate-800/90 pt-5 sm:mt-7 sm:gap-3.5 sm:pt-6 xl:grid-cols-4">
              {KEY_FACTS.map((fact) => (
                <div
                  key={fact.value}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0d1629]/75 p-3 transition-colors hover:border-sky-500/35 sm:p-3.5"
                >
                  <p className="font-display text-xl leading-tight tracking-tight text-white sm:text-[1.45rem]">
                    {fact.value}
                  </p>
                  <p className="mt-1.5 text-[11px] leading-snug text-slate-400">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Portrait Column (compact square frame aligned cleanly above the fold) */}
          <div className="hero-photo-wrap relative order-1 min-w-0 lg:order-2 lg:col-span-5 lg:pt-1">
            <div className="relative mx-auto max-w-[210px] sm:max-w-[280px] lg:ml-auto lg:mr-0 lg:max-w-[340px] xl:max-w-[365px]">
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl border border-sky-400/15 sm:-inset-2.5"
                aria-hidden="true"
              />
              <EditorialPhoto
                src={HERO_PHOTO.src}
                alt={HERO_PHOTO.alt}
                caption={HERO_PHOTO.caption}
                subcaption={HERO_PHOTO.subcaption}
                aspectClass={HERO_PHOTO.aspect}
                priority
                className="hero-parallax-img"
              />
            </div>
          </div>
        </div>

        {/* Scroll-down Indicator */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-slate-800/60 pt-4 sm:mt-10 sm:flex-row sm:items-center">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-500">
            <MapPin className="h-3.5 w-3.5 text-sky-400/80" />
            {PROFILE.location} · US Wealth Management &amp; Financial Services BI
          </span>
          <a
            href="#about"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-400 transition-colors hover:text-sky-400"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
