import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from '../../context/ThemeContext';
import {
  clearActiveSpotlightRegion,
  motionStore,
  setActiveSpotlightRegion,
  subscribeBeeLight,
} from '../../motion/motionStore';

gsap.registerPlugin(ScrollTrigger);

export default function DroneSpotlightRegion({
  id,
  beamColor = '#38bdf8',
  triggerSelector = null,
  className = '',
  children,
}) {
  const regionRef = useRef(null);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [beeLightOn, setBeeLightOn] = useState(motionStore.beeLightEnabled);
  const [isLit, setIsLit] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => subscribeBeeLight(setBeeLightOn), []);

  const syncBounds = useCallback(() => {
    const el = regionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vw = Math.max(1, window.innerWidth);
    const vh = Math.max(1, window.innerHeight);

    const cx = Math.max(0.08, Math.min(0.92, (rect.left + rect.width * 0.5) / vw));
    const cy = Math.max(0.1, Math.min(0.9, (rect.top + rect.height * 0.5) / vh));
    const rx = Math.max(0.1, Math.min(0.47, (rect.width * 0.5) / vw));
    const ry = Math.max(0.08, Math.min(0.44, (rect.height * 0.5) / vh));

    setActiveSpotlightRegion(id, { cx, cy, rx, ry }, beamColor);
  }, [id, beamColor]);

  useEffect(() => {
    const el = regionRef.current;
    if (!el) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const triggerEl = triggerSelector ? document.querySelector(triggerSelector) || el : el;

    const trigger = ScrollTrigger.create({
      trigger: triggerEl,
      start: 'top 76%',
      end: 'bottom 24%',
      onEnter: () => {
        setIsLit(true);
        syncBounds();
      },
      onEnterBack: () => {
        setIsLit(true);
        syncBounds();
      },
      onUpdate: (self) => {
        if (self.isActive) {
          syncBounds();
        }
      },
      onLeave: () => {
        setIsLit(false);
        clearActiveSpotlightRegion(id);
      },
      onLeaveBack: () => {
        setIsLit(false);
        clearActiveSpotlightRegion(id);
      },
    });

    if (trigger.isActive) {
      // Sync immediately if already inside viewport on mount
      requestAnimationFrame(() => {
        setIsLit(true);
        syncBounds();
      });
    }

    return () => {
      trigger.kill();
      clearActiveSpotlightRegion(id);
    };
  }, [id, syncBounds, triggerSelector]);

  const dimClass = isDark
    ? 'opacity-[0.38] scale-[0.985] saturate-[0.72] brightness-[0.84]'
    : 'opacity-100 scale-100 saturate-100 brightness-100';

  const litClass = isDark
    ? 'opacity-100 scale-100 saturate-[1.04] brightness-[1.06]'
    : 'opacity-100 scale-100 saturate-100 brightness-100';

  const shouldDim = isDark && beeLightOn && !isLit;
  const activeFrame = shouldDim ? dimClass : litClass;

  return (
    <div
      ref={regionRef}
      data-spotlight-region={id}
      data-spotlight-lit={shouldDim ? 'false' : 'true'}
      onMouseEnter={() => {
        setIsLit(true);
        syncBounds();
      }}
      className={`relative transition-all duration-700 ease-out will-change-[opacity,transform,filter] ${activeFrame} ${className}`}
    >
      {children}
    </div>
  );
}
