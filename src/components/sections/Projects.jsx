import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useTranslation } from 'react-i18next';
import SpotlightTiltCard from '../ui/SpotlightTiltCard';
import MagneticButton from '../ui/MagneticButton';
import DroneSpotlightRegion from '../ui/DroneSpotlightRegion';
import {
  motionStore,
  scrollToTarget,
  setActiveProjectIndex,
  setDroneFocus,
  subscribeActiveProject,
} from '../../motion/motionStore';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const projectsData = [
  {
    id: 2,
    title: 'RideBook',
    tag: 'Distributed Backend & Real-time Matching',
    accentHex: '#f59e0b',
    accentBorder: 'border-amber-300/60 dark:border-amber-500/25',
    accentGlow: 'from-amber-400/20 via-orange-400/5 to-transparent',
    accentTopBar: 'from-amber-400 via-orange-400 to-amber-500',
    tagColor:
      'text-amber-600 dark:text-amber-300 bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/25',
    domain: 'ridebook.tinhlelaptrinh.id.vn',
    isLive: true,
    highlightsEn: ['Redis Geo · Driver Matching', 'Socket.io · Live GPS'],
    highlightsVi: ['Redis Geo · Ghép cuốc', 'Socket.io · GPS trực tiếp'],
    image: '/assets/images/ridebook.png',
    desc: 'Backend architecture for an online ride-booking platform. Engineered to support real-time GPS tracking, smart driver-passenger matching algorithms, and secure payment processing.',
    techs: ['Spring Boot', 'Redis', 'Socket.io', 'PostgreSQL', 'Docker'],
    link: 'https://github.com/Tinh0804/RideBook',
    demo: 'https://ridebook.tinhlelaptrinh.id.vn',
  },
  {
    id: 1,
    title: 'Real-time Auction Platform',
    tag: 'Flagship Real-time Architecture',
    accentHex: '#f43f5e',
    accentBorder: 'border-rose-300/60 dark:border-rose-500/25',
    accentGlow: 'from-rose-400/20 via-pink-400/5 to-transparent',
    accentTopBar: 'from-rose-400 via-pink-500 to-rose-500',
    tagColor:
      'text-rose-600 dark:text-rose-300 bg-rose-50 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/25',
    domain: 'auctionplatform.tinhlelaptrinh.id.vn',
    isLive: true,
    highlightsEn: ['Millisecond Countdowns', 'Redis Pub/Sub Broadcast'],
    highlightsVi: ['Đếm ngược mili-giây', 'Redis Pub/Sub đồng bộ'],
    image: '/assets/images/auctionplatform.png',
    desc: 'A high-performance real-time online auction system. Capable of handling continuous live bidding, millisecond-precision countdowns, and instant broadcast of auction results.',
    techs: ['Spring Boot', 'Socket.io', 'Redis', 'PostgreSQL'],
    link: 'https://github.com/Tinh0804/Auction',
    demo: 'https://auctionplatform.tinhlelaptrinh.id.vn',
  },
  {
    id: 3,
    title: 'E-Commerce Microservices',
    tag: 'Cloud Microservices',
    accentHex: '#38bdf8',
    accentBorder: 'border-sky-300/60 dark:border-sky-500/25',
    accentGlow: 'from-sky-400/20 via-cyan-400/5 to-transparent',
    accentTopBar: 'from-sky-400 via-cyan-400 to-indigo-500',
    tagColor:
      'text-sky-600 dark:text-sky-300 bg-sky-50 dark:bg-sky-500/10 border-sky-200 dark:border-sky-500/25',
    domain: 'github.com/Tinh0804/E-Commerce',
    isLive: false,
    highlightsEn: ['Eureka Service Discovery', 'Spring Security · JWT'],
    highlightsVi: ['Eureka Service Discovery', 'Spring Security · JWT'],
    image: '/assets/images/ecommerce.png',
    desc: 'An e-commerce platform based on a highly scalable microservices architecture. It encompasses secure authentication, dynamic product catalogs, and robust order management systems.',
    techs: ['Spring Boot', 'Docker', 'MongoDB', 'Eureka'],
    link: 'https://github.com/Tinh0804/E-Commerce',
  },
  {
    id: 4,
    title: 'English Learning App',
    tag: 'Fullstack & AI',
    accentHex: '#10b981',
    accentBorder: 'border-emerald-300/60 dark:border-emerald-500/25',
    accentGlow: 'from-emerald-400/20 via-teal-400/5 to-transparent',
    accentTopBar: 'from-emerald-400 via-teal-400 to-emerald-500',
    tagColor:
      'text-emerald-600 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/25',
    domain: 'github.com/Tinh0804/Web_Advance',
    isLive: false,
    highlightsEn: ['SignalR Live Progress', 'AI-Driven Gamification'],
    highlightsVi: ['SignalR Tiến độ trực tiếp', 'AI & Gamification'],
    image: '/assets/images/learninglanguage.png',
    desc: 'Cross-platform English learning application built on a gamification model. Features include real-time progress tracking, a virtual shop system, and AI-driven learning support.',
    techs: ['.NET Core', 'SQL Server', 'SignalR', 'AI APIs'],
    link: 'https://github.com/Tinh0804/Web_Advance',
  },
];

