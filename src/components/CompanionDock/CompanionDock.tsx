import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Wind,
  MousePointer,
  Eye,
  EyeOff,
  Feather,
  ChevronDown,
  ChevronUp,
  Hand,
} from 'lucide-react';
import {
  SENSITIVITY_PRESETS,
  TouchSensitivity,
  useMagic,
} from '../../context/MagicContext';

const STATE_LABELS: Record<string, string> = {
  sitting: 'Sitting',
  idle: 'Alert',
  walking: 'Walking',
  flying: 'Flying',
  playing: 'Playing with Snitch',
  celebrating: 'Celebrating Winner!',
};

const SENSITIVITY_OPTIONS: TouchSensitivity[] = ['gentle', 'balanced', 'snappy'];

export function CompanionDock() {
  const {
    introOpen,
    griffinState,
    triggerGriffinFly,
    triggerGriffinPlay,
    reducedMotion,
    toggleReducedMotion,
    cursorEnabled,
    toggleCursor,
    isTouchDevice,
    touchSensitivity,
    setTouchSensitivity,
  } = useMagic();
  const [expanded, setExpanded] = useState(false);

  if (introOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="rounded-xl bg-navy/95 backdrop-blur-md border border-gold/45 shadow-royal p-3.5 w-64 text-ivory"
          >
            <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-gold/25">
              <span className="font-display text-[11px] tracking-[0.2em] uppercase text-gold">
                Royal Companion
              </span>
              <span className="flex items-center gap-1.5 text-[11px] text-ivory/80">
                <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                {STATE_LABELS[griffinState] || griffinState}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3">
              <button
                type="button"
                onClick={triggerGriffinPlay}
                disabled={reducedMotion}
                className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg bg-burgundy/80 hover:bg-burgundy border border-gold/35 text-[11px] font-medium transition disabled:opacity-40"
              >
                <Sparkles className="w-3.5 h-3.5 text-gold-light" />
                Play
              </button>
              <button
                type="button"
                onClick={triggerGriffinFly}
                disabled={reducedMotion}
                className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg bg-emerald-royal/85 hover:bg-emerald-royal border border-gold/35 text-[11px] font-medium transition disabled:opacity-40"
              >
                <Wind className="w-3.5 h-3.5 text-gold-light" />
                Fly
              </button>
            </div>

            {/* Clear Touch / Pointer Sensitivity Selector */}
            <div className="mb-3 p-2.5 rounded-lg bg-navy-deep/80 border border-gold/25">
              <div className="flex items-center justify-between mb-2">
                <span className="flex items-center gap-1.5 text-[11px] font-medium text-gold-light">
                  <Hand className="w-3.5 h-3.5 text-gold" />
                  Touch Sensitivity
                </span>
                <span className="text-[10px] text-ivory/60">
                  {SENSITIVITY_PRESETS[touchSensitivity].description}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1">
                {SENSITIVITY_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setTouchSensitivity(opt)}
                    className={`py-1.5 rounded-md text-[10px] font-display tracking-wider uppercase transition border ${
                      touchSensitivity === opt
                        ? 'bg-gold text-navy border-gold font-bold shadow-gold-sm'
                        : 'bg-navy-light/50 text-ivory/75 border-gold/20 hover:border-gold/60'
                    }`}
                  >
                    {SENSITIVITY_PRESETS[opt].label}
                  </button>
                ))}
              </div>
              <p className="mt-1.5 text-[10px] text-ivory/55 leading-snug">
                Tap or drag to guide the Snitch. Tap near the Griffin to wake it.
              </p>
            </div>

            <div className="flex flex-col gap-1.5 text-[11px]">
              {!isTouchDevice && (
                <button
                  type="button"
                  onClick={toggleCursor}
                  className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-navy-light/80 hover:bg-navy-light border border-gold/20 transition"
                >
                  <span className="flex items-center gap-2">
                    <MousePointer className="w-3.5 h-3.5 text-gold" />
                    Snitch Cursor
                  </span>
                  <span className={cursorEnabled ? 'text-gold-light' : 'text-ivory/50'}>
                    {cursorEnabled ? 'On' : 'Off'}
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={toggleReducedMotion}
                className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-navy-light/80 hover:bg-navy-light border border-gold/20 transition"
              >
                <span className="flex items-center gap-2">
                  {reducedMotion ? (
                    <EyeOff className="w-3.5 h-3.5 text-gold" />
                  ) : (
                    <Eye className="w-3.5 h-3.5 text-gold" />
                  )}
                  Reduced Motion
                </span>
                <span className={reducedMotion ? 'text-gold-light' : 'text-ivory/50'}>
                  {reducedMotion ? 'On' : 'Off'}
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-label="Toggle Royal Companion controls"
        className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-navy/92 backdrop-blur-md border border-gold/55 text-ivory shadow-gold-sm hover:shadow-gold hover:border-gold transition-all"
      >
        <Feather className="w-4 h-4 text-gold" />
        <span className="font-display text-[11px] tracking-[0.16em] uppercase hidden sm:inline">
          {STATE_LABELS[griffinState] || 'Griffin'}
        </span>
        {expanded ? (
          <ChevronDown className="w-3.5 h-3.5 text-gold" />
        ) : (
          <ChevronUp className="w-3.5 h-3.5 text-gold" />
        )}
      </button>
    </div>
  );
}
