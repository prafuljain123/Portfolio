import { ArrowDown, ArrowUpRight, FileDown } from 'lucide-react';
import { HERO_PHOTO, KEY_FACTS, PROFILE } from '../data/portfolioData';
import { EditorialPhoto } from './EditorialPhoto';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0A1120] pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-28"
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
          strokeDasharray="4 6"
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
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Typography Column */}
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
            <div className="hero-reveal mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1.5 backdrop-blur-sm sm:mb-6 sm:px-3.5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-sky-400" />
              <span className="truncate font-mono text-[11px] tracking-wide text-slate-300 sm:text-xs">
                {PROFILE.title}
              </span>
            </div>

            <p className="hero-reveal text-xs font-semibold uppercase tracking-[0.22em] text-sky-400 sm:text-sm">
              {PROFILE.name}
            </p>

            <h1 className="hero-reveal mt-3 font-display text-4xl leading-[1.06] tracking-tight text-white sm:mt-4 sm:text-6xl lg:text-[4.5rem]">
              Turning data into{' '}
              <span className="italic text-sky-300">meaningful</span> decisions.
            </h1>

            <p className="hero-reveal mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:mt-6 sm:text-lg">
              {PROFILE.intro}
            </p>

            <div className="hero-reveal mt-7 grid grid-cols-2 gap-3 sm:mt-9 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-blue-950/50 transition-all hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-sky-400/60 sm:px-6 sm:py-3.5 sm:text-sm"
              >
                <span>View My Work</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumePath}
                download="Praful_Jain_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-xs font-semibold text-slate-100 transition-all hover:border-slate-500 hover:bg-slate-800/80 focus:outline-none focus:ring-2 focus:ring-slate-500/50 sm:px-6 sm:py-3.5 sm:text-sm"
              >
                <FileDown className="h-4 w-4 text-sky-400" />
                <span>Resume</span>
              </a>
            </div>

            {/* Verified Key Facts Strip */}
            <div className="hero-reveal mt-8 grid grid-cols-2 gap-4 border-t border-slate-800/90 pt-6 sm:mt-12 sm:grid-cols-4 sm:gap-6 sm:pt-8">
              {KEY_FACTS.map((fact) => (
                <div key={fact.label} className="rounded-xl border border-slate-800/60 bg-slate-900/40 p-3 sm:border-0 sm:bg-transparent sm:p-0">
                  <p className="font-display text-2xl tracking-tight text-white sm:text-4xl">
                    {fact.value}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-slate-400 sm:text-xs">{fact.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Portrait Column (appears first & compact on mobile, right side on desktop) */}
          <div className="hero-photo-wrap relative order-1 min-w-0 lg:order-2 lg:col-span-5">
            <div className="relative mx-auto max-w-[230px] sm:max-w-sm lg:ml-auto lg:mr-0 lg:max-w-[390px] xl:max-w-[420px]">
              {/* Architectural offset frame */}
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl border border-sky-400/15 sm:-inset-3"
                aria-hidden="true"
              />
              <EditorialPhoto
                src={HERO_PHOTO.src}
                alt={HERO_PHOTO.alt}
                caption={HERO_PHOTO.caption}
                subcaption={HERO_PHOTO.subcaption}
                aspectClass="aspect-[4/5]"
                priority
                className="hero-parallax-img"
              />
            </div>
          </div>
        </div>

        {/* Scroll-down Indicator */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-slate-800/60 pt-6 sm:flex-row sm:items-center">
          <span className="font-mono text-xs uppercase tracking-widest text-slate-500">
            Noida, India · US Financial Services &amp; Wealth Management BI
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
