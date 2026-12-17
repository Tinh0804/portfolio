import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useTranslation } from 'react-i18next';
import SpotlightTiltCard from '../ui/SpotlightTiltCard';
import DroneSpotlightRegion from '../ui/DroneSpotlightRegion';
import { resetDroneFocus, setDroneFocus } from '../../motion/motionStore';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const journeyData = [
  {
    id: 1,
    year: '2026 - Present',
    title: 'Fullstack Software Engineer',
    desc: 'Designing scalable backend microservices with Spring Boot & Redis, paired with responsive web applications and automated CI/CD deployments.',
    tech: ['Spring Boot', 'Redis', 'Docker', 'React', 'PostgreSQL', 'AWS'],
    icon: 'fa-solid fa-layer-group',
    accent: '#38bdf8',
  },
  {
    id: 2,
    year: '2025',
    title: 'Backend Systems Focus',
    desc: 'Deepening microservices architecture, database transaction optimization, query indexing, and containerized Docker environments.',
    tech: ['Java', 'Spring Boot', 'Docker', 'PostgreSQL', 'REST APIs'],
    icon: 'fa-solid fa-server',
    accent: '#818cf8',
  },
  {
    id: 3,
    year: '2024 - 2025',
    title: 'Mobile & Web Applications',
    desc: 'Developed cross-platform applications with fluid user interfaces and integrated third-party RESTful APIs and payment gateways.',
    tech: ['JavaScript', 'React', 'Node.js', 'SQL Server'],
    icon: 'fa-solid fa-laptop-code',
    accent: '#06b6d4',
  },
  {
    id: 4,
    year: '2023 - 2024',
    title: 'Computer Science Fundamentals',
    desc: 'Solid foundation in Computer Science: algorithms, data structures, Object-Oriented Design (OOP), and software engineering principles.',
    tech: ['C++', 'Algorithms', 'Data Structures', 'OOP'],
    icon: 'fa-solid fa-code',
    accent: '#6366f1',
  },
];

