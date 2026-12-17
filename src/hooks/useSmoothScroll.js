import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motionStore, scrollToTarget } from '../motion/motionStore';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ['home', 'about', 'journey', 'skills', 'projects', 'contact'];
const SECTION_BEAM_COLORS = {
  home: '#38bdf8',
  about: '#38bdf8',
  journey: '#818cf8',
  skills: '#38bdf8',
  projects: '#f59e0b',
  contact: '#38bdf8',
};

export function useSmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    motionStore.reducedMotion = reducedMotion;

    const updateViewportFlags = () => {
      motionStore.isMobile = window.innerWidth < 1024;
    };
    updateViewportFlags();

    let lenis = null;
    let rafCallback = null;

    if (!reducedMotion) {
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.1,
      });

      motionStore.lenis = lenis;

      lenis.on('scroll', (e) => {
        ScrollTrigger.update();
        motionStore.velocity = Math.max(-40, Math.min(40, e.velocity || 0));
      });

      rafCallback = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const handlePointerMove = (e) => {
      motionStore.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      motionStore.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#' || targetId.length <= 1) return;
      const el = document.querySelector(targetId);
      if (el) {
        e.preventDefault();
        scrollToTarget(el, -12);
      }
    };
    document.addEventListener('click', handleAnchorClick);

    const ctx = gsap.context(() => {
      const mainEl = document.querySelector('main');
      if (mainEl) {
        ScrollTrigger.create({
          id: 'master-story-scroll',
          trigger: mainEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            motionStore.progress = self.progress;
            if (reducedMotion) {
              motionStore.velocity = 0;
            }
          },
        });
      }

      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          id: `section-${id}`,
          trigger: el,
          start: 'top 65%',
          end: 'bottom 30%',
          invalidateOnRefresh: true,
          onToggle: (self) => {
            if (self.isActive) {
              motionStore.activeSection = id;
              motionStore.droneExpanded = id === 'skills';
              if (!motionStore.hasManualFocus) {
                motionStore.beamColor = SECTION_BEAM_COLORS[id] || '#38bdf8';
              }
            }
          },
          onUpdate: (self) => {
            motionStore.sectionProgress[id] = self.progress;
          },
        });
      });
    });

    const handleResize = () => {
      updateViewportFlags();
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      clearTimeout(refreshTimer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('click', handleAnchorClick);
      ctx.revert();
      if (rafCallback) {
        gsap.ticker.remove(rafCallback);
      }
      if (lenis) {
        lenis.destroy();
        motionStore.lenis = null;
      }
    };
  }, []);
}

