import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function SpotlightTiltCard({
  children,
  className = '',
  maxTilt = 4.5,
  enableTilt = true,
  ...rest
}) {
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCoarse || reduced) return;

    const rxTo = enableTilt
      ? gsap.quickTo(el, 'rotationX', { duration: 0.45, ease: 'power3.out' })
      : null;
    const ryTo = enableTilt
      ? gsap.quickTo(el, 'rotationY', { duration: 0.45, ease: 'power3.out' })
      : null;

    if (enableTilt) {
      gsap.set(el, { transformPerspective: 1000, transformStyle: 'preserve-3d' });
    }

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
      el.style.setProperty('--spotlight-opacity', '1');

      if (enableTilt && rxTo && ryTo) {
        const px = (x / rect.width - 0.5) * 2;
        const py = (y / rect.height - 0.5) * 2;
        rxTo(-py * maxTilt);
        ryTo(px * maxTilt);
      }
    };

    const handleLeave = () => {
      el.style.setProperty('--spotlight-opacity', '0');
      if (enableTilt && rxTo && ryTo) {
        rxTo(0);
        ryTo(0);
      }
    };

    el.addEventListener('pointermove', handleMove);
    el.addEventListener('pointerleave', handleLeave);

    return () => {
      el.removeEventListener('pointermove', handleMove);
      el.removeEventListener('pointerleave', handleLeave);
    };
  }, [enableTilt, maxTilt]);

  return (
    <div ref={cardRef} className={`spotlight-card glass-sheen ${className}`} {...rest}>
      {children}
    </div>
  );
}