const Journey = () => {
  const { t } = useTranslation();
  const [activeId, setActiveId] = useState(1);
  const sectionRef = useRef(null);
  const spineTrackRef = useRef(null);
  const beamRef = useRef(null);

  useGSAP(
    () => {
      if (beamRef.current && spineTrackRef.current) {
        gsap.fromTo(
          beamRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: spineTrackRef.current,
              start: 'top 65%',
              end: 'bottom 55%',
              scrub: 0.55,
            },
          }
        );
      }

      const items = gsap.utils.toArray('.journey-node-card');
      items.forEach((card, idx) => {
        const fromLeft = idx % 2 === 0;
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 36,
            scale: 0.91,
            rotateY: fromLeft ? 7 : -7,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateY: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              onEnter: () => {
                const item = journeyData[idx];
                if (item) {
                  setActiveId(item.id);
                  setDroneFocus(fromLeft ? -0.75 : -0.45, 0.0, item.accent);
                }
              },
              onEnterBack: () => {
                const item = journeyData[idx];
                if (item) {
                  setActiveId(item.id);
                  setDroneFocus(fromLeft ? -0.75 : -0.45, 0.0, item.accent);
                }
              },
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative py-24 md:py-32 bg-white/35 dark:bg-[#09090b] transition-colors duration-300 overflow-hidden"
    >
      {/* Subtle Hairline Section Divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl px-4 sm:px-6 pointer-events-none">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-slate-200 dark:via-white/10 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-16 md:mb-20 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 mb-4 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
            <span className="text-slate-600 dark:text-zinc-400 font-mono text-xs uppercase tracking-wider font-semibold">
              {t('journey.subtitle')}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-slate-900 dark:text-white tracking-tight">
            {t('journey.title1')}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-500 dark:from-sky-400 dark:to-indigo-400">
              {t('journey.title2')}
            </span>
          </h2>
        </div>

        {/* Centered 3D Depth Spine (Desktop) / Left Spine (Mobile) */}
        <DroneSpotlightRegion id="journey-spine" beamColor="#818cf8">
          <div ref={spineTrackRef} className="relative" style={{ perspective: '1200px' }}>
            {/* Base Spine Track */}
            <div className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-[1.5px] bg-slate-200 dark:bg-white/10" />
            {/* Scrubbed Energy Beam */}
            <div
              ref={beamRef}
              className="absolute left-[19px] md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-[3px] bg-gradient-to-b from-sky-400 via-cyan-400 to-indigo-500 shadow-[0_0_16px_rgba(56,189,248,0.75)] rounded-full"
              style={{ transform: 'scaleY(0)' }}
            />

            <div className="space-y-10 md:space-y-14">
              {journeyData.map((item, idx) => {
                const isLeft = idx % 2 === 0;
                const isActive = activeId === item.id;

                return (
                  <div
                    key={item.id}
                    className={`relative flex items-center ${isLeft ? 'md:justify-start' : 'md:justify-end'
                      } pl-14 md:pl-0`}
                  >
                    {/* Glowing Spine Node */}
                    <button
                      type="button"
                      onClick={() => {
                        setActiveId(item.id);
                        setDroneFocus(isLeft ? -0.75 : -0.45, 0.0, item.accent);
                      }}
                      aria-label={t(`journey.items.${item.id}.year`, item.year)}
                      className={`absolute left-[11px] md:left-1/2 md:-translate-x-1/2 z-20 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${isActive
                        ? 'bg-sky-500/20 scale-125 ring-4 ring-sky-400/25'
                        : 'bg-white dark:bg-[#09090b] border border-slate-300 dark:border-white/20'
                        }`}
                    >
                      <span
                        className={`w-2.5 h-2.5 rounded-full transition-all ${isActive
                          ? 'bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.95)]'
                          : 'bg-slate-400 dark:bg-zinc-600'
                          }`}
                      />
                    </button>

                    {/* Horizontal Light Connector (Desktop) */}
                    <div
                      className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-[1px] w-[4%] transition-colors duration-300 ${isLeft ? 'left-[46%]' : 'right-[46%]'
                        } ${isActive
                          ? 'bg-gradient-to-r from-sky-400/70 to-indigo-400/70'
                          : 'bg-slate-200 dark:bg-white/10'
                        }`}
                    />

                    {/* Alternating Milestone Card */}
                    <div className="journey-node-card w-full md:w-[46%]">
                      <SpotlightTiltCard
                        maxTilt={3.8}
                        onClick={() => {
                          setActiveId(item.id);
                          setDroneFocus(isLeft ? -0.75 : -0.45, 0.0, item.accent);
                        }}
                        onMouseEnter={() => setDroneFocus(isLeft ? -0.75 : -0.45, 0.0, item.accent)}
                        onMouseLeave={resetDroneFocus}
                        className={`rounded-3xl bg-slate-50/90 dark:bg-white/[0.025] border p-6 sm:p-8 transition-all duration-300 cursor-pointer shadow-lg dark:shadow-2xl ${isActive
                          ? 'border-sky-400/50 dark:border-sky-400/40 shadow-sky-500/10'
                          : 'border-slate-200/80 dark:border-white/10 hover:border-sky-400/30'
                          }`}
                      >
                        <div className="relative z-10">
                          <div className="flex items-center justify-between gap-4 mb-5">
                            <div className="flex items-center gap-3.5">
                              <div
                                className={`w-11 h-11 rounded-2xl flex items-center justify-center border text-base shrink-0 transition-colors ${isActive
                                  ? 'bg-sky-500/15 border-sky-400/40 text-sky-500 dark:text-sky-400'
                                  : 'bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-zinc-300'
                                  }`}
                              >
                                <i className={item.icon} />
                              </div>
                              <span className="font-mono text-xs uppercase tracking-widest font-semibold text-sky-600 dark:text-sky-400">
                                {t(`journey.items.${item.id}.year`, item.year)}
                              </span>
                            </div>
                            <span className="font-mono text-[11px] text-slate-400 dark:text-zinc-500">
                              0{idx + 1}
                            </span>
                          </div>

                          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3">
                            {t(`journey.items.${item.id}.title`, item.title)}
                          </h3>

                          <p className="text-slate-600 dark:text-zinc-300 text-sm sm:text-base leading-relaxed font-light mb-6">
                            {t(`journey.items.${item.id}.desc`, item.desc)}
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {item.tech.map((tech, i) => (
                              <span
                                key={i}
                                className="px-3 py-1 rounded-full text-xs font-mono text-slate-700 dark:text-zinc-300 bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </SpotlightTiltCard>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </DroneSpotlightRegion>
      </div>
    </section>
  );
};

export default Journey;
