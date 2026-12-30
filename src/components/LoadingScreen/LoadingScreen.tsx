import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, Sparkles, ArrowRight } from 'lucide-react';
import { useMagic } from '../../context/MagicContext';
import { PERSONAL_INFO } from '../../data/portfolioData';

export function LoadingScreen() {
  const { introOpen, enterWorld } = useMagic();
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 1350;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setProgress(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setReady(true);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {introOpen && (
        <motion.section
          key="royal-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(6px)', pointerEvents: 'none' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[60] navy-chamber flex flex-col items-center justify-center px-6 overflow-hidden"
        >
          {/* Subtle ornamental gold architectural frame */}
          <div className="pointer-events-none absolute inset-4 sm:inset-8 border border-gold/25">
            <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-gold" />
            <div className="absolute -top-1 -right-1 w-6 h-6 border-t-2 border-r-2 border-gold" />
            <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-2 border-l-2 border-gold" />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-gold" />
          </div>

          {/* Radial ambient glow ring */}
          <div className="pointer-events-none absolute w-[540px] h-[540px] rounded-full bg-gold/10 blur-[110px]" />

          {/* Centerpiece crest typography (3D Snitch swoops above, 3D Griffin sits left-below) */}
          <div className="relative z-10 max-w-3xl text-center flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold" />
              <div className="w-10 h-10 rounded-full border border-gold/60 bg-navy-deep/80 flex items-center justify-center shadow-gold-sm">
                <Crown className="w-5 h-5 text-gold" />
              </div>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, letterSpacing: '0.32em' }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="font-display text-[11px] sm:text-xs uppercase text-gold-light/90 mb-4"
            >
              The Royal Magic · Interactive Portfolio
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold text-4xl sm:text-6xl md:text-7xl tracking-[0.08em] text-gold-foil leading-[1.08]"
            >
              {PERSONAL_INFO.name.toUpperCase()}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.75 }}
              className="mt-5 font-serif italic text-xl sm:text-2xl text-ivory/90 max-w-xl"
            >
              “{PERSONAL_INFO.tagline}”
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.95 }}
              className="mt-3 text-xs sm:text-sm tracking-[0.12em] uppercase text-ivory/60"
            >
              {PERSONAL_INFO.institution}
            </motion.p>

            {/* Progress bar -> reveals Enter My World CTA */}
            <div className="mt-10 h-14 flex items-center justify-center">
              {!ready ? (
                <div className="w-60 flex flex-col items-center gap-2">
                  <div className="w-full h-[2px] bg-ivory/15 overflow-hidden rounded-full">
                    <div
                      className="h-full bg-gradient-to-r from-gold-dark via-gold-light to-gold transition-all duration-100"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.25em] text-gold/80">
                    SUMMONING · {progress}%
                  </span>
                </div>
              ) : (
                <motion.button
                  type="button"
                  onClick={enterWorld}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light text-navy font-display font-bold text-xs sm:text-sm tracking-[0.22em] uppercase shadow-gold hover:shadow-[0_0_40px_rgba(200,167,94,0.55)] transition-all"
                >
                  <Sparkles className="w-4 h-4 text-burgundy" />
                  Enter My World
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </motion.button>
              )}
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            transition={{ delay: 1.1 }}
            className="absolute bottom-7 sm:bottom-11 text-[10px] sm:text-xs font-sans tracking-[0.18em] uppercase text-ivory/50 text-center px-4"
          >
            Move your cursor to guide the Golden Snitch · Bring it close to awaken the Griffin
          </motion.p>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
