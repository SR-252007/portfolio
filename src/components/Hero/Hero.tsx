import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, Download, MapPin, GraduationCap, Sparkles, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { useMagic } from '../../context/MagicContext';

export function Hero() {
  const { introOpen, triggerGriffinPlay } = useMagic();
  const [roleIdx, setRoleIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % PERSONAL_INFO.roles.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 10, y: px * 12 });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen navy-chamber text-ivory pt-28 pb-20 sm:pt-32 sm:pb-24 px-5 sm:px-8 flex items-center overflow-hidden"
    >
      {/* Subtle geometric heraldic backdrop lines */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="royal-grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#C8A75E" strokeWidth="0.6" />
              <circle cx="0" cy="0" r="1.4" fill="#C8A75E" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#royal-grid)" />
        </svg>
      </div>

      {/* Warm emerald & antique gold atmospheric glows */}
      <div className="pointer-events-none absolute -top-24 right-[10%] w-96 h-96 rounded-full bg-gold/15 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-0 left-[-6%] w-[28rem] h-[28rem] rounded-full bg-emerald-royal/25 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* LEFT COLUMN */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={!introOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 flex flex-col items-start"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-gold/45 bg-navy-light/55 backdrop-blur-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            <span className="font-display text-[11px] tracking-[0.22em] uppercase text-gold-light">
              Computer &amp; Communication Engineering
            </span>
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl xl:text-[4.15rem] leading-[1.08] tracking-[0.02em]">
            Hello, I’m{' '}
            <span className="block text-gold-foil mt-1">SHARVESH RAM S.V.</span>
          </h1>

          {/* Verified Role Line */}
          <p className="mt-4 text-xs sm:text-sm font-display tracking-[0.14em] uppercase text-gold-light/90">
            {PERSONAL_INFO.roleLine}
          </p>

          {/* Animated Role Switcher */}
          <div className="h-11 mt-3 flex items-center gap-3 overflow-hidden">
            <span className="h-[2px] w-8 bg-gold shrink-0" />
            <AnimatePresence mode="wait">
              <motion.span
                key={PERSONAL_INFO.roles[roleIdx]}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45 }}
                className="font-serif italic text-2xl sm:text-3xl text-ivory/95"
              >
                {PERSONAL_INFO.roles[roleIdx]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="mt-6 text-ivory/78 text-base sm:text-lg leading-relaxed max-w-xl font-light">
            Building full-stack platforms, computer vision pipelines, and generative AI
            applications at <span className="text-ivory font-medium">Nehru Institute of Technology, Coimbatore</span>.
            Combining architectural engineering rigor with thoughtful, memorable design.
          </p>

          {/* Meta badges */}
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-ivory/70">
            <span className="inline-flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-gold" />
              CGPA <strong className="text-gold-light">{PERSONAL_INFO.cgpa}</strong> · May 2029
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gold" />
              Coimbatore, Tamil Nadu
            </span>
          </div>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() =>
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light text-navy font-display font-bold text-xs tracking-[0.18em] uppercase shadow-gold hover:scale-[1.03] transition-all"
            >
              Explore My Work
              <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Sharvesh_Ram_SV_Resume.docx"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-gold/65 text-ivory hover:bg-ivory hover:text-navy font-display font-semibold text-xs tracking-[0.18em] uppercase transition-all"
            >
              <Download className="w-4 h-4 text-gold" />
              Download Resume
            </a>
          </div>

          {/* Social Icons (verified links only) */}
          <div className="mt-7 flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="p-2.5 rounded-full border border-gold/45 bg-navy-light/60 text-ivory hover:bg-gold hover:text-navy transition"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="p-2.5 rounded-full border border-gold/45 bg-navy-light/60 text-ivory hover:bg-gold hover:text-navy transition"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email Sharvesh Ram"
              className="p-2.5 rounded-full border border-gold/45 bg-navy-light/60 text-ivory hover:bg-gold hover:text-navy transition"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={triggerGriffinPlay}
              className="ml-2 inline-flex items-center gap-2 text-xs text-gold-light/85 hover:text-gold transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="underline underline-offset-4 decoration-gold/40">
                Summon the Griffin
              </span>
            </button>
          </div>
        </motion.div>

        {/* RIGHT COLUMN – PORTRAIT WITH ROYAL GOLD FRAME */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={!introOpen ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div
            onMouseMove={handlePortraitMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            style={{ perspective: 1000 }}
            className="relative w-full max-w-[360px] sm:max-w-[390px]"
          >
            {/* Outer floating ornate gold frame */}
            <motion.div
              animate={{ rotateX: tilt.x, rotateY: tilt.y }}
              transition={{ type: 'spring', stiffness: 160, damping: 18 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative p-3 sm:p-4 rounded-2xl border border-gold/65 bg-gradient-to-br from-navy-light/70 via-navy/85 to-navy-deep/90 shadow-royal"
            >
              {/* Filigree corner pins */}
              <div className="pointer-events-none absolute -top-2 -left-2 w-7 h-7 border-t-2 border-l-2 border-gold rounded-tl-md" />
              <div className="pointer-events-none absolute -top-2 -right-2 w-7 h-7 border-t-2 border-r-2 border-gold rounded-tr-md" />
              <div className="pointer-events-none absolute -bottom-2 -left-2 w-7 h-7 border-b-2 border-l-2 border-gold rounded-bl-md" />
              <div className="pointer-events-none absolute -bottom-2 -right-2 w-7 h-7 border-b-2 border-r-2 border-gold rounded-br-md" />

              {/* Inner gilded portrait aperture */}
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden border-2 border-gold/80 bg-ivory">
                <img
                  src={PERSONAL_INFO.portraitUrl}
                  alt="Sharvesh Ram S V – Professional Portrait"
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy/85 via-navy/25 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between text-ivory">
                  <div>
                    <p className="font-display text-sm tracking-[0.14em] font-semibold">
                      SHARVESH RAM S V
                    </p>
                    <p className="text-[11px] text-gold-light/90">
                      NIT Coimbatore · B.E. CCE ’29
                    </p>
                  </div>
                  <div className="px-2.5 py-1 rounded-md bg-burgundy/90 border border-gold/60 text-[10px] font-display tracking-[0.14em] text-ivory">
                    9.27 CGPA
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Decorative crest plaque */}
            <div className="hidden sm:flex items-center gap-2.5 absolute -left-8 top-12 px-4 py-2.5 rounded-xl bg-ivory text-navy border border-gold/70 shadow-royal">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-royal" />
              <div className="leading-tight">
                <p className="font-display text-[10px] tracking-[0.16em] uppercase text-navy/60">
                  Focus
                </p>
                <p className="text-xs font-semibold">Full-Stack &amp; AI/ML</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
