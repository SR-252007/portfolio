import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMagic } from '../../context/MagicContext';

/**
 * Renders crisp, zero-latency golden ripple rings on every tap, click, or direct touch
 * on the Griffin companion so touch sensitivity and responsiveness are immediately visible.
 */
export function TouchRippleLayer() {
  const { ripples } = useMagic();

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-[55]"
      aria-hidden="true"
    >
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            initial={{ opacity: 0.95, scale: 0.25 }}
            animate={{ opacity: 0, scale: r.scale }}
            exit={{ opacity: 0 }}
            transition={{ duration: r.durationMs / 1000, ease: [0.16, 1, 0.3, 1] }}
            style={{
              left: r.x,
              top: r.y,
              width: r.isGriffinHit ? 92 : 64,
              height: r.isGriffinHit ? 92 : 64,
              marginLeft: r.isGriffinHit ? -46 : -32,
              marginTop: r.isGriffinHit ? -46 : -32,
            }}
            className={`absolute rounded-full border-2 ${
              r.isGriffinHit
                ? 'border-gold-light shadow-[0_0_26px_rgba(223,199,139,0.9)] bg-gold/15'
                : 'border-gold/85 shadow-[0_0_16px_rgba(200,167,94,0.65)]'
            }`}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
