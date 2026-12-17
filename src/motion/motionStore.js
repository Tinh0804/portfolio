const projectListeners = new Set();
const beeLightListeners = new Set();

export const motionStore = {
  progress: 0,
  velocity: 0,
  activeSection: 'home',
  sectionProgress: {
    home: 0,
    about: 0,
    journey: 0,
    skills: 0,
    projects: 0,
    contact: 0,
  },
  activeProjectIndex: 0,
  mouse: { x: 0, y: 0 },
  dronePulseAt: 0,
  droneExpanded: false,
  beamColor: '#38bdf8',
  beamFocus: { x: -0.25, y: 0.0 },
  hasManualFocus: false,
  droneScreenPos: { x: 0.88, y: 0.24 },
  activeBeamTarget: { cx: 0.48, cy: 0.52, rx: 0.34, ry: 0.24, active: false, id: 'home' },
  beeLightEnabled: true,
  modalOpen: false,
  reducedMotion: false,
  isMobile: false,
  lenis: null,
};

export function setActiveProjectIndex(index) {
  const clamped = Math.max(0, Math.min(3, index));
  if (motionStore.activeProjectIndex !== clamped) {
    motionStore.activeProjectIndex = clamped;
    motionStore.dronePulseAt = performance.now();
    projectListeners.forEach((fn) => fn(clamped));
  }
}

export function subscribeActiveProject(fn) {
  projectListeners.add(fn);
  return () => projectListeners.delete(fn);
}

export function triggerDronePulse() {
  motionStore.dronePulseAt = performance.now();
}

export function toggleBeeLight() {
  motionStore.beeLightEnabled = !motionStore.beeLightEnabled;
  beeLightListeners.forEach((fn) => fn(motionStore.beeLightEnabled));
  return motionStore.beeLightEnabled;
}

export function subscribeBeeLight(fn) {
  beeLightListeners.add(fn);
  return () => beeLightListeners.delete(fn);
}

export function setDroneFocus(x, y, color) {
  motionStore.beamFocus.x = x;
  motionStore.beamFocus.y = y;
  motionStore.hasManualFocus = true;
  if (color) {
    motionStore.beamColor = color;
  }
}

export function resetDroneFocus() {
  motionStore.hasManualFocus = false;
}

export function setActiveSpotlightRegion(id, rectNorm, color) {
  motionStore.activeBeamTarget.id = id;
  motionStore.activeBeamTarget.cx = rectNorm.cx;
  motionStore.activeBeamTarget.cy = rectNorm.cy;
  motionStore.activeBeamTarget.rx = rectNorm.rx;
  motionStore.activeBeamTarget.ry = rectNorm.ry;
  motionStore.activeBeamTarget.active = true;
  if (color && !motionStore.hasManualFocus) {
    motionStore.beamColor = color;
  }
}

export function clearActiveSpotlightRegion(id) {
  if (motionStore.activeBeamTarget.id === id) {
    motionStore.activeBeamTarget.active = false;
  }
}

export function setModalOpen(isOpen) {
  motionStore.modalOpen = isOpen;
  if (motionStore.lenis) {
    if (isOpen) motionStore.lenis.stop();
    else motionStore.lenis.start();
  }
}

export function scrollToTarget(target, offset = -12) {
  if (motionStore.lenis) {
    motionStore.lenis.scrollTo(target, { offset, duration: 1.1 });
    return;
  }
  if (typeof target === 'string') {
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' });
  } else if (target && typeof target.scrollIntoView === 'function') {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
