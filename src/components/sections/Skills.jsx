import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useTranslation } from 'react-i18next';
import TechMarquee from './TechMarquee';
import { SKILLS_FOLDERS } from '../../data/skillsFolders';
import InteractiveFolder3D from '../ui/InteractiveFolder3D';
import FolderShowcaseModal from '../ui/FolderShowcaseModal';
import DroneSpotlightRegion from '../ui/DroneSpotlightRegion';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Skills = () => {
  const { t, i18n } = useTranslation();
  const isVi = i18n.language.startsWith('vi');
  const containerRef = useRef(null);
  const [activeFolderId, setActiveFolderId] = useState(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      gsap.fromTo(
        '.skills-header',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.skills-header',
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.skill-folder',
        { opacity: 0, y: 36, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.78,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.skills-folders-grid',
            start: 'top 84%',
            once: true,
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="skills"
      className="relative py-24 md:py-32 bg-transparent dark:bg-[#09090b] transition-colors duration-300"
    >
      {/* Subtle Hairline Section Divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl px-4 sm:px-6 pointer-events-none">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-slate-200 dark:via-white/10 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-20">
        {/* Section Header */}
        <div className="skills-header mb-14 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 mb-4 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
            <span className="text-slate-600 dark:text-zinc-400 font-mono text-xs uppercase tracking-wider font-semibold">
              {t('skills.subtitle')}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-slate-900 dark:text-white tracking-tight">
            {t('skills.title1')}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-500 dark:from-sky-400 dark:to-indigo-400">
              {t('skills.title2')}
            </span>
          </h2>

          {/* Interactive Hint Pill */}
          <div className="mt-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 shadow-sm backdrop-blur-md text-xs text-slate-600 dark:text-zinc-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>
              {isVi
                ? 'Rê chuột xem nhanh · Click để mở chi tiết từng thư mục'
                : 'Hover to peek · Click any folder to explore details'}
            </span>
          </div>
        </div>

        {/* Multi-Lane Marquee */}
        <div className="mb-14">
          <TechMarquee />
        </div>

        {/* 3 Interactive 3D macOS Folders */}
        <DroneSpotlightRegion id="skills-folders" beamColor="#38bdf8" className="mt-12">
          <div className="skills-folders-grid grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9">
            {SKILLS_FOLDERS.map((folder) => (
              <InteractiveFolder3D
                key={folder.id}
                folder={folder}
                onOpen={setActiveFolderId}
              />
            ))}
          </div>
        </DroneSpotlightRegion>
      </div>

      {/* Glass Showcase Modal */}
      <FolderShowcaseModal
        folders={SKILLS_FOLDERS}
        activeFolderId={activeFolderId}
        onSelectFolder={setActiveFolderId}
        onClose={() => setActiveFolderId(null)}
      />
    </section>
  );
};

export default Skills;
