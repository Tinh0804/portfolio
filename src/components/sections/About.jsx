import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useTranslation, Trans } from 'react-i18next';
import SpotlightTiltCard from '../ui/SpotlightTiltCard';
import MagneticButton from '../ui/MagneticButton';
import DroneSpotlightRegion from '../ui/DroneSpotlightRegion';
import { resetDroneFocus, setDroneFocus } from '../../motion/motionStore';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const About = () => {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const portraitWrapRef = useRef(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      gsap.from('.about-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      if (portraitWrapRef.current) {
        gsap.fromTo(
          portraitWrapRef.current,
          { y: 20 },
          {
            y: -22,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  const pillars = [
    {
      num: '01',
      icon: 'fa-solid fa-diagram-project',
      title: t('about.card1Title'),
      desc: t('about.card1Desc'),
      accentText: 'text-indigo-500 dark:text-indigo-400',
      accentBg: 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200/60 dark:border-indigo-500/20',
      hoverBorder: 'hover:border-indigo-400/50',
      beamHex: '#818cf8',
    },
    {
      num: '02',
      icon: 'fa-solid fa-bolt-lightning',
      title: t('about.card2Title'),
      desc: t('about.card2Desc'),
      accentText: 'text-sky-500 dark:text-sky-400',
      accentBg: 'bg-sky-50 dark:bg-sky-500/10 border-sky-200/60 dark:border-sky-500/20',
      hoverBorder: 'hover:border-sky-400/50',
      beamHex: '#38bdf8',
    },
    {
      num: '03',
      icon: 'fa-solid fa-shield-halved',
      title: t('about.card3Title'),
      desc: t('about.card3Desc'),
      accentText: 'text-emerald-500 dark:text-emerald-400',
      accentBg: 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200/60 dark:border-emerald-500/20',
      hoverBorder: 'hover:border-emerald-400/50',
      beamHex: '#10b981',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 md:py-32 bg-transparent dark:bg-[#09090b] transition-colors duration-300"
    >
      {/* Subtle Hairline Section Divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl px-4 sm:px-6 pointer-events-none">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-slate-200 dark:via-white/10 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-20">
        {/* Section Header */}
        <div className="about-reveal mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 mb-4 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
            <span className="text-slate-600 dark:text-zinc-400 font-mono text-xs uppercase tracking-wider font-semibold">
              {t('about.subtitle')}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-slate-900 dark:text-white tracking-tight">
            {t('about.title1')}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-500 dark:from-sky-400 dark:to-indigo-400">
              {t('about.title2')}
            </span>
          </h2>
        </div>

        {/* Open Canvas Split: Editorial Bio (Left) + Background-Removed Cutout Portrait Directly on Web Canvas (Right) */}
        <DroneSpotlightRegion
          id="about-bio"
          beamColor="#38bdf8"
          className="mb-12 md:mb-16"
        >
          <div
            onMouseEnter={() => setDroneFocus(-0.25, -0.08, '#38bdf8')}
            onMouseLeave={resetDroneFocus}
            className="about-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
          >
            {/* Left Column: Enlarged Cutout Portrait Floating Directly on Page Background */}
            <div className="lg:col-span-5 order-1 flex justify-center lg:justify-start">
              <div
                ref={portraitWrapRef}
                className="relative w-full max-w-[390px] sm:max-w-[440px] lg:max-w-[500px] flex items-end justify-center will-change-transform"
              >
                {/* Studio Rim Halo behind Cutout Subject */}
                <div
                  className="absolute inset-x-4 top-8 bottom-6 rounded-full bg-gradient-to-tr from-sky-400/25 via-indigo-400/20 to-cyan-300/15 dark:from-sky-400/22 dark:via-indigo-500/18 dark:to-cyan-400/10 blur-[64px] pointer-events-none"
                  aria-hidden="true"
                />

                {/* Subtle Orbital Ring Accent Behind Shoulders */}
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[82%] aspect-square rounded-full border border-sky-500/20 dark:border-sky-400/15 pointer-events-none"
                  aria-hidden="true"
                />
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[96%] aspect-square rounded-full border border-dashed border-indigo-400/20 dark:border-indigo-400/15 pointer-events-none"
                  aria-hidden="true"
                />

                {/* Background-Removed Cutout Portrait (Enlarged) */}
                <img
                  src="/assets/images/avatar-cutout.png"
                  alt="Lê Hoàng Quách Tỉnh - Fullstack Software Engineer"
                  loading="lazy"
                  decoding="async"
                  className="relative z-10 w-full h-auto max-h-[530px] object-contain object-bottom drop-shadow-[0_24px_38px_rgba(14,165,233,0.16)] dark:drop-shadow-[0_24px_42px_rgba(56,189,248,0.22)] select-none"
                  style={{
                    maskImage:
                      'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 78%, rgba(0,0,0,0.45) 91%, transparent 100%)',
                    WebkitMaskImage:
                      'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 78%, rgba(0,0,0,0.45) 91%, transparent 100%)',
                  }}
                />
              </div>
            </div>

            {/* Right Column: Editorial Bio, Socials & CV Actions */}
            <div className="lg:col-span-7 order-2">
              {/* Status Pill */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.06] border border-slate-200/90 dark:border-white/10 backdrop-blur-md mb-7 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-slate-700 dark:text-zinc-200 font-medium text-xs md:text-sm">
                  {t('about.status')}
                </span>
              </div>

              <div className="space-y-5 text-slate-600 dark:text-zinc-300 text-base md:text-lg leading-relaxed font-light">
                <p className="text-2xl sm:text-3xl md:text-[2rem] leading-[1.35] font-normal text-slate-900 dark:text-white tracking-tight">
                  <Trans i18nKey="about.bio1">
                    Hello! I&apos;m <strong className="font-semibold">Lê Hoàng Quách Tỉnh</strong>. A Software Engineer passionate about backend architecture, real-time distributed systems, and modern web applications.
                  </Trans>
                </p>
                <p className="max-w-2xl text-slate-600 dark:text-zinc-400 text-base md:text-lg leading-relaxed">
                  {t('about.bio2')}
                </p>
              </div>

              {/* Social & CV Actions */}
              <div className="mt-9 pt-7 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-5">
                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/Tinh0804"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="w-11 h-11 rounded-full flex items-center justify-center bg-white text-slate-700 hover:bg-slate-100 dark:bg-white/10 dark:text-zinc-200 dark:hover:bg-white/20 border border-slate-200/80 dark:border-white/10 hover:scale-110 transition-all duration-300 shadow-sm"
                  >
                    <i className="fa-brands fa-github text-xl" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/lê-hoàng-quách-tỉnh-56a0a0376"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-11 h-11 rounded-full flex items-center justify-center bg-sky-50 text-sky-600 hover:bg-sky-100 dark:bg-sky-500/15 dark:text-sky-400 dark:hover:bg-sky-500/25 border border-sky-200/70 dark:border-sky-500/25 hover:scale-110 transition-all duration-300 shadow-sm"
                  >
                    <i className="fa-brands fa-linkedin-in text-lg" />
                  </a>

                  <a
                    href="mailto:tinhlelaptrinh@gmail.com"
                    aria-label="Email"
                    className="w-11 h-11 rounded-full flex items-center justify-center bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-400 dark:hover:bg-indigo-500/25 border border-indigo-200/70 dark:border-indigo-500/25 hover:scale-110 transition-all duration-300 shadow-sm"
                  >
                    <i className="fa-solid fa-envelope text-lg" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <MagneticButton
                    as="a"
                    href="/assets/LeHoangQuachTinh_FullstackDeveloper_CV.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    strength={0.22}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-100 dark:bg-white/10 dark:hover:bg-white/20 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white font-semibold text-sm transition-colors duration-300 shadow-sm"
                  >
                    <i className="fa-regular fa-eye text-xs" />
                    <span>{t('about.viewCv')}</span>
                  </MagneticButton>

                  <MagneticButton
                    as="a"
                    href="/assets/LeHoangQuachTinh_FullstackDeveloper_CV.pdf"
                    download="LeHoangQuachTinh_FullstackDeveloper_CV.pdf"
                    strength={0.22}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 dark:hover:bg-sky-400 text-white font-semibold text-sm transition-colors duration-300 shadow-lg shadow-slate-900/15 dark:shadow-sky-500/25"
                  >
                    <i className="fa-solid fa-download text-xs" />
                    <span>{t('about.downloadCv')}</span>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </DroneSpotlightRegion>

        {/* 3 Floating Engineering Pillar Modules */}
        <DroneSpotlightRegion id="about-pillars" beamColor="#818cf8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {pillars.map((pillar) => (
              <SpotlightTiltCard
                key={pillar.num}
                maxTilt={4.5}
                onMouseEnter={() => setDroneFocus(-0.5, 0.25, pillar.beamHex)}
                onMouseLeave={resetDroneFocus}
                className={`about-reveal bg-white/95 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/10 ${pillar.hoverBorder} rounded-[28px] p-7 sm:p-8 flex flex-col justify-between shadow-lg shadow-slate-900/[0.04] dark:shadow-2xl transition-all duration-300 backdrop-blur-xl`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${pillar.accentBg}`}>
                    <i className={`${pillar.icon} ${pillar.accentText} text-xl`} />
                  </div>
                  <span className="font-mono text-xs font-semibold tracking-widest text-slate-400 dark:text-zinc-500">
                    {pillar.num}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2.5 tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed font-light">
                    {pillar.desc}
                  </p>
                </div>
              </SpotlightTiltCard>
            ))}
          </div>
        </DroneSpotlightRegion>
      </div>
    </section>
  );
};

export default About;
