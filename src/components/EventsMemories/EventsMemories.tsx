import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, MapPin, Calendar, Maximize2, X, Sparkles } from 'lucide-react';
import { EVENTS_MEMORIES, EventMemory } from '../../data/portfolioData';

export function EventsMemories() {
  const [active, setActive] = useState<EventMemory | null>(null);

  return (
    <section
      id="events"
      className="relative ivory-texture text-charcoal py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="font-display text-xs tracking-[0.28em] uppercase text-burgundy font-semibold mb-3">
            Moments Beyond the Archive
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-navy tracking-[0.02em]">
            EVENTS &amp; MEMORIES
          </h2>
          <div className="royal-divider mt-5 max-w-xs mx-auto">
            <Camera className="w-4 h-4 text-gold shrink-0" />
          </div>
          <p className="mt-4 text-charcoal/75 text-sm sm:text-base">
            Authentic event photographs preserved separately from official certificate records.
          </p>
        </motion.div>

        {/* Masonry-style Royal Gallery */}
        <div className="grid md:grid-cols-12 gap-8 items-center">
          {EVENTS_MEMORIES.map((mem) => (
            <motion.article
              key={mem.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.75 }}
              className="md:col-span-12 rounded-3xl p-[1.5px] bg-gradient-to-br from-gold via-gold/40 to-burgundy/60 shadow-royal/25"
            >
              <div className="rounded-[22px] bg-white/90 overflow-hidden grid lg:grid-cols-12">
                {/* Original Event Photograph */}
                <div className="lg:col-span-7 relative group overflow-hidden bg-charcoal">
                  <img
                    src={mem.imageUrl}
                    alt={mem.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full max-h-[460px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={() => setActive(mem)}
                    aria-label={`View fullscreen: ${mem.title}`}
                    className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy/90 hover:bg-gold hover:text-navy text-gold-light border border-gold/60 text-xs font-display tracking-[0.14em] uppercase transition"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    Fullscreen
                  </button>
                </div>

                {/* Verified Caption & Venue Metadata */}
                <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-center bg-ivory/65">
                  <span className="inline-flex w-fit items-center gap-1.5 px-3 py-1 rounded-full bg-navy text-gold-light text-[10px] font-display font-bold tracking-[0.16em] uppercase mb-4">
                    <Sparkles className="w-3 h-3 text-gold" />
                    {mem.category}
                  </span>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-navy leading-tight">
                    {mem.title}
                  </h3>
                  <p className="font-serif italic text-xl text-burgundy mt-1">{mem.event}</p>

                  <p className="mt-4 text-sm text-charcoal/80 leading-relaxed">{mem.caption}</p>

                  <div className="mt-6 pt-5 border-t border-gold/35 space-y-2.5 text-xs text-navy/85">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-burgundy shrink-0 mt-0.5" />
                      <span>{mem.venue}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Calendar className="w-4 h-4 text-burgundy shrink-0" />
                      <span>{mem.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Fullscreen Event Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[90] bg-navy-deep/92 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full rounded-2xl bg-navy border-2 border-gold p-4 sm:p-6 shadow-royal"
            >
              <button
                type="button"
                aria-label="Close photograph viewer"
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-burgundy border border-gold/60 text-ivory hover:bg-burgundy-light transition"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="rounded-xl overflow-hidden border border-gold/40 bg-charcoal flex items-center justify-center">
                <img
                  src={active.imageUrl}
                  alt={active.title}
                  className="max-h-[75vh] w-auto object-contain"
                />
              </div>
              <div className="mt-4 text-ivory">
                <h3 className="font-display text-lg sm:text-xl font-bold text-gold-light">
                  {active.title}
                </h3>
                <p className="text-xs text-ivory/75 mt-1">
                  {active.venue} · {active.date}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
