import { useEffect, useState } from 'react';
import { FileDown, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Case Studies', href: '#projects' },
  { label: 'Skills', href: '#expertise' },
  { label: 'Approach', href: '#approach' },
  { label: 'Credentials', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(progress);
      setIsScrolled(scrollTop > 32);

      const atBottom =
        window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveSection('#contact');
        return;
      }

      const triggerY = window.innerHeight * 0.35;
      let current = '';
      for (const item of NAV_LINKS) {
        const el = document.querySelector<HTMLElement>(item.href);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = item.href;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-slate-800/80 bg-[#0A1120]/85 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <div
        className="h-[2px] bg-gradient-to-r from-blue-600 via-sky-400 to-blue-500 transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a
          href="#hero"
          className="group flex items-center gap-3 text-slate-100 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/90 font-mono text-xs font-medium tracking-wider text-sky-400 transition-colors group-hover:border-sky-400/60">
            {PROFILE.initials}
          </span>
          <div className="hidden sm:block">
            <span className="block text-sm font-semibold tracking-tight text-slate-100">
              {PROFILE.name}
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-400">
              BI &amp; Microsoft Fabric
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-5 lg:gap-7 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 text-xs lg:text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-sky-400 transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFileName}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-100 transition-all hover:border-sky-400/60 hover:bg-slate-800/90"
          >
            <FileDown className="h-3.5 w-3.5 text-sky-400" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 p-2 text-slate-300 md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-[#0A1120]/95 px-6 py-5 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-base font-medium transition-colors ${
                    isActive ? 'text-sky-400' : 'text-slate-200 hover:text-sky-400'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
