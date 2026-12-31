import React, { Suspense, lazy, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MagicProvider, SectionId, useMagic } from './context/MagicContext';
import { GriffinCompanion } from './components/GriffinCompanion/GriffinCompanion';
import { LoadingScreen } from './components/LoadingScreen/LoadingScreen';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { About } from './components/About/About';
import { Skills } from './components/Skills/Skills';
import { Projects } from './components/Projects/Projects';
import { CertificateGallery } from './components/CertificateGallery/CertificateGallery';
import { EventsMemories } from './components/EventsMemories/EventsMemories';
import { Timeline } from './components/Timeline/Timeline';
import { Contact } from './components/Contact/Contact';
import { CompanionDock } from './components/CompanionDock/CompanionDock';
import { TouchRippleLayer } from './components/TouchRipple/TouchRippleLayer';

// Lazy-load the Three.js WebGL stage so the Hero & UI paint instantaneously
const RoyalCanvasStage = lazy(() =>
  import('./components/RoyalScene/RoyalCanvasStage').then((m) => ({
    default: m.RoyalCanvasStage,
  }))
);

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS: SectionId[] = [
  'hero',
  'about',
  'skills',
  'projects',
  'certificates',
  'events',
  'timeline',
  'contact',
];

function PortfolioShell() {
  const { setActiveSection, reducedMotion, introOpen } = useMagic();

  useEffect(() => {
    if (reducedMotion || introOpen) return;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion, introOpen]);

  useEffect(() => {
    if (introOpen) return;

    const triggers = SECTION_IDS.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 52%',
        end: 'bottom 48%',
        onEnter: () => setActiveSection(id),
        onEnterBack: () => setActiveSection(id),
      });
    }).filter(Boolean) as ScrollTrigger[];

    return () => {
      triggers.forEach((tr) => tr.kill());
    };
  }, [introOpen, setActiveSection]);

  return (
    <div className="relative min-h-screen bg-navy text-ivory">
      {/* Crisp transparent voxel Griffin companion */}
      <GriffinCompanion />

      {/* Lazy-loaded 3D WebGL stage: Golden Snitch cursor + golden sparkle particles */}
      <Suspense fallback={null}>
        <RoyalCanvasStage />
      </Suspense>

      {/* Instant visual golden ripple rings on tap/click & Griffin touch */}
      <TouchRippleLayer />

      {/* Cinematic Opening */}
      <LoadingScreen />

      {/* Fixed Navigation */}
      <Navbar />

      {/* Complete Royal Portfolio Flow */}
      <main
        className={
          introOpen
            ? 'opacity-0 pointer-events-none h-screen overflow-hidden'
            : 'opacity-100 transition-opacity duration-500'
        }
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CertificateGallery />
        <EventsMemories />
        <Timeline />
        <Contact />
      </main>

      {/* Companion Controls & Touch Sensitivity Selector */}
      <CompanionDock />
    </div>
  );
}

export default function App() {
  return (
    <MagicProvider>
      <PortfolioShell />
    </MagicProvider>
  );
}
