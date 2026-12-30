import React, { useEffect, useRef, useState } from 'react';
import { GriffinAnimState, SENSITIVITY_PRESETS, useMagic } from '../../context/MagicContext';
import { assetUrl } from '../../utils/assetUrl';

const SPRITES = {
  sitting: assetUrl('images/griffin-sitting.png'),
  flying: assetUrl('images/griffin-flying.png'),
  playing: assetUrl('images/griffin-playing.png'),
} as const;

/**
 * Silky-smooth, glitch-free voxel Griffin companion rendered from the exact
 * high-resolution transparent pose cutouts generated from the user's uploaded
 * voxel Griffin character sheet (`griffin-sitting.png`, `griffin-flying.png`,
 * `griffin-playing.png`).
 *
 * Anti-glitch engineering:
 *  - Lives in its own compositor-accelerated DOM layer (zero WebGL Z-fighting or clipping with the Snitch!)
 *  - Hysteresis on Snitch proximity (enter at R, exit at R * 1.45) + 900ms min state hold -> zero flickering
 *  - Horizontal facing deadzone -> never rapidly mirrors left/right when the Snitch passes over center
 *  - Zero 60fps React re-renders: transform/scale/opacity animated directly via requestAnimationFrame on DOM refs
 *  - React state updated only on genuine state transitions
 */
