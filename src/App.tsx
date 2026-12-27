import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AboutSection } from './components/AboutSection';
import { ApproachSection } from './components/ApproachSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PhotographyStorySection } from './components/PhotographyStorySection';
import { ProjectShowcaseSection } from './components/ProjectShowcaseSection';
import { SkillsSection } from './components/SkillsSection';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const lenis = isFinePointer
      ? new Lenis({
          duration: 1.15,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          allowNestedScroll: true,
          prevent: (node) => Boolean(node.closest('[role="dialog"], [data-lenis-prevent]')),
        })
      : null;

    let raf: ((time: number) => void) | null = null;
    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);
      raf = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.from('.hero-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-photo-wrap', {
        scale: 0.96,
        opacity: 0,
        duration: 1.05,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Subtle hero photo parallax
      gsap.to('.hero-parallax-img', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Scroll-triggered section reveals
      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.reveal-card').forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Experience timeline spine progress
      const timelineSpine = document.querySelector('.timeline-progress');
      if (timelineSpine) {
        gsap.fromTo(
          timelineSpine,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '#experience',
              start: 'top 65%',
              end: 'bottom 75%',
              scrub: true,
            },
          }
        );
      }
    }, rootRef);

    return () => {
      ctx.revert();
      if (raf) gsap.ticker.remove(raf);
      lenis?.destroy();
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen overflow-x-clip bg-[#0A1120] text-[#F8FAFC]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectShowcaseSection />
        <SkillsSection />
        <ApproachSection />
        <PhotographyStorySection />
        <CertificationsSection />
      </main>
      <ContactSection />
    </div>
  );
}

export default App;
