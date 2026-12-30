import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Trophy,
  BookOpen,
  Code2,
  Presentation,
  Award,
  Sparkles,
} from 'lucide-react';
import { TIMELINE_ITEMS, TimelineItem, EDUCATION_COURSEWORK } from '../../data/portfolioData';

const ICON_MAP: Record<TimelineItem['type'], React.ComponentType<{ className?: string }>> = {
  education: GraduationCap,
  winner: Trophy,
  conference: Presentation,
  hackathon: Code2,
  workshop: BookOpen,
  course: Award,
};

const TYPE_STYLE: Record<TimelineItem['type'], string> = {
  education: 'bg-gold text-navy border-gold-light',
  winner: 'bg-burgundy text-gold-light border-gold',
  conference: 'bg-emerald-royal text-ivory border-gold/60',
  hackathon: 'bg-navy-light text-gold-light border-gold/60',
  workshop: 'bg-navy text-ivory border-gold/50',
  course: 'bg-navy-deep text-gold-light border-gold/45',
};

export function Timeline() {
  return (
    <section
      id="timeline"
      className="relative navy-chamber text-ivory py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="font-display text-xs tracking-[0.28em] uppercase text-gold font-semibold mb-3">
            Academic &amp; Milestone Chronicle
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-gold-foil tracking-[0.02em]">
            Education &amp; Timeline
          </h2>
          <div className="royal-divider mt-5 max-w-xs mx-auto">
            <Sparkles className="w-4 h-4 text-gold shrink-0" />
          </div>
          <p className="mt-4 text-ivory/72 text-sm sm:text-base">
            Verified academic journey, hackathons, conferences, workshops, and competition milestones.
          </p>
        </motion.div>

        {/* Vertical Animated Connecting Spine */}
        <div className="relative pl-8 sm:pl-12 md:pl-0">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
            className="absolute left-3 sm:left-5 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-gold via-gold/65 to-emerald-light/60"
          />

          <div className="space-y-8">
            {TIMELINE_ITEMS.map((item, idx) => {
              const Icon = ICON_MAP[item.type];
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.03, 0.25) }}
                  className="relative grid md:grid-cols-2 gap-6 items-start"
                >
                  {/* Antique-gold marker */}
                  <div
                    className={`absolute -left-[30px] sm:-left-[42px] md:left-1/2 md:-translate-x-1/2 top-4 w-9 h-9 rounded-full border-2 flex items-center justify-center shadow-gold-sm z-10 ${TYPE_STYLE[item.type]}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className={isLeft ? 'md:pr-12' : 'md:col-start-2 md:pl-12'}>
                    <div
                      className={`rounded-2xl bg-navy-deep/82 backdrop-blur-sm border p-5 sm:p-6 transition-all hover:-translate-y-1 ${
                        item.type === 'winner'
                          ? 'border-gold shadow-gold-sm'
                          : item.type === 'education'
                          ? 'border-gold/75'
                          : 'border-gold/30 hover:border-gold/65'
                      }`}
                    >
                      <span className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-gold-light px-2.5 py-0.5 rounded bg-gold/10 border border-gold/30 mb-2.5">
                        {item.date}
                      </span>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-ivory leading-snug">
                        {item.title}
                      </h3>
                      <p className="font-serif italic text-base text-gold-light/95 mt-0.5">
                        {item.organization}
                      </p>
                      <p className="text-sm text-ivory/78 leading-relaxed mt-2.5">
                        {item.description}
                      </p>

                      {item.type === 'education' && (
                        <div className="mt-4 pt-4 border-t border-gold/20 flex flex-wrap gap-1.5">
                          {EDUCATION_COURSEWORK.map((course) => (
                            <span
                              key={course}
                              className="px-2.5 py-1 rounded text-[10px] bg-ivory/[0.06] text-ivory/82 border border-gold/25"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