const Projects = () => {
  const { t, i18n } = useTranslation();
  const isVi = i18n.language.startsWith('vi');
  const sectionRef = useRef(null);
  const desktopPinRef = useRef(null);
  const stackCardsRef = useRef([]);
  const pinTriggerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(motionStore.activeProjectIndex);

  useEffect(() => {
    return subscribeActiveProject((idx) => {
      setActiveIdx(idx);
      const proj = projectsData[idx];
      if (proj) {
        setDroneFocus(-0.68, -0.15, proj.accentHex);
      }
    });
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: Pinned 3D Stacking Cards Deck
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const cards = stackCardsRef.current.filter(Boolean);
        if (!desktopPinRef.current || cards.length < 2) return;

        cards.forEach((card, i) => {
          gsap.set(card, {
            yPercent: i === 0 ? 0 : 112,
            y: 0,
            scale: i === 0 ? 1 : 0.96,
            opacity: i === 0 ? 1 : 0.98,
            zIndex: i + 1,
            transformOrigin: 'center top',
          });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            id: 'projects-stacking-pin',
            trigger: desktopPinRef.current,
            start: 'top 72px',
            end: '+=250%',
            pin: true,
            pinSpacing: true,
            scrub: 0.75,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const next = Math.min(cards.length - 1, Math.floor(self.progress * 3.99));
              setActiveProjectIndex(next);
            },
          },
        });

        pinTriggerRef.current = tl.scrollTrigger;

        tl.to(cards[0], { scale: 0.91, y: -26, opacity: 0.45, ease: 'none', duration: 1 }, 0)
          .to(cards[1], { yPercent: 0, scale: 1, opacity: 1, ease: 'none', duration: 1 }, 0);

        tl.to(cards[0], { scale: 0.86, y: -44, opacity: 0.16, ease: 'none', duration: 1 }, 1)
          .to(cards[1], { scale: 0.92, y: -22, opacity: 0.48, ease: 'none', duration: 1 }, 1)
          .to(cards[2], { yPercent: 0, scale: 1, opacity: 1, ease: 'none', duration: 1 }, 1);

        tl.to(cards[1], { scale: 0.87, y: -40, opacity: 0.18, ease: 'none', duration: 1 }, 2)
          .to(cards[2], { scale: 0.92, y: -22, opacity: 0.48, ease: 'none', duration: 1 }, 2)
          .to(cards[3], { yPercent: 0, scale: 1, opacity: 1, ease: 'none', duration: 1 }, 2);
      });

      // Mobile: Gentle unpinned scale-in reveal
      mm.add('(max-width: 1023px)', () => {
        gsap.from('.mobile-project-card', {
          y: 32,
          scale: 0.94,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });
      });

      return () => {
        pinTriggerRef.current = null;
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  const handleJumpToProject = (idx) => {
    setActiveProjectIndex(idx);
    const st = pinTriggerRef.current;
    if (st) {
      const targetProgress = idx / (projectsData.length - 1);
      const scrollY = st.start + targetProgress * (st.end - st.start);
      scrollToTarget(scrollY, 0);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-20 md:py-28 bg-transparent dark:bg-[#09090b] transition-colors duration-300"
    >
      {/* Subtle Hairline Section Divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl px-4 sm:px-6 pointer-events-none">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-slate-200 dark:via-white/10 to-transparent" />
      </div>

      {/* DESKTOP: Flagship Pinned 3D Stacking Cards */}
      <div
        ref={desktopPinRef}
        className="hidden lg:flex flex-col justify-center max-w-5xl xl:max-w-6xl mx-auto px-6 relative z-10 min-h-[calc(100vh-96px)]"
      >
        {/* Header + 01..04 Quick Jump Bar */}
        <div className="mb-8 flex items-end justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 mb-3 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
              <span className="text-slate-600 dark:text-zinc-400 font-mono text-xs uppercase tracking-wider font-semibold">
                {t('projects.subtitle')}
              </span>
            </div>
            <h2 className="text-4xl xl:text-5xl font-bold font-display text-slate-900 dark:text-white tracking-tight">
              {t('projects.title1')}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-500 dark:from-sky-400 dark:to-indigo-400">
                {t('projects.title2')}
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2 bg-white dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 rounded-full p-1.5 shadow-sm backdrop-blur-md">
            {projectsData.map((proj, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={proj.id}
                  onClick={() => handleJumpToProject(idx)}
                  className={`px-3.5 py-1.5 rounded-full font-mono text-xs font-semibold transition-all cursor-pointer ${isSelected
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25'
                    : 'text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                >
                  0{idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Stacked Deck */}
        <DroneSpotlightRegion
          id="projects-stage"
          triggerSelector="#projects"
          beamColor={projectsData[activeIdx]?.beamColor || '#f59e0b'}
        >
          <div
            className="relative w-full h-[480px] xl:h-[520px] overflow-visible"
            style={{ perspective: '1200px' }}
          >
          {projectsData.map((project, idx) => {
            const highlights = isVi ? project.highlightsVi : project.highlightsEn;

            return (
              <div
                key={project.id}
                ref={(el) => {
                  stackCardsRef.current[idx] = el;
                }}
                className="absolute inset-0 will-change-transform"
              >
                <SpotlightTiltCard
                  maxTilt={2.5}
                  className={`h-full rounded-[30px] bg-white dark:bg-[#101016] border ${project.accentBorder} p-6 xl:p-8 shadow-2xl shadow-slate-900/10 dark:shadow-black/70 flex flex-row gap-8 xl:gap-10 items-center overflow-hidden group relative`}
                >
                  {/* Top Accent Hairline & Corner Ambient Glow */}
                  <div
                    className={`absolute inset-x-10 top-0 h-[2px] bg-gradient-to-r ${project.accentTopBar} opacity-80`}
                  />
                  <div
                    className={`absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gradient-to-br ${project.accentGlow} blur-3xl pointer-events-none`}
                  />

                  {/* Oversized Editorial Watermark Index */}
                  <div className="absolute top-3 right-7 font-display font-bold text-6xl xl:text-7xl text-slate-900/[0.04] dark:text-white/[0.04] select-none pointer-events-none">
                    0{idx + 1}
                  </div>

                  {/* LEFT 54%: macOS / Browser Window Device Mockup */}
                  <div className="w-[54%] h-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-[#09090d] border border-slate-200/90 dark:border-white/10 shadow-xl flex flex-col relative group/img z-10">
                    {/* Browser Top Chrome */}
                    <div className="flex items-center justify-between px-4 py-2.5 bg-slate-200/75 dark:bg-white/[0.04] border-b border-slate-200/80 dark:border-white/10 shrink-0">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400/85" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" />
                      </div>
                      <div className="px-3 py-1 rounded-full bg-white/85 dark:bg-black/40 border border-slate-200/70 dark:border-white/10 text-[10px] font-mono text-slate-500 dark:text-zinc-400 truncate max-w-[230px]">
                        {project.domain}
                      </div>
                      <div className="inline-flex items-center gap-1.5 text-[10px] font-mono text-slate-500 dark:text-zinc-400">
                        {project.isLive && (
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                          </span>
                        )}
                        <span>{project.isLive ? 'LIVE' : 'ARCH'}</span>
                      </div>
                    </div>

                    {/* Screenshot */}
                    <div className="relative flex-1 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/img:scale-105"
                      />
                    </div>
                  </div>

                  {/* RIGHT 46%: Editorial Details */}
                  <div className="w-[46%] flex flex-col justify-center relative z-10">
                    <div
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold border mb-3.5 w-max ${project.tagColor}`}
                    >
                      {project.tag}
                    </div>

                    <h3 className="text-2xl xl:text-3xl font-bold font-display text-slate-900 dark:text-white mb-3">
                      {t(`projects.items.${project.id}.title`, project.title)}
                    </h3>

                    <p className="text-slate-600 dark:text-zinc-400 text-sm xl:text-base leading-relaxed mb-5 font-light">
                      {t(`projects.items.${project.id}.desc`, project.desc)}
                    </p>

                    {/* Architectural Highlights */}
                    <div className="grid grid-cols-2 gap-2.5 mb-5">
                      {highlights.map((hl, i) => (
                        <div
                          key={i}
                          className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 text-[11px] font-mono text-slate-700 dark:text-zinc-200 flex items-center gap-2"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: project.accentHex }}
                          />
                          <span className="truncate">{hl}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Pills */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.techs.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-full text-[11px] font-mono text-slate-700 dark:text-zinc-300 bg-slate-100 dark:bg-white/5 border border-slate-200/60 dark:border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3">
                      {project.demo && (
                        <MagneticButton>
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="justify-center flex items-center gap-2 px-6 py-2.5 bg-sky-500 hover:bg-sky-600 text-white rounded-full font-medium transition-all hover:scale-105 shadow-md shadow-sky-500/20 text-sm"
                          >
                            {t('projects.livePreview')}
                            <i className="fa-solid fa-arrow-up-right-from-square text-xs ml-0.5" />
                          </a>
                        </MagneticButton>
                      )}
                      <MagneticButton>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="justify-center flex items-center gap-2 px-6 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-800 dark:text-white rounded-full font-medium transition-all hover:scale-105 border border-slate-200/60 dark:border-white/10 text-sm"
                        >
                          <i className="fa-brands fa-github text-base" />
                          {t('projects.sourceCode')}
                        </a>
                      </MagneticButton>
                    </div>
                  </div>
                </SpotlightTiltCard>
              </div>
            );
          })}
          </div>
        </DroneSpotlightRegion>
      </div>

      {/* MOBILE & TABLET: Clean Unpinned Flagship Browser Cards */}
      <div className="lg:hidden max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 mb-4 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
            <span className="text-slate-600 dark:text-zinc-400 font-mono text-xs uppercase tracking-wider font-semibold">
              {t('projects.subtitle')}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-slate-900 dark:text-white tracking-tight">
            {t('projects.title1')}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-500 dark:from-sky-400 dark:to-indigo-400">
              {t('projects.title2')}
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectsData.map((project, idx) => (
            <div
              key={project.id}
              className={`mobile-project-card rounded-3xl bg-white dark:bg-[#101016] border ${project.accentBorder} p-5 shadow-md dark:shadow-none flex flex-col justify-between relative overflow-hidden`}
            >
              <div>
                {/* Browser Frame */}
                <div className="rounded-2xl overflow-hidden bg-slate-100 dark:bg-black/40 mb-5 border border-slate-200/80 dark:border-white/10">
                  <div className="flex items-center justify-between px-3 py-2 bg-slate-200/70 dark:bg-white/[0.04] border-b border-slate-200/70 dark:border-white/10">
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-rose-400" />
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 dark:text-zinc-400 truncate max-w-[170px]">
                      {project.domain}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">0{idx + 1}</span>
                  </div>
                  <div className="aspect-[16/10]">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold border mb-3 w-max ${project.tagColor}`}
                >
                  {project.tag}
                </div>
                <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white mb-2.5">
                  {t(`projects.items.${project.id}.title`, project.title)}
                </h3>
                <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed mb-5 font-light">
                  {t(`projects.items.${project.id}.desc`, project.desc)}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.techs.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full text-xs font-mono text-slate-700 dark:text-zinc-300 bg-slate-100 dark:bg-white/5 border border-slate-200/60 dark:border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 justify-center flex items-center gap-2 px-4 py-2.5 bg-sky-500 hover:bg-sky-600 text-white rounded-full font-medium text-sm"
                    >
                      {t('projects.livePreview')}
                      <i className="fa-solid fa-arrow-up-right-from-square text-xs" />
                    </a>
                  )}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 justify-center flex items-center gap-2 px-4 py-2.5 bg-slate-100 dark:bg-white/5 text-slate-800 dark:text-white rounded-full font-medium border border-slate-200/60 dark:border-white/10 text-sm"
                  >
                    <i className="fa-brands fa-github text-base" />
                    {t('projects.sourceCode')}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;