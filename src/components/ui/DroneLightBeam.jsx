import React, { useEffect, useRef, useState } from 'react';
import { motionStore, subscribeBeeLight } from '../../motion/motionStore';
import { useTheme } from '../../context/ThemeContext';

export default function DroneLightBeam() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [lightEnabled, setLightEnabled] = useState(motionStore.beeLightEnabled);

  const veilRectRef = useRef(null);
  const maskBoxRef = useRef(null);
  const maskRayRef = useRef(null);
  const maskBeeRef = useRef(null);

  const unifiedGroupRef = useRef(null);
  const rayPolyRef = useRef(null);
  const litBoxFillRef = useRef(null);
  const beeOriginRef = useRef(null);

  useEffect(() => subscribeBeeLight(setLightEnabled), []);

  useEffect(() => {
    if (!isDark) return undefined;

    let rafId = null;
    const state = {
      ox: 880,
      oy: 240,
      cx: 500,
      cy: 510,
      rx: 410,
      ry: 290,
      alpha: motionStore.beeLightEnabled ? 1 : 0,
    };

    const tick = () => {
      const targetOx = (motionStore.droneScreenPos.x || 0.88) * 1000;
      const targetOy = (motionStore.droneScreenPos.y || 0.24) * 1000;

      const tgt = motionStore.activeBeamTarget;
      const hasRegion = Boolean(tgt && tgt.active && !motionStore.modalOpen);

      const targetCx = hasRegion ? tgt.cx * 1000 : 500;
      const targetCy = hasRegion ? tgt.cy * 1000 : 510;
      const targetRx = hasRegion ? tgt.rx * 1000 : 410;
      const targetRy = hasRegion ? tgt.ry * 1000 : 290;
      const targetAlpha = !motionStore.beeLightEnabled || motionStore.modalOpen ? 0 : 1;

      state.ox = targetOx;
      state.oy = targetOy;
      state.cx += (targetCx - state.cx) * 0.14;
      state.cy += (targetCy - state.cy) * 0.14;
      state.rx += (targetRx - state.rx) * 0.12;
      state.ry += (targetRy - state.ry) * 0.12;
      state.alpha += (targetAlpha - state.alpha) * 0.14;

      // Flexible rectangular dimensions dynamically matching each visible section
      const boxW = Math.min(930, Math.max(260, state.rx * 2 + 76));
      const boxH = Math.min(820, Math.max(200, state.ry * 2 + 72));
      const bx = Math.max(28, Math.min(1000 - boxW - 28, state.cx - boxW * 0.5));
      const by = Math.max(76, Math.min(1000 - boxH - 28, state.cy - boxH * 0.5));

      // Connect Bee (ox, oy) seamlessly into the rectangular zone edges
      let p1x;
      let p1y;
      let p2x;
      let p2y;

      if (state.oy < by + 35) {
        p1x = bx + 28;
        p1y = by + 24;
        p2x = bx + boxW - 28;
        p2y = by + 24;
      } else if (state.oy > by + boxH - 35) {
        p1x = bx + 28;
        p1y = by + boxH - 24;
        p2x = bx + boxW - 28;
        p2y = by + boxH - 24;
      } else if (state.ox > bx + boxW * 0.5) {
        p1x = bx + boxW - 24;
        p1y = by + 28;
        p2x = bx + boxW - 24;
        p2y = by + boxH - 28;
      } else {
        p1x = bx + 24;
        p1y = by + 28;
        p2x = bx + 24;
        p2y = by + boxH - 28;
      }

      const rayPoints = `${state.ox.toFixed(1)},${state.oy.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}`;

      if (veilRectRef.current) {
        veilRectRef.current.setAttribute('fill-opacity', (0.56 * state.alpha).toFixed(3));
      }

      // Sync unified mask shapes
      if (maskBoxRef.current) {
        maskBoxRef.current.setAttribute('x', bx.toFixed(1));
        maskBoxRef.current.setAttribute('y', by.toFixed(1));
        maskBoxRef.current.setAttribute('width', boxW.toFixed(1));
        maskBoxRef.current.setAttribute('height', boxH.toFixed(1));
      }
      if (maskRayRef.current) {
        maskRayRef.current.setAttribute('points', rayPoints);
      }
      if (maskBeeRef.current) {
        maskBeeRef.current.setAttribute('cx', state.ox.toFixed(1));
        maskBeeRef.current.setAttribute('cy', state.oy.toFixed(1));
      }

      // Sync SINGLE unified pure-white light group (100% identical seamless color from Bee -> Ray -> Box!)
      if (unifiedGroupRef.current) {
        unifiedGroupRef.current.setAttribute('opacity', (0.16 * state.alpha).toFixed(3));
      }
      if (rayPolyRef.current) {
        rayPolyRef.current.setAttribute('points', rayPoints);
      }
      if (litBoxFillRef.current) {
        litBoxFillRef.current.setAttribute('x', bx.toFixed(1));
        litBoxFillRef.current.setAttribute('y', by.toFixed(1));
        litBoxFillRef.current.setAttribute('width', boxW.toFixed(1));
        litBoxFillRef.current.setAttribute('height', boxH.toFixed(1));
      }
      if (beeOriginRef.current) {
        beeOriginRef.current.setAttribute('cx', state.ox.toFixed(1));
        beeOriginRef.current.setAttribute('cy', state.oy.toFixed(1));
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isDark, lightEnabled]);

  // Light Mode: bright Pearl Opal Quartz canvas — NO spotlight, NO dimming!
  if (!isDark) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[15] pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      <svg
        className="w-full h-full"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Unified soft feathered edge for BOTH mask and light group (zero seam, zero hard border!) */}
          <filter id="unifiedSpotlightFeather" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="32" />
          </filter>

          <mask id="darkNightSpotlightMask">
            <rect x="0" y="0" width="1000" height="1000" fill="white" />
            <g filter="url(#unifiedSpotlightFeather)">
              <rect
                ref={maskBoxRef}
                x="90"
                y="210"
                width="820"
                height="580"
                rx="44"
                fill="black"
              />
              <polygon
                ref={maskRayRef}
                points="880,240 120,234 880,234"
                fill="black"
              />
              <circle
                ref={maskBeeRef}
                cx="880"
                cy="240"
                r="76"
                fill="black"
              />
            </g>
          </mask>
        </defs>

        {/* Deep Night Veil Outside the Unified Lit Zone */}
        <rect
          ref={veilRectRef}
          x="0"
          y="0"
          width="1000"
          height="1000"
          fill="#020308"
          fillOpacity={lightEnabled ? '0.56' : '0'}
          mask="url(#darkNightSpotlightMask)"
        />

        {/* SINGLE Unified Pure-White Light Group (Bee Origin + Ray + Borderless Rectangular Zone = 100% Seamless Identical Brightness!) */}
        <g
          ref={unifiedGroupRef}
          opacity={lightEnabled ? '0.16' : '0'}
          filter="url(#unifiedSpotlightFeather)"
        >
          <polygon
            ref={rayPolyRef}
            points="880,240 120,234 880,234"
            fill="#ffffff"
          />
          <rect
            ref={litBoxFillRef}
            x="90"
            y="210"
            width="820"
            height="580"
            rx="44"
            fill="#ffffff"
          />
          <circle
            ref={beeOriginRef}
            cx="880"
            cy="240"
            r="52"
            fill="#ffffff"
          />
        </g>
      </svg>
    </div>
  );
}
