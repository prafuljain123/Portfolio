import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, X } from 'lucide-react';
import { GALLERY_PHOTOS, type PhotoSlot } from '../data/portfolioData';
import { EditorialPhoto } from './EditorialPhoto';

export function PhotographyStorySection() {
  const [activePhoto, setActivePhoto] = useState<PhotoSlot | null>(null);
  const [isInView, setIsInView] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isUserInteracting, setIsUserInteracting] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Start auto-scroll only when user is viewing this section
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Smooth 60fps auto-scroll while section is visible and not paused/hovered
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !isInView || isPaused || isUserInteracting || activePhoto) {
      return;
    }

    let frameId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 50; // Gentle, readable cinematic drift (+20% speed)

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const el = trackRef.current;
      if (el) {
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll > 0) {
          if (el.scrollLeft >= maxScroll - 1) {
            el.scrollLeft = 0;
          } else {
            el.scrollLeft += speedPxPerSec * dt;
          }
        }
      }
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, isPaused, isUserInteracting, activePhoto]);

  const scrollGallery = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.65);
    el.scrollBy({
      left: direction === 'right' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0A1120] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between lg:mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
              06 · Visual Narrative &amp; Milestones
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-white sm:text-4xl lg:text-5xl">
              Beyond the <span className="italic text-sky-300">dashboards</span>.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
              Community volunteering at Microsoft Campus, speaking engagements, academic honors, and enterprise recognition. Auto-glides while in view, or use arrows to browse.
            </p>
          </div>

          {/* Auto-Scroll Toggle + Prev / Next Controls */}
          <div className="flex items-center gap-2.5 self-start md:self-end">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 font-mono text-xs text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white"
              aria-label={isPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-sky-400" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-sky-400" />
                  <span>Auto</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => scrollGallery('left')}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-slate-700 bg-slate-900/90 text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white"
              aria-label="Scroll gallery left"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollGallery('right')}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-slate-700 bg-slate-900/90 text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white"
              aria-label="Scroll gallery right"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Smooth Auto-Scrolling Horizontal Gallery */}
      <div
        ref={trackRef}
        onMouseEnter={() => setIsUserInteracting(true)}
        onMouseLeave={() => setIsUserInteracting(false)}
        onTouchStart={() => setIsUserInteracting(true)}
        onTouchEnd={() => setIsUserInteracting(false)}
        className="no-scrollbar mx-auto flex max-w-7xl gap-4 overflow-x-auto px-4 pb-4 sm:gap-6 sm:px-6 lg:px-10"
      >
        {GALLERY_PHOTOS.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActivePhoto(photo)}
            className="group/btn relative w-[70vw] shrink-0 cursor-pointer text-left focus:outline-none sm:w-[42vw] md:w-[32vw] lg:w-[265px]"
            aria-label={`View full photo: ${photo.caption}`}
          >
            <EditorialPhoto
              src={photo.src}
              alt={photo.alt}
              caption={photo.caption}
              subcaption={photo.subcaption}
              aspectClass="aspect-[4/5]"
              imgClassName={photo.imgClass}
            />
            <span className="pointer-events-none absolute top-4 right-4 inline-flex items-center gap-1 rounded-lg border border-slate-700/80 bg-[#0A1120]/80 px-2.5 py-1 font-mono text-[10px] text-slate-200 opacity-0 backdrop-blur-sm transition-opacity group-hover/btn:opacity-100">
              <Maximize2 className="h-3 w-3 text-sky-400" />
              View
            </span>
          </button>
        ))}
      </div>

      {/* Full-View Milestone Photo Lightbox */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          data-lenis-prevent
          onClick={() => setActivePhoto(null)}
        >
          <div
            data-lenis-prevent
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-3xl border border-slate-700/80 bg-[#0A1120] p-5 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-sky-400">{activePhoto.caption}</p>
                <p className="mt-1 text-sm text-slate-300">{activePhoto.subcaption}</p>
              </div>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                className="cursor-pointer rounded-xl border border-slate-800 bg-slate-900 p-2 text-slate-400 hover:text-white"
                aria-label="Close photo preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[75vh] w-full rounded-2xl border border-slate-800 bg-[#070d19] object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
