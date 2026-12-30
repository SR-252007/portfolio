import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, BookOpen, Compass, Globe, MapPin, Sparkles } from 'lucide-react';
import { CERTIFICATES, PERSONAL_INFO, PROJECTS } from '../../data/portfolioData';

function AnimatedCounter({ target, decimals = 0, suffix = '' }: { target: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1100;
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function About() {
  return (
    <section
      id="about"
      className="relative ivory-texture text-charcoal py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      {/* Subtle watermark monogram */}
      <div className="pointer-events-none select-none absolute right-[-4%] top-12 font-display text-[16rem] sm:text-[24rem] font-bold text-gold/[0.06] leading-none">
        SR
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="font-display text-xs tracking-[0.28em] uppercase text-burgundy font-semibold mb-3">
            Chapter I · Identity
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-navy tracking-[0.02em]">
            About Me
          </h2>
          <div className="royal-divider mt-5 max-w-xs mx-auto">
            <Sparkles className="w-4 h-4 text-gold shrink-0" />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Editorial Biography */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="font-serif text-2xl sm:text-3xl leading-[1.45] text-navy">
              I am a <span className="text-burgundy font-semibold">Computer and Communication Engineering</span>{' '}
              student crafting full-stack software, real-time computer vision pipelines, and generative AI tools.
            </p>

            <p className="text-charcoal/80 text-base sm:text-[17px] leading-[1.85]">
              {PERSONAL_INFO.summary}
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white/65 border border-gold/40">
                <div className="w-10 h-10 rounded-lg bg-navy text-gold flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display text-[11px] uppercase tracking-[0.16em] text-burgundy font-semibold">
                    Institution
                  </p>
                  <p className="text-sm font-semibold text-navy mt-0.5">
                    Nehru Institute of Technology
                  </p>
                  <p className="text-xs text-charcoal/70">Coimbatore, Tamil Nadu, India</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white/65 border border-gold/40">
                <div className="w-10 h-10 rounded-lg bg-emerald-royal text-gold-light flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display text-[11px] uppercase tracking-[0.16em] text-burgundy font-semibold">
                    Languages
                  </p>
                  <p className="text-sm font-semibold text-navy mt-0.5">
                    {PERSONAL_INFO.languages.join(' · ')}
                  </p>
                  <p className="text-xs text-charcoal/70">Multilingual technical communicator</p>
                </div>
              </div>
            </div>

            {/* Domain focus ribbons */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {[
                'Full-Stack Development',
                'Computer Vision',
                'Generative AI',
                'Biometric Systems',
                'Software Engineering',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-navy/[0.06] text-navy border border-gold/45"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Animated Royal Stat Medallions */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            {[
              {
                icon: Award,
                label: 'Current CGPA',
                content: <AnimatedCounter target={9.27} decimals={2} />,
                sub: 'B.E. CCE · NIT Coimbatore',
                accent: 'bg-navy text-ivory border-gold/60',
                numColor: 'text-gold-light',
              },
              {
                icon: Compass,
                label: 'Expected Graduation',
                content: <span>May 2029</span>,
                sub: 'Undergraduate Cohort',
                accent: 'bg-white/80 text-navy border-gold/55',
                numColor: 'text-burgundy',
              },
              {
                icon: Sparkles,
                label: 'Project Builds',
                content: <AnimatedCounter target={PROJECTS.length} />,
                sub: 'AI · Robotics · Embedded · Apps',
                accent: 'bg-emerald-royal text-ivory border-gold/60',
                numColor: 'text-gold-light',
              },
              {
                icon: BookOpen,
                label: 'Verified Certificates',
                content: <AnimatedCounter target={CERTIFICATES.length} />,
                sub: 'Unique Uploaded Originals',
                accent: 'bg-burgundy text-ivory border-gold/60',
                numColor: 'text-gold-light',
              },
            ].map((card, i) => (
              <motion.div
                key={card.label}
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 250, damping: 20 }}
                className={`royal-border rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between min-h-[155px] ${card.accent}`}
              >
                <div className="flex items-center justify-between">
                  <card.icon className="w-5 h-5 text-gold" />
                  <span className="font-mono text-[10px] opacity-60">0{i + 1}</span>
                </div>
                <div className="mt-4">
                  <div className={`font-display text-2xl sm:text-3xl font-bold ${card.numColor}`}>
                    {card.content}
                  </div>
                  <p className="text-xs font-semibold tracking-wide mt-1">{card.label}</p>
                  <p className="text-[11px] opacity-75 mt-0.5">{card.sub}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
