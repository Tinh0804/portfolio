import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { resetDroneFocus, setDroneFocus } from '../../motion/motionStore';

const FOLDER_THEMES = {
  'core-stack': {
    backTop: '#0369a1',
    backBottom: '#075985',
    frontGradient:
      'linear-gradient(168deg, rgba(125,211,252,0.97) 0%, rgba(56,189,248,0.95) 44%, rgba(2,132,199,0.97) 100%)',
    frontGradientDark:
      'linear-gradient(168deg, rgba(56,189,248,0.9) 0%, rgba(14,165,233,0.84) 48%, rgba(3,105,161,0.94) 100%)',
    shadowColor: 'rgba(14, 165, 233, 0.36)',
    emblemIcon: 'fa-solid fa-code',
    tags: ['Java', 'Spring Boot', 'ReactJS'],
  },
  'data-cloud': {
    backTop: '#0f766e',
    backBottom: '#115e59',
    frontGradient:
      'linear-gradient(168deg, rgba(110,231,183,0.97) 0%, rgba(20,184,166,0.95) 46%, rgba(13,148,136,0.97) 100%)',
    frontGradientDark:
      'linear-gradient(168deg, rgba(52,211,153,0.9) 0%, rgba(16,185,129,0.84) 48%, rgba(15,118,110,0.94) 100%)',
    shadowColor: 'rgba(16, 185, 129, 0.34)',
    emblemIcon: 'fa-solid fa-cloud',
    tags: ['PostgreSQL', 'Redis', 'Docker · AWS'],
  },
  'certificates-gallery': {
    backTop: '#4338ca',
    backBottom: '#3730a3',
    frontGradient:
      'linear-gradient(168deg, rgba(165,180,252,0.97) 0%, rgba(129,140,248,0.95) 45%, rgba(79,70,229,0.97) 100%)',
    frontGradientDark:
      'linear-gradient(168deg, rgba(129,140,248,0.9) 0%, rgba(99,102,241,0.84) 48%, rgba(67,56,202,0.94) 100%)',
    shadowColor: 'rgba(99, 102, 241, 0.36)',
    emblemIcon: 'fa-solid fa-award',
    tags: ['TOEIC 725', 'Oracle', 'DevOps'],
  },
};

const CARD_TRANSFORMS = [
  {
    rest: 'translate(-76%, 8px) rotate(-10deg) scale(0.86)',
    hover: 'translate(-124%, -96px) rotate(-19deg) scale(1.16)',
    z: 11,
  },
  {
    rest: 'translate(-26%, -4px) rotate(-3deg) scale(0.92)',
    hover: 'translate(-42%, -118px) rotate(-7deg) scale(1.22)',
    z: 13,
  },
  {
    rest: 'translate(26%, -4px) rotate(3deg) scale(0.92)',
    hover: 'translate(42%, -118px) rotate(7deg) scale(1.22)',
    z: 12,
  },
  {
    rest: 'translate(76%, 8px) rotate(10deg) scale(0.86)',
    hover: 'translate(124%, -96px) rotate(19deg) scale(1.16)',
    z: 10,
  },
];

