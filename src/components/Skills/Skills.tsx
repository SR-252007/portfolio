import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Code2, Cpu, Layers, Sparkles } from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../../data/portfolioData';

const ICON_MAP = {
  code: Code2,
  brain: Brain,
  cpu: Cpu,
  layers: Layers,
};

const ACCENT_STYLES: Record<
  SkillCategory['accent'],
  { border: string; badge: string; dot: string; iconBg: string }
> = {
  gold: {
    border: 'border-gold/45 hover:border-gold',
    badge: 'bg-gold/15 text-gold-light border-gold/40',
    dot: 'bg-gold',
    iconBg: 'bg-gold/20 text-gold-light border-gold/50',
  },
  emerald: {
    border: 'border-emerald-light/60 hover:border-gold',
    badge: 'bg-emerald-royal/55 text-ivory border-emerald-light/60',
    dot: 'bg-emerald-light',
    iconBg: 'bg-emerald-royal/70 text-gold-light border-gold/40',
  },
  burgundy: {
    border: 'border-burgundy-light/70 hover:border-gold',
    badge: 'bg-burgundy/55 text-ivory border-burgundy-light/60',
    dot: 'bg-burgundy-light',
    iconBg: 'bg-burgundy/70 text-gold-light border-gold/40',
  },
};

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const visible =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeFilter);

  return (
    <section
      id="skills"
      className="relative navy-chamber text-ivory py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      {/* Celestial constellation SVG backdrop */}
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
          <g stroke="#C8A75E" strokeWidth="0.6" strokeOpacity="0.45" fill="none">
            <line x1="120" y1="140" x2="360" y2="260" />
            <line x1="360" y1="260" x2="640" y2="150" />
            <line x1="640" y1="150" x2="940" y2="290" />
            <line x1="940" y1="290" x2="1090" y2="120" />
            <line x1="360" y1="260" x2="490" y2="520" />
            <line x1="640" y1="150" x2="770" y2="500" />
            <line x1="490" y1="520" x2="770" y2="500" />
          </g>
          {[
            [120, 140], [360, 260], [640, 150], [940, 290], [1090, 120], [490, 520], [770, 500],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#DFC78B" />
          ))}
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="font-display text-xs tracking-[0.28em] uppercase text-gold font-semibold mb-3">
            Chapter II · Craft &amp; Stack
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-gold-foil tracking-[0.02em]">
            Skills &amp; Technologies
          </h2>
          <div className="royal-divider mt-5 max-w-xs mx-auto">
            <Sparkles className="w-4 h-4 text-gold shrink-0" />
          </div>
          <p className="mt-4 text-ivory/72 text-sm sm:text-base">
            Core disciplines spanning software engineering, AI/ML, prompt engineering, and embedded robotics.
          </p>
        </motion.div>

        {/* Filter pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 rounded-full text-xs font-display tracking-[0.14em] uppercase transition-all border ${
              activeFilter === 'all'
                ? 'bg-gold text-navy border-gold font-bold shadow-gold-sm'
                : 'bg-navy-light/50 text-ivory/80 border-gold/30 hover:border-gold/70'
            }`}
          >
            All Domains
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveFilter(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-display tracking-[0.12em] uppercase transition-all border ${
                activeFilter === cat.id
                  ? 'bg-gold text-navy border-gold font-bold shadow-gold-sm'
                  : 'bg-navy-light/50 text-ivory/80 border-gold/30 hover:border-gold/70'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* 2x2 Royal Skill Cards (no invented percentages!) */}
        <div className="grid md:grid-cols-2 gap-6">
          {visible.map((cat, idx) => {
            const Icon = ICON_MAP[cat.iconName];
            const st = ACCENT_STYLES[cat.accent];
            return (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                whileHover={{ y: -6 }}
                className={`group relative rounded-2xl bg-navy-deep/78 backdrop-blur-sm border p-7 shadow-royal transition-all ${st.border}`}
              >
                <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold/80 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

                <div className="flex items-start justify-between mb-5">
                  <div className={`w-13 h-13 p-3 rounded-xl border flex items-center justify-center ${st.iconBg}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-[11px] text-gold/75 tracking-wider">
                    {cat.skills.length} skills
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-ivory tracking-wide">
                  {cat.title}
                </h3>
                <p className="text-xs text-ivory/65 mt-1 mb-5">{cat.subtitle}</p>

                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border transition-transform hover:scale-[1.05] ${st.badge}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
