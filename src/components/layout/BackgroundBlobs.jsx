import React from 'react';

const BackgroundBlobs = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1] bg-[#FCFCFD] dark:bg-[#09090b] transition-colors duration-500 [contain:strict] [backface-visibility:hidden]">
      {/* Pure Milky White Light Mode Subtle Silk Sheen (hidden in Dark Mode) */}
      <div className="dark:hidden absolute inset-0 bg-[linear-gradient(180deg,#FFFFFF_0%,#FCFCFD_52%,#F9FAFB_100%)] pointer-events-none" />
      <div className="dark:hidden absolute -top-36 -right-24 w-[640px] h-[640px] rounded-full bg-gradient-to-br from-white via-sky-50/45 to-transparent blur-[130px] transform-gpu pointer-events-none" />
      <div className="dark:hidden absolute top-[32%] -left-32 w-[560px] h-[560px] rounded-full bg-gradient-to-tr from-slate-100/45 via-white to-transparent blur-[140px] transform-gpu pointer-events-none" />

      {/* Dark Mode Ambient Glows (unchanged) */}
      <div className="hidden dark:block absolute -top-32 -right-32 w-[650px] h-[650px] rounded-full bg-gradient-to-br from-sky-500/10 via-indigo-500/5 to-transparent blur-[140px] transform-gpu pointer-events-none [backface-visibility:hidden]" />
      <div className="hidden dark:block absolute top-1/3 -left-32 w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-indigo-600/10 via-sky-500/5 to-transparent blur-[160px] transform-gpu pointer-events-none [backface-visibility:hidden]" />
      <div className="hidden dark:block absolute -bottom-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full bg-gradient-to-t from-sky-500/5 via-indigo-500/5 to-transparent blur-[150px] transform-gpu pointer-events-none [backface-visibility:hidden]" />

      {/* Subtle Engineering Mesh Grid Overlay (Dark Mode only — Light Mode stays 100% spotless) */}
      <div className="hidden dark:block absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_60%,transparent_100%)] opacity-75 pointer-events-none [backface-visibility:hidden]" />
    </div>
  );
};

export default BackgroundBlobs;