export default function InteractiveFolder3D({ folder, onOpen }) {
  const { i18n } = useTranslation();
  const isVi = i18n.language.startsWith('vi');
  const wrapRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const title = isVi ? folder.titleVi : folder.titleEn;
  const subtitle = isVi ? folder.subtitleVi : folder.subtitleEn;
  const countLabel = isVi ? folder.countLabelVi : folder.countLabelEn;
  const palette = FOLDER_THEMES[folder.id] || FOLDER_THEMES['core-stack'];
  const gradId = `macos-back-${folder.id}`;

  const handleEnter = () => {
    setIsHovered(true);
    const el = wrapRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const nx = ((rect.left + rect.width * 0.5) / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -(((rect.top + rect.height * 0.5) / Math.max(1, window.innerHeight)) * 2 - 1);
      setDroneFocus(nx, ny, folder.accentHex);
    } else {
      setDroneFocus(folder.droneFocus[0], folder.droneFocus[1], folder.accentHex);
    }
  };

  const handleLeave = () => {
    setIsHovered(false);
    resetDroneFocus();
  };

  return (
    <div
      ref={wrapRef}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={`skill-folder relative w-full pt-14 sm:pt-16 select-none overflow-visible ${
        isHovered ? 'z-40' : 'z-10'
      }`}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpen(folder.id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpen(folder.id);
          }
        }}
        onFocus={handleEnter}
        onBlur={handleLeave}
        className="group relative w-full text-left focus:outline-none cursor-pointer overflow-visible"
        style={{ perspective: '1200px' }}
      >
        {/* Ambient Color Glow Beneath macOS Folder */}
        <div
          className="absolute inset-x-6 top-6 bottom-0 rounded-[36px] blur-2xl transition-opacity duration-500 pointer-events-none"
          style={{
            background: palette.shadowColor,
            opacity: isHovered ? 0.72 : 0.3,
          }}
        />

        {/* macOS 3D Folder Assembly */}
        <div
          className="relative w-full aspect-[1.2/1] overflow-visible transition-transform duration-500 ease-out"
          style={{ transform: isHovered ? 'translateY(-6px)' : 'translateY(0px)' }}
        >
          {/* 1. Authentic macOS Folder Backplate SVG (Curved Shoulder Tab) */}
          <svg
            viewBox="0 0 380 300"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full drop-shadow-[0_14px_26px_rgba(15,23,42,0.16)] dark:drop-shadow-[0_18px_34px_rgba(0,0,0,0.6)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={palette.backTop} />
                <stop offset="100%" stopColor={palette.backBottom} />
              </linearGradient>
            </defs>
            <path
              d="M 24 0 L 122 0 C 142 0 150 28 172 28 L 356 28 C 370 28 380 38 380 52 L 380 276 C 380 289 370 300 356 300 L 24 300 C 10 300 0 289 0 276 L 0 24 C 0 10 10 0 24 0 Z"
              fill={`url(#${gradId})`}
            />
            <path
              d="M 24 1.5 L 122 1.5 C 141 1.5 149 29.5 172 29.5 L 356 29.5"
              fill="none"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1.5"
            />
          </svg>

          {/* Tab Index Inside Curved Shoulder */}
          <div className="absolute top-[2.4%] left-[5.5%] z-10 flex items-center gap-1.5 pointer-events-none">
            <span className="w-1.5 h-1.5 rounded-full bg-white/95 shadow-[0_0_6px_rgba(255,255,255,0.9)]" />
            <span className="font-mono text-[10px] sm:text-[11px] font-bold tracking-widest text-white uppercase">
              {folder.index}
            </span>
          </div>

          {/* 2. Enlarged Peeking Inner Cards -> Fan Out Big & Clear on Hover! */}
          <div className="absolute inset-x-0 bottom-[56%] h-[126px] z-[15] flex items-end justify-center pointer-events-none overflow-visible">
            {folder.previews.slice(0, 4).map((item, idx) => {
              const slot = CARD_TRANSFORMS[idx] || CARD_TRANSFORMS[1];
              const imgSrc = item.thumb || item.thumbnail;

              return (
                <div
                  key={item.label}
                  style={{
                    transform: isHovered ? slot.hover : slot.rest,
                    zIndex: isHovered ? slot.z + 20 : slot.z,
                    transitionDelay: isHovered ? `${idx * 35}ms` : '0ms',
                  }}
                  className="absolute bottom-0 w-[96px] sm:w-[112px] rounded-2xl bg-white/98 dark:bg-[#141726]/98 border border-slate-200/90 dark:border-white/25 shadow-[0_14px_32px_rgba(15,23,42,0.26)] dark:shadow-[0_16px_38px_rgba(0,0,0,0.72)] p-2.5 flex flex-col items-center justify-center gap-1.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                >
                  {imgSrc ? (
                    <img
                      src={imgSrc}
                      alt={item.label}
                      loading="lazy"
                      className="w-full h-13 sm:h-14 object-cover rounded-xl border border-slate-200/80 dark:border-white/15"
                    />
                  ) : item.icon ? (
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-slate-100 dark:bg-white/10 flex items-center justify-center p-1.5">
                      <img src={item.icon} alt={item.label} className="w-full h-full object-contain" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-indigo-50 dark:bg-indigo-500/20 border border-indigo-200/70 dark:border-indigo-400/30 flex items-center justify-center">
                      <i className={`${item.iconClass || 'fa-solid fa-award text-indigo-500'} text-xl`} />
                    </div>
                  )}

                  <span className="text-[10.5px] sm:text-[11px] font-bold text-slate-900 dark:text-white leading-tight truncate max-w-full">
                    {item.label}
                  </span>
                  <span className="text-[9px] font-mono text-slate-500 dark:text-zinc-400 leading-none truncate max-w-full">
                    {item.sub}
                  </span>
                </div>
              );
            })}
          </div>

          {/* 3. Centered "Open full ->" Action Pill Nestled Cleanly Between Fanned Cards & Front Flap */}
          <div
            className={`absolute left-1/2 -translate-x-1/2 bottom-[60%] z-[38] transition-all duration-300 ease-out ${
              isHovered
                ? 'opacity-100 -translate-y-1.5 scale-100 pointer-events-auto'
                : 'opacity-0 translate-y-2 scale-90 pointer-events-none'
            }`}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpen(folder.id);
              }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/95 dark:bg-white text-white dark:text-slate-900 text-[11.5px] font-bold shadow-[0_10px_28px_rgba(0,0,0,0.45)] border border-white/25 dark:border-slate-900/15 hover:scale-105 transition-transform whitespace-nowrap cursor-pointer"
            >
              <span>{isVi ? 'Xem chi tiết' : 'Open full'}</span>
              <i className="fa-solid fa-arrow-right text-[10px]" />
            </button>
          </div>

          {/* 4. Glossy macOS Front Cover Flap */}
          <div
            className="absolute inset-x-0 bottom-0 h-[65%] z-20 rounded-[22px] sm:rounded-[26px] overflow-hidden border border-white/50 dark:border-white/25 shadow-[0_14px_30px_rgba(15,23,42,0.18)] dark:shadow-[0_18px_36px_rgba(0,0,0,0.48)] backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] origin-bottom"
            style={{
              background: palette.frontGradient,
              transform: isHovered ? 'rotateX(-32deg)' : 'rotateX(0deg)',
            }}
          >
            <div
              className="hidden dark:block absolute inset-0 pointer-events-none"
              style={{ background: palette.frontGradientDark }}
            />
            <div className="absolute inset-x-0 top-0 h-[1.5px] bg-white/80 pointer-events-none" />
            <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-white/30 to-transparent pointer-events-none" />
            <div className="absolute -right-3 -bottom-2 text-[88px] text-white/[0.15] pointer-events-none leading-none">
              <i className={palette.emblemIcon} />
            </div>

            <div className="relative z-10 h-full px-5 pt-3.5 pb-5 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/25 dark:bg-black/25 border border-white/40 text-white text-[10.5px] font-semibold backdrop-blur-sm">
                  <i className={`${palette.emblemIcon} text-[10px]`} />
                  {countLabel}
                </span>
                <span className="w-7 h-7 rounded-xl bg-white/22 dark:bg-black/22 border border-white/35 flex items-center justify-center text-white text-[11px]">
                  <i className="fa-solid fa-arrow-up-right-from-square" />
                </span>
              </div>

              <div className="my-auto py-0.5">
                <h3 className="text-base sm:text-lg font-bold font-display text-white tracking-tight drop-shadow-[0_1px_2px_rgba(15,23,42,0.22)]">
                  {title}
                </h3>
                <p className="text-[11.5px] sm:text-xs text-white/92 font-normal line-clamp-1 mt-0.5 drop-shadow-[0_1px_1px_rgba(15,23,42,0.16)]">
                  {subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pb-1">
                {palette.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md bg-white/22 dark:bg-black/25 border border-white/30 text-[10px] font-mono font-semibold text-white tracking-wide"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Signature macOS Dual Embossed Bottom Grooves */}
            <div className="absolute inset-x-0 bottom-3 h-[2px] bg-black/[0.09] pointer-events-none" />
            <div className="absolute inset-x-0 bottom-[11px] h-[1px] bg-white/40 pointer-events-none" />
            <div className="absolute inset-x-0 bottom-1.5 h-[2px] bg-black/[0.09] pointer-events-none" />
            <div className="absolute inset-x-0 bottom-[5px] h-[1px] bg-white/35 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