export function GriffinCompanion() {
  const { bus, introOpen, reducedMotion, setGriffinState, isTouchDevice } = useMagic();

  const wrapRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLImageElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);

  const [activeSprite, setActiveSprite] = useState<keyof typeof SPRITES>('sitting');
  const [facingLeft, setFacingLeft] = useState(true); // Sprites natively face LEFT
  const [isMobile, setIsMobile] = useState(false);

  // Physics & state machine refs (never trigger re-renders inside RAF)
  const posRef = useRef({ x: 0.0, y: -0.45 }); // NDC -1..1
  const stateRef = useRef<GriffinAnimState>('sitting');
  const stateChangedAtRef = useRef(0);
  const lastSpriteRef = useRef<keyof typeof SPRITES>('sitting');
  const lastFacingLeftRef = useRef(true);
  const lastScrollTimeRef = useRef(0);
  const lastReportRef = useRef<GriffinAnimState>('sitting');
  const lastReportTimeRef = useRef(0);

  // Preload all 3 high-res pose PNGs immediately
  useEffect(() => {
    Object.values(SPRITES).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    let raf = 0;
    let lastTime = performance.now();

    const damp = (cur: number, target: number, lambda: number, dt: number) =>
      target + (cur - target) * Math.exp(-lambda * dt);

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const t = now / 1000;
      const preset = SENSITIVITY_PRESETS[bus.current.sensitivity];

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobileNow = vw < 768 || isTouchDevice;

      // Desired anchor perch (NDC)
      const targetX = introOpen
        ? mobileNow
          ? 0.0
          : -0.58
        : bus.current.griffinTargetX;
      const targetY = introOpen
        ? mobileNow
          ? -0.56
          : -0.42
        : bus.current.griffinTargetY;

      if (bus.current.scrollVelocity > 0.35) {
        lastScrollTimeRef.current = now;
      }

      // Compute Snitch distance in clean aspect-corrected screen space
      const aspect = vw / Math.max(1, vh);
      const sdx = (bus.current.snitchX - posRef.current.x) * aspect;
      const sdy = bus.current.snitchY - posRef.current.y;
      const distToSnitch = Math.hypot(sdx, sdy);

      const enterRadius = (mobileNow ? preset.playRadiusTouch : preset.playRadiusDesktop) * 0.16;
      const exitRadius = enterRadius * 1.48; // Wide hysteresis eliminates jitter!

      const isCelebrating = now < bus.current.celebrateUntil && !reducedMotion;
      const isFlightArc = now < bus.current.flightUntil && !reducedMotion;
      const isForcedPlay = now < bus.current.forcePlayUntil && !reducedMotion;
      const distToPerch = Math.hypot(targetX - posRef.current.x, targetY - posRef.current.y);
      const canTransition = now - stateChangedAtRef.current > 650;

      // ---- STABLE STATE MACHINE WITH HYSTERESIS ----
      let nextState = stateRef.current;

      if (isCelebrating) {
        nextState = 'celebrating';
      } else if (isFlightArc) {
        nextState = 'flying';
      } else if (distToPerch > 0.09) {
        nextState = 'walking';
      } else if (isForcedPlay) {
        nextState = 'playing';
      } else if (
        !introOpen &&
        !reducedMotion &&
        (stateRef.current === 'playing' ? distToSnitch < exitRadius : distToSnitch < enterRadius)
      ) {
        nextState = 'playing';
      } else if (
        !introOpen &&
        !reducedMotion &&
        now - lastScrollTimeRef.current < 520
      ) {
        nextState = 'idle';
      } else if (canTransition) {
        nextState = 'sitting';
      }

      if (nextState !== stateRef.current) {
        stateRef.current = nextState;
        stateChangedAtRef.current = now;
      }

      // Report state to UI badge at most 4×/sec
      if (nextState !== lastReportRef.current && now - lastReportTimeRef.current > 240) {
        lastReportRef.current = nextState;
        lastReportTimeRef.current = now;
        setGriffinState(nextState);
      }

      // ---- SMOOTH POSITIONING & FLIGHT ARC ----
      if (isFlightArc) {
        const dur = Math.max(1, bus.current.flightUntil - bus.current.flightStartedAt);
        const p = Math.min(1, Math.max(0, (now - bus.current.flightStartedAt) / dur));
        const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        const arcLift = Math.sin(p * Math.PI) * (mobileNow ? 0.34 : 0.44);
        posRef.current.x =
          bus.current.flightStartX + (bus.current.flightEndX - bus.current.flightStartX) * ease;
        posRef.current.y =
          bus.current.flightStartY +
          (bus.current.flightEndY - bus.current.flightStartY) * ease +
          arcLift;
      } else {
        let gx = targetX;
        let gy = targetY;
        if (nextState === 'playing' && !bus.current.certViewerOpen) {
          // Gentle tethered lean toward Snitch (never jumps straight on top of it!)
          gx += Math.max(-0.11, Math.min(0.11, (bus.current.snitchX - targetX) * 0.2));
          gy += Math.max(-0.04, Math.min(0.06, (bus.current.snitchY - targetY) * 0.14));
        }
        const lambda = nextState === 'walking' ? 4.2 : 3.2;
        posRef.current.x = damp(posRef.current.x, gx, lambda, dt);
        posRef.current.y = damp(posRef.current.y, gy, lambda, dt);
      }

      // Publish live NDC position for direct tap-on-Griffin detection
      bus.current.griffinScreenX = posRef.current.x;
      bus.current.griffinScreenY = posRef.current.y;

      // ---- SELECT POSE SPRITE ----
      let desiredSprite: keyof typeof SPRITES = 'sitting';
      if (nextState === 'flying') desiredSprite = 'flying';
      else if (nextState === 'celebrating') {
        desiredSprite = Math.sin(t * 7.5) > 0 ? 'flying' : 'playing';
      } else if (nextState === 'playing' || nextState === 'walking') {
        desiredSprite = 'playing';
      } else {
        desiredSprite = 'sitting';
      }

      if (desiredSprite !== lastSpriteRef.current) {
        lastSpriteRef.current = desiredSprite;
        setActiveSprite(desiredSprite);
      }

      // ---- FACING WITH HYSTERESIS DEADZONE (never flickers!) ----
      let wantLeft = lastFacingLeftRef.current;
      if (isFlightArc) {
        const dir = bus.current.flightEndX - bus.current.flightStartX;
        if (Math.abs(dir) > 0.05) wantLeft = dir < 0;
      } else if (bus.current.certViewerOpen) {
        wantLeft = posRef.current.x > 0.05; // Look toward centered opened certificate!
      } else if (nextState === 'playing') {
        const dx = bus.current.snitchX - posRef.current.x;
        if (Math.abs(dx) > 0.16) wantLeft = dx < 0;
      } else {
        // Look gracefully inward toward the main portfolio content
        if (Math.abs(posRef.current.x) > 0.12) wantLeft = posRef.current.x > 0;
      }

      if (wantLeft !== lastFacingLeftRef.current) {
        lastFacingLeftRef.current = wantLeft;
        setFacingLeft(wantLeft);
      }

      // ---- COMPOSITOR-ACCELERATED MICRO-ANIMATION ----
      if (wrapRef.current && spriteRef.current) {
        const screenX = (posRef.current.x * 0.5 + 0.5) * vw;
        const screenY = (-posRef.current.y * 0.5 + 0.5) * vh;

        let bobY = 0;
        let tiltDeg = 0;
        let scaleX = 1;
        let scaleY = 1;

        if (reducedMotion) {
          bobY = 0;
        } else if (nextState === 'sitting') {
          const breath = Math.sin(t * 2.1);
          bobY = breath * -2.5;
          scaleY = 1 + breath * 0.018;
          scaleX = 1 - breath * 0.008;
          tiltDeg = Math.sin(t * 1.1) * 1.1;
        } else if (nextState === 'idle') {
          const alert = Math.sin(t * 3.0);
          bobY = -3 + alert * -3;
          tiltDeg = alert * 1.8;
        } else if (nextState === 'walking') {
          const stride = t * 9.0;
          bobY = -Math.abs(Math.sin(stride)) * 12;
          tiltDeg = Math.sin(stride) * 4.2;
          scaleY = 1 + Math.abs(Math.cos(stride)) * 0.03;
        } else if (nextState === 'flying') {
          const flap = t * 10.5;
          bobY = Math.sin(flap) * 14;
          tiltDeg = (wantLeft ? -1 : 1) * (5 + Math.cos(flap) * 3.5);
          scaleY = 1 + Math.sin(flap) * 0.045;
        } else if (nextState === 'playing') {
          const hop = Math.abs(Math.sin(t * 6.8));
          bobY = -hop * 22;
          tiltDeg = Math.sin(t * 6.8) * 5.0;
          scaleX = 1 + (1 - hop) * 0.03;
          scaleY = 1 + hop * 0.04;
        } else if (nextState === 'celebrating') {
          const cheer = Math.abs(Math.sin(t * 8.5));
          bobY = -12 - cheer * 34;
          tiltDeg = Math.sin(t * 9.5) * 6.5;
          scaleY = 1 + cheer * 0.06;
        }

        const flip = wantLeft ? 1 : -1;
        wrapRef.current.style.transform = `translate3d(${screenX.toFixed(1)}px, ${(screenY + bobY).toFixed(1)}px, 0) translate(-50%, -50%)`;
        spriteRef.current.style.transform = `scaleX(${(flip * scaleX).toFixed(3)}) scaleY(${scaleY.toFixed(3)}) rotate(${tiltDeg.toFixed(2)}deg)`;

        if (auraRef.current) {
          const auraScale = nextState === 'flying' ? 0.7 : 1 + Math.sin(t * 2.4) * 0.06;
          auraRef.current.style.opacity = nextState === 'flying' ? '0.2' : '0.55';
          auraRef.current.style.transform = `translate(-50%, 0) scale(${auraScale.toFixed(2)})`;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [bus, introOpen, reducedMotion, isTouchDevice, setGriffinState]);

  const sizeClass = introOpen
    ? isMobile
      ? 'w-44 h-44'
      : 'w-72 h-72'
    : isMobile
      ? 'w-32 h-32'
      : 'w-48 h-48 lg:w-56 lg:h-56';

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 pointer-events-none select-none will-change-transform ${sizeClass}`}
      style={{ zIndex: introOpen ? 65 : 44 }}
    >
      {/* Royal antique-gold ground aura ring */}
      <div
        ref={auraRef}
        className="pointer-events-none absolute bottom-1 left-1/2 w-[78%] h-5 rounded-full transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(200,167,94,0.42) 0%, rgba(13,27,61,0.32) 55%, transparent 78%)',
          filter: 'blur(4px)',
        }}
      />

      {/* Exact uploaded voxel Griffin transparent sprite */}
      <img
        ref={spriteRef}
        src={SPRITES[activeSprite]}
        alt="Voxel Griffin Companion"
        draggable={false}
        className="w-full h-full object-contain drop-shadow-[0_14px_24px_rgba(8,18,41,0.5)] transition-[filter] duration-300 will-change-transform"
        data-facing={facingLeft ? 'left' : 'right'}
      />
    </div>
  );
}
