import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { setModalOpen } from '../../motion/motionStore';

export default function FolderShowcaseModal({ folders, activeFolderId, onSelectFolder, onClose }) {
  const { i18n } = useTranslation();
  const isVi = i18n.language.startsWith('vi');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxImage, setLightboxImage] = useState(null);

  const activeFolder = folders.find((f) => f.id === activeFolderId) || null;
  const isCertFolder = Boolean(activeFolder?.certificates);
  const skills = activeFolder?.skills || [];
  const certs = activeFolder?.certificates || [];
  const safeSkillIndex = selectedIndex < skills.length ? selectedIndex : 0;
  const selectedSkill = skills[safeSkillIndex] || null;

  useEffect(() => {
    setModalOpen(Boolean(activeFolder));
    if (!activeFolder) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        if (lightboxImage) setLightboxImage(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      setModalOpen(false);
    };
  }, [activeFolder, lightboxImage, onClose]);

  const handleSwitchFolder = (folderId) => {
    setSelectedIndex(0);
    onSelectFolder(folderId);
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {activeFolder && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 bg-slate-950/60 dark:bg-black/78 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[86vh] flex flex-col rounded-2xl bg-[#ffffff] dark:bg-[#111216] border border-slate-200/90 dark:border-white/12 shadow-[0_30px_90px_rgba(0,0,0,0.45)] overflow-hidden"
          >
            {/* Authentic macOS Finder Window Chrome Bar */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-slate-200/80 dark:border-white/[0.08] bg-slate-50/95 dark:bg-[#16171d]">
              {/* Left: macOS Traffic Lights */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close folder"
                  className="w-3 h-3 rounded-full bg-[#ff5f57] hover:brightness-90 transition cursor-pointer"
                />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>

              {/* Center: Clean Segmented Folder Switcher */}
              <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-white/[0.05] overflow-x-auto">
                {folders.map((f) => {
                  const selected = f.id === activeFolder.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => handleSwitchFolder(f.id)}
                      className={`px-3 py-1 rounded-md text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                        selected
                          ? 'bg-white dark:bg-white/12 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {isVi ? f.titleVi : f.titleEn}
                    </button>
                  );
                })}
              </div>

              {/* Right: Minimal Close Text / Esc Hint */}
              <button
                type="button"
                onClick={onClose}
                className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400 hover:text-slate-700 dark:text-zinc-500 dark:hover:text-zinc-200 transition-colors cursor-pointer shrink-0"
              >
                <span>ESC</span>
              </button>
            </div>

            {/* Window Body */}
            <div data-lenis-prevent className="overflow-y-auto flex-1">
              {/* FOLDERS 01 & 02: Authentic 2-Pane Finder / Inspector Layout (Zero AI Card Wall!) */}
              {!isCertFolder && (
                <div className="grid grid-cols-1 md:grid-cols-12 min-h-[460px]">
                  {/* Left Pane: Clean Hairline Directory List */}
                  <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-slate-200/80 dark:border-white/[0.08] bg-slate-50/60 dark:bg-[#13141a] p-3">
                    <div className="px-3 pt-1 pb-2.5 flex items-center justify-between">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                        {isVi ? activeFolder.titleVi : activeFolder.titleEn}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400 dark:text-zinc-500">
                        {skills.length}
                      </span>
                    </div>

                    <div className="space-y-0.5">
                      {skills.map((skill, idx) => {
                        const isSelected = idx === safeSkillIndex;
                        return (
                          <button
                            key={skill.name}
                            type="button"
                            onClick={() => setSelectedIndex(idx)}
                            onMouseEnter={() => setSelectedIndex(idx)}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-slate-900 text-white dark:bg-white/[0.1] dark:text-white'
                                : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-200/60 dark:hover:bg-white/[0.04]'
                            }`}
                          >
                            <div
                              className={`w-7 h-7 rounded-md p-1 flex items-center justify-center shrink-0 ${
                                isSelected
                                  ? 'bg-white/15'
                                  : 'bg-white dark:bg-white/[0.06] border border-slate-200/70 dark:border-white/[0.08]'
                              }`}
                            >
                              <img
                                src={skill.icon}
                                alt={skill.name}
                                className={`w-full h-full object-contain ${
                                  skill.invertInDark ? 'dark:invert' : ''
                                }`}
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-medium truncate leading-tight">
                                {skill.name}
                              </p>
                              <p
                                className={`text-[11px] truncate mt-0.5 ${
                                  isSelected
                                    ? 'text-slate-300 dark:text-zinc-300'
                                    : 'text-slate-400 dark:text-zinc-500'
                                }`}
                              >
                                {skill.role}
                              </p>
                            </div>
                            <i
                              className={`fa-solid fa-chevron-right text-[10px] transition-opacity ${
                                isSelected ? 'opacity-80' : 'opacity-0'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Pane: Focused Editorial Inspector Detail */}
                  <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-white dark:bg-[#111216]">
                    {selectedSkill && (
                      <div>
                        <div className="flex items-center gap-4 pb-6 border-b border-slate-200/80 dark:border-white/[0.08]">
                          <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/10 p-3 flex items-center justify-center shrink-0">
                            <img
                              src={selectedSkill.icon}
                              alt={selectedSkill.name}
                              className={`w-full h-full object-contain ${
                                selectedSkill.invertInDark ? 'dark:invert' : ''
                              }`}
                            />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold font-display text-slate-900 dark:text-white tracking-tight">
                              {selectedSkill.name}
                            </h3>
                            <p className="text-sm text-slate-500 dark:text-zinc-400 mt-0.5">
                              {selectedSkill.role} · {selectedSkill.experience}
                            </p>
                          </div>
                        </div>

                        <div className="mt-6">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-3">
                            {isVi ? 'Ứng dụng thực tế' : 'Production Usage'}
                          </h4>
                          <p className="text-base sm:text-[17px] text-slate-700 dark:text-zinc-200 leading-relaxed font-normal">
                            {isVi ? selectedSkill.useCaseVi : selectedSkill.useCaseEn}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Clean Minimal Footer Info */}
                    <div className="mt-10 pt-5 border-t border-slate-200/70 dark:border-white/[0.08] flex items-center justify-between text-xs text-slate-400 dark:text-zinc-500 font-mono">
                      <span>
                        {safeSkillIndex + 1} / {skills.length} ·{' '}
                        {isVi ? activeFolder.subtitleVi : activeFolder.subtitleEn}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* FOLDER 03: Certificates ONLY (Clean Editorial List with Real Certificate Image Slots) */}
              {isCertFolder && (
                <div className="p-5 sm:p-7">
                  <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-white/[0.08]">
                    <div>
                      <h3 className="text-2xl font-bold font-display text-slate-900 dark:text-white tracking-tight">
                        {isVi ? 'Chứng chỉ & Thành tích' : 'Certificates'}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1">
                        {isVi
                          ? 'TOEIC 725, Oracle Foundations Associate và chứng chỉ DevOps'
                          : 'TOEIC 725, Oracle Foundations Associate, and DevOps certification'}
                      </p>
                    </div>

                    <a
                      href="/assets/LeHoangQuachTinh_FullstackDeveloper_CV.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-slate-900 text-xs font-semibold transition-colors"
                    >
                      <i className="fa-regular fa-file-pdf" />
                      <span>{isVi ? 'Xem CV (PDF)' : 'View CV (PDF)'}</span>
                    </a>
                  </div>

                  {/* Clean Editorial Certificate Rows */}
                  <div className="divide-y divide-slate-200/80 dark:divide-white/[0.08]">
                    {certs.map((cert) => (
                      <div
                        key={cert.id}
                        className="py-5 first:pt-6 last:pb-2 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
                      >
                        {/* Left: Real Certificate Image (or Clean Typographic Plaque until uploaded) */}
                        <div className="sm:col-span-4">
                          {cert.image ? (
                            <button
                              type="button"
                              onClick={() => setLightboxImage(cert.image)}
                              className="w-full overflow-hidden rounded-xl border border-slate-200 dark:border-white/10 cursor-zoom-in group"
                            >
                              <img
                                src={cert.image}
                                alt={isVi ? cert.titleVi : cert.titleEn}
                                className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </button>
                          ) : (
                            <div
                              className="w-full h-28 rounded-xl border border-slate-200/90 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] flex flex-col items-center justify-center px-4 text-center relative overflow-hidden"
                            >
                              <div
                                className="absolute inset-x-0 top-0 h-1"
                                style={{ backgroundColor: cert.accent }}
                              />
                              <span
                                className="text-3xl font-extrabold font-display tracking-tight"
                                style={{ color: cert.accent }}
                              >
                                {cert.code}
                              </span>
                              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 dark:text-zinc-500 mt-1">
                                {cert.codeLabel}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Right: Clean Certificate Metadata */}
                        <div className="sm:col-span-8">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-mono text-slate-500 dark:text-zinc-400">
                              {cert.issuer}
                            </span>
                            <span className="text-xs font-mono text-slate-400 dark:text-zinc-500">
                              {cert.category}
                            </span>
                          </div>
                          <h4 className="text-lg font-bold text-slate-900 dark:text-white mt-1 tracking-tight">
                            {isVi ? cert.titleVi : cert.titleEn}
                          </h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mt-1.5">
                            {isVi ? cert.descVi : cert.descEn}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Image Lightbox for Uploaded Certificate Scans */}
          {lightboxImage && (
            <div
              onClick={() => setLightboxImage(null)}
              className="fixed inset-0 z-[130] bg-black/88 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
            >
              <img
                src={lightboxImage}
                alt="Certificate Preview"
                className="max-w-full max-h-[88vh] rounded-xl shadow-2xl border border-white/15"
              />
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
