import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Radio,
  ScanFace,
  Bot,
  Radar,
  Cpu,
  Sparkles,
  ExternalLink,
  Github,
  X,
  CheckCircle2,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../../data/portfolioData';

/** Bespoke royal architectural visual for each engineering project (no fake stock photos) */
function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  if (type === 'spectramind') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl bg-gradient-to-br from-navy-deep via-navy to-emerald-dark border border-gold/45 flex flex-col justify-between p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase text-gold-light">
            <Radio className="w-4 h-4 text-gold" /> Adaptive RF Spectrum
          </span>
          <span className="px-2 py-0.5 rounded bg-burgundy/80 border border-gold/40 text-[9px] font-mono text-ivory">
            EW AI
          </span>
        </div>
        <div className="flex items-end justify-between gap-1.5 h-24 pt-2">
          {[28, 52, 34, 88, 62, 95, 44, 70, 38, 82, 48, 60].map((h, i) => (
            <motion.div
              key={i}
              animate={{ height: [`${h * 0.55}%`, `${h}%`, `${h * 0.65}%`] }}
              transition={{ duration: 2.2 + (i % 4) * 0.4, repeat: Infinity, ease: 'easeInOut' }}
              className={`flex-1 rounded-t-sm ${
                i === 3 || i === 5 || i === 9
                  ? 'bg-gradient-to-t from-gold-dark to-gold-light'
                  : 'bg-gradient-to-t from-emerald-royal to-emerald-light/70'
              }`}
            />
          ))}
        </div>
        <div className="flex justify-between text-[9px] font-mono text-ivory/65 uppercase tracking-wider">
          <span>Activity Prediction</span>
          <span>Info Gain</span>
          <span>Dwell Time</span>
        </div>
      </div>
    );
  }

  if (type === 'attendance') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl bg-gradient-to-br from-emerald-dark via-navy to-navy-deep border border-gold/45 flex items-center justify-center p-5">
        <div className="flex items-center gap-5">
          <div className="relative w-24 h-24 rounded-2xl border border-gold/55 bg-navy/65 flex items-center justify-center">
            <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-gold" />
            <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-gold" />
            <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-gold" />
            <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-gold" />
            <ScanFace className="w-11 h-11 text-gold-light" />
            <motion.div
              animate={{ y: [-28, 28, -28] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-3 right-3 h-0.5 bg-gradient-to-r from-transparent via-gold-light to-transparent"
            />
          </div>
          <div className="space-y-1.5 text-[10px] font-mono">
            <div className="px-2.5 py-1 rounded bg-emerald-royal/60 border border-gold/35 text-ivory">
              Attendance Management
            </div>
            <div className="px-2.5 py-1 rounded bg-navy-light/70 border border-gold/35 text-gold-light">
              Activity Tracking
            </div>
            <div className="px-2.5 py-1 rounded bg-burgundy/65 border border-gold/35 text-ivory">
              Student Planning
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'linebot') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl bg-gradient-to-br from-burgundy-dark via-navy-deep to-navy border border-gold/45 flex items-center justify-center p-5">
        <svg className="absolute inset-0 w-full h-full opacity-55" viewBox="0 0 340 190" fill="none">
          <path
            d="M 20 155 C 80 150, 95 45, 175 45 C 255 45, 240 140, 320 130"
            stroke="#C8A75E"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="10 6"
          />
        </svg>
        <div className="relative z-10 flex items-center gap-4 px-5 py-3.5 rounded-2xl bg-navy/85 border border-gold/60 shadow-gold-sm">
          <Bot className="w-10 h-10 text-gold-light" />
          <div className="text-left">
            <p className="font-display text-xs tracking-widest uppercase text-gold-light">
              IR Array Tracking
            </p>
            <p className="text-[11px] font-mono text-ivory/75">Arduino · Motor Control</p>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'radar') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl bg-gradient-to-br from-navy-deep via-emerald-dark to-navy border border-gold/45 flex items-center justify-center p-5">
        <div className="relative w-44 h-44 flex items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 180 180">
            <circle cx="90" cy="140" r="35" fill="none" stroke="#C8A75E" strokeOpacity="0.4" />
            <circle cx="90" cy="140" r="70" fill="none" stroke="#C8A75E" strokeOpacity="0.45" />
            <circle cx="90" cy="140" r="105" fill="none" stroke="#C8A75E" strokeOpacity="0.3" />
            <line x1="90" y1="140" x2="18" y2="55" stroke="#166B61" strokeWidth="1.5" />
            <line x1="90" y1="140" x2="162" y2="55" stroke="#166B61" strokeWidth="1.5" />
            <circle cx="122" cy="86" r="4.5" fill="#DFC78B" />
            <circle cx="60" cy="96" r="3.5" fill="#5B0E1A" stroke="#DFC78B" strokeWidth="1.5" />
          </svg>
          <Radar className="absolute bottom-5 w-7 h-7 text-gold-light" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-xl bg-gradient-to-br from-navy via-navy-deep to-charcoal border border-gold/45 flex items-center justify-center p-5">
      <div className="w-60 h-32 rounded-xl bg-charcoal border-2 border-gold/70 shadow-gold-sm p-3.5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[9px] font-mono text-gold-light">
          <span className="inline-flex items-center gap-1">
            <Cpu className="w-3.5 h-3.5" /> ESP32 · I2C
          </span>
          <span>128×64 OLED</span>
        </div>
        <div className="font-mono text-center py-2 border-y border-gold/25">
          <p className="text-gold-light text-sm font-bold tracking-wider">STATUS: ONLINE</p>
          <p className="text-ivory/65 text-[10px] mt-0.5">Embedded Display UI</p>
        </div>
        <div className="flex justify-between text-[9px] font-mono text-emerald-light">
          <span>VCC 3.3V</span>
          <span>SDA/SCL</span>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (p: ProjectItem) => void;
}) {
  const [rot, setRot] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setRot({
      x: -((e.clientY - r.top) / r.height - 0.5) * 7,
      y: ((e.clientX - r.left) / r.width - 0.5) * 7,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
      style={{ perspective: 1100 }}
      onMouseMove={handleMove}
      onMouseLeave={() => setRot({ x: 0, y: 0 })}
      className="h-full"
    >
      <motion.article
        animate={{ rotateX: rot.x, rotateY: rot.y }}
        transition={{ type: 'spring', stiffness: 190, damping: 20 }}
        className="h-full p-[1.5px] rounded-2xl animated-gold-frame shadow-royal/20"
      >
        <div className="h-full rounded-[15px] bg-ivory text-charcoal p-5 sm:p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <span className="font-display text-xs font-bold text-burgundy tracking-[0.2em]">
              PROJECT {project.index}
            </span>
            <span className="px-3 py-1 rounded-full text-[10px] font-display font-semibold tracking-[0.14em] uppercase bg-navy text-gold-light">
              {project.badge}
            </span>
          </div>

          <ProjectVisual type={project.visualType} />

          <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold text-navy tracking-wide">
            {project.title}
          </h3>
          <p className="font-serif italic text-lg text-burgundy mt-0.5">{project.subtitle}</p>
          <p className="mt-3 text-sm text-charcoal/80 leading-relaxed flex-1">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-navy/[0.06] text-navy border border-gold/40"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-gold/30 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1.5 font-display text-xs font-semibold tracking-[0.14em] uppercase text-navy hover:text-burgundy transition"
            >
              View Details
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy text-gold-light hover:bg-burgundy text-[10px] font-display tracking-wider uppercase transition"
              >
                <Github className="w-3.5 h-3.5" />
                GitHub
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="relative ivory-texture text-charcoal py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="font-display text-xs tracking-[0.28em] uppercase text-burgundy font-semibold mb-3">
            Chapter III · Engineering Builds
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-navy tracking-[0.02em]">
            Project Showcase
          </h2>
          <div className="royal-divider mt-5 max-w-xs mx-auto">
            <Sparkles className="w-4 h-4 text-gold shrink-0" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} onSelect={setSelected} />
          ))}
        </div>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[85] bg-navy-deep/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-2xl bg-ivory text-charcoal border-2 border-gold shadow-royal p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 p-2 rounded-full border border-gold/50 text-navy hover:bg-navy hover:text-gold transition"
              >
                <X className="w-4 h-4" />
              </button>
              <p className="font-display text-xs tracking-[0.22em] uppercase text-burgundy font-semibold">
                Project {selected.index} · {selected.badge}
              </p>
              <h3 className="font-display text-3xl font-bold text-navy mt-1">
                {selected.title}
              </h3>
              <p className="font-serif italic text-xl text-charcoal/80 mb-5">
                {selected.subtitle}
              </p>
              <ProjectVisual type={selected.visualType} />
              <p className="mt-5 text-sm text-charcoal/85 leading-relaxed">
                {selected.description}
              </p>
              <div className="mt-5 space-y-2.5">
                <h4 className="font-display text-xs tracking-[0.18em] uppercase text-navy font-semibold">
                  Highlights
                </h4>
                {selected.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-charcoal/85">
                    <CheckCircle2 className="w-4 h-4 text-emerald-royal shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {selected.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-md text-xs font-mono bg-navy text-gold-light"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
