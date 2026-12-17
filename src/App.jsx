import React from 'react';
import Preloader from './components/ui/Preloader';
import CustomCursor from './components/ui/CustomCursor';
import ScrollProgressBar from './components/ui/ScrollProgressBar';
import BackgroundBlobs from './components/layout/BackgroundBlobs';
import DroneLightBeam from './components/ui/DroneLightBeam';
import OrbitalDroneCanvas from './components/three/OrbitalDroneCanvas';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Journey from './components/sections/Journey';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';
import FloatingHeart from './components/ui/FloatingHeart';
import { useActiveNav } from './hooks/useActiveNav';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import './index.css';

function App() {
  const activeSection = useActiveNav();
  useSmoothScroll();

  return (
    <div className="overflow-x-clip font-sans min-h-screen relative">
      <ScrollProgressBar />
      <CustomCursor />
      <Preloader />
      <BackgroundBlobs />
      <DroneLightBeam />
      <OrbitalDroneCanvas />
      <Navbar activeSection={activeSection} />

      <main className="relative z-10">
        <Hero />
        <About />
        <Journey />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
      <FloatingHeart />
    </div>
  );
}

export default App;
