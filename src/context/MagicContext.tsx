import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';

export type GriffinAnimState = 'sitting' | 'idle' | 'walking' | 'flying' | 'playing' | 'celebrating';
export type TouchSensitivity = 'gentle' | 'balanced' | 'snappy';

export const SENSITIVITY_PRESETS: Record<
  TouchSensitivity,
  {
    label: string;
    snitchFollow: number;
    touchSnitchFollow: number;
    playRadiusDesktop: number;
    playRadiusTouch: number;
    rippleScale: number;
    rippleDurationMs: number;
    description: string;
  }
> = {
  gentle: {
    label: 'Gentle',
    snitchFollow: 7,
    touchSnitchFollow: 11,
    playRadiusDesktop: 2.3,
    playRadiusTouch: 2.2,
    rippleScale: 0.9,
    rippleDurationMs: 650,
    description: 'Smooth floating glide',
  },
  balanced: {
    label: 'Balanced',
    snitchFollow: 12,
    touchSnitchFollow: 18,
    playRadiusDesktop: 3.1,
    playRadiusTouch: 3.0,
    rippleScale: 1.15,
    rippleDurationMs: 520,
    description: 'Clear & responsive',
  },
  snappy: {
    label: 'Snappy',
    snitchFollow: 22,
    touchSnitchFollow: 30,
    playRadiusDesktop: 3.8,
    playRadiusTouch: 3.7,
    rippleScale: 1.4,
    rippleDurationMs: 420,
    description: 'Instant magnetic response',
  },
};

export type SectionId =
  | 'hero'
  | 'about'
  | 'skills'
  | 'projects'
  | 'certificates'
  | 'events'
  | 'timeline'
  | 'contact';

export interface TouchRipple {
  id: number;
  x: number;
  y: number;
  scale: number;
  durationMs: number;
  isGriffinHit?: boolean;
}

export interface MagicBus {
  pointerX: number;
  pointerY: number;
  isTouchActive: boolean;
  lastTouchTime: number;
  snitchX: number;
  snitchY: number;
  snitchSpeed: number;
  isHoveringInteractive: boolean;
  burstQueue: Array<{ x: number; y: number; time: number }>;
  activeSection: SectionId;
  scrollProgress: number;
  scrollVelocity: number;
  griffinTargetX: number;
  griffinTargetY: number;
  griffinScreenX: number;
  griffinScreenY: number;
  flightUntil: number;
  flightStartX: number;
  flightStartY: number;
  flightEndX: number;
  flightEndY: number;
  flightStartedAt: number;
  forcePlayUntil: number;
  celebrateUntil: number;
  snitchOrbitUntil: number;
  certViewerOpen: boolean;
  hasPointer: boolean;
  introActive: boolean;
  sensitivity: TouchSensitivity;
}

interface MagicContextValue {
  introOpen: boolean;
  enterWorld: () => void;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
  isTouchDevice: boolean;
  activeSection: SectionId;
  setActiveSection: (s: SectionId) => void;
  griffinState: GriffinAnimState;
  setGriffinState: (s: GriffinAnimState) => void;
  triggerGriffinFly: () => void;
  triggerGriffinPlay: () => void;
  triggerCertificateOpenFX: (isFeaturedWinner: boolean) => void;
  setCertViewerOpen: (open: boolean) => void;
  triggerSparkleBurst: (clientX: number, clientY: number) => void;
  bus: React.MutableRefObject<MagicBus>;
  cursorEnabled: boolean;
  toggleCursor: () => void;
  touchSensitivity: TouchSensitivity;
  setTouchSensitivity: (s: TouchSensitivity) => void;
  ripples: TouchRipple[];
  royalTheme: 'royal' | 'ivory';
  toggleRoyalTheme: () => void;
}

const MagicContext = createContext<MagicContextValue | null>(null);

const SECTION_PERCHES: Record<SectionId, { x: number; y: number }> = {
  hero: { x: 0.72, y: -0.48 },
  about: { x: -0.78, y: -0.58 },
  skills: { x: 0.78, y: -0.58 },
  projects: { x: -0.78, y: -0.58 },
  certificates: { x: 0.78, y: -0.56 },
  events: { x: -0.78, y: -0.58 },
  timeline: { x: 0.76, y: -0.58 },
  contact: { x: 0.72, y: -0.48 },
};

export function MagicProvider({ children }: { children: React.ReactNode }) {
  const [introOpen, setIntroOpen] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [cursorEnabled, setCursorEnabled] = useState(true);
  const [touchSensitivity, setTouchSensitivityState] = useState<TouchSensitivity>('balanced');
  const [activeSection, setActiveSectionState] = useState<SectionId>('hero');
  const [griffinState, setGriffinState] = useState<GriffinAnimState>('sitting');
  const [ripples, setRipples] = useState<TouchRipple[]>([]);
  const [royalTheme, setRoyalTheme] = useState<'royal' | 'ivory'>('royal');
  const rippleIdRef = useRef(0);

  const bus = useRef<MagicBus>({
    pointerX: 0.15,
    pointerY: 0.12,
    isTouchActive: false,
    lastTouchTime: 0,
    snitchX: 0.15,
    snitchY: 0.15,
    snitchSpeed: 0,
    isHoveringInteractive: false,
    burstQueue: [],
    activeSection: 'hero',
    scrollProgress: 0,
    scrollVelocity: 0,
    griffinTargetX: 0.0,
    griffinTargetY: -0.45,
    griffinScreenX: 0.0,
    griffinScreenY: -0.45,
    flightUntil: 0,
    flightStartX: -0.9,
    flightStartY: 0.25,
    flightEndX: 0.72,
    flightEndY: -0.48,
    flightStartedAt: 0,
    forcePlayUntil: 0,
    celebrateUntil: 0,
    snitchOrbitUntil: 0,
    certViewerOpen: false,
    hasPointer: false,
    introActive: true,
    sensitivity: 'balanced',
  });

  const setTouchSensitivity = useCallback((s: TouchSensitivity) => {
    setTouchSensitivityState(s);
    bus.current.sensitivity = s;
  }, []);

  const spawnRipple = useCallback((clientX: number, clientY: number, isGriffinHit = false) => {
    const preset = SENSITIVITY_PRESETS[bus.current.sensitivity];
    const id = ++rippleIdRef.current;
    setRipples((prev) => [
      ...prev.slice(-7),
      {
        id,
        x: clientX,
        y: clientY,
        scale: isGriffinHit ? preset.rippleScale * 1.45 : preset.rippleScale,
        durationMs: preset.rippleDurationMs,
        isGriffinHit,
      },
    ]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, preset.rippleDurationMs + 80);
  }, []);

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    setIsTouchDevice(coarse);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) setReducedMotion(true);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (!isTouchDevice && cursorEnabled && !reducedMotion) {
      document.body.classList.add('snitch-cursor-active');
    } else {
      document.body.classList.remove('snitch-cursor-active');
    }
    return () => {
      document.body.classList.remove('snitch-cursor-active');
    };
  }, [isTouchDevice, cursorEnabled, reducedMotion]);

  useEffect(() => {
    let dragRippleAccum = 0;

    const updateCoords = (clientX: number, clientY: number, isTouch: boolean) => {
      const nx = (clientX / window.innerWidth) * 2 - 1;
      const ny = -(clientY / window.innerHeight) * 2 + 1;
      bus.current.pointerX = nx;
      bus.current.pointerY = ny;
      bus.current.hasPointer = true;
      if (isTouch) {
        bus.current.isTouchActive = true;
        bus.current.lastTouchTime = performance.now();
      }
      const el = document.elementFromPoint(clientX, clientY);
      bus.current.isHoveringInteractive = Boolean(
        el?.closest('a, button, [role="button"], input, textarea, select, [data-interactive="true"]')
      );
      return { nx, ny };
    };

    const onMove = (e: PointerEvent) => {
      const isTouch = e.pointerType === 'touch';
      updateCoords(e.clientX, e.clientY, isTouch);
      if (isTouch && !reducedMotion) {
        const now = performance.now();
        if (now - dragRippleAccum > 160) {
          dragRippleAccum = now;
          bus.current.burstQueue.push({
            x: (e.clientX / window.innerWidth) * 2 - 1,
            y: -(e.clientY / window.innerHeight) * 2 + 1,
            time: now,
          });
        }
      }
    };

    const onDown = (e: PointerEvent) => {
      const isTouch = e.pointerType === 'touch';
      const { nx, ny } = updateCoords(e.clientX, e.clientY, isTouch);
      const now = performance.now();

      const griffinDist = Math.hypot(nx - bus.current.griffinScreenX, ny - bus.current.griffinScreenY);
      const hitThreshold = isTouch ? 0.36 : 0.26;
      const hitGriffin = griffinDist < hitThreshold && !bus.current.introActive && !reducedMotion;

      if (hitGriffin) {
        bus.current.forcePlayUntil = now + 3200;
      }

      bus.current.burstQueue.push({ x: nx, y: ny, time: now });
      if (bus.current.burstQueue.length > 10) bus.current.burstQueue.shift();

      if (!reducedMotion) {
        spawnRipple(e.clientX, e.clientY, hitGriffin);
      }
    };

    const onUp = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        bus.current.isTouchActive = false;
        bus.current.lastTouchTime = performance.now();
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [reducedMotion, spawnRipple]);

  useEffect(() => {
    let lastScroll = window.scrollY;
    let lastTime = performance.now();
    let decayTimer: number | undefined;

    const onScroll = () => {
      const now = performance.now();
      const y = window.scrollY;
      const dt = Math.max(16, now - lastTime);
      const vel = Math.abs(y - lastScroll) / dt;
      bus.current.scrollVelocity = Math.min(4, vel * 3.2);
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      bus.current.scrollProgress = Math.min(1, Math.max(0, y / maxScroll));
      lastScroll = y;
      lastTime = now;

      window.clearTimeout(decayTimer);
      decayTimer = window.setTimeout(() => {
        bus.current.scrollVelocity = 0;
      }, 180);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(decayTimer);
    };
  }, []);

  const setActiveSection = useCallback(
    (s: SectionId) => {
      setActiveSectionState((prev) => {
        if (prev === s) return prev;
        const perch = SECTION_PERCHES[s];
        bus.current.activeSection = s;
        const crossesSide =
          Math.sign(SECTION_PERCHES[prev].x) !== Math.sign(perch.x) &&
          !bus.current.introActive &&
          !reducedMotion;
        if (crossesSide) {
          const now = performance.now();
          bus.current.flightStartedAt = now;
          bus.current.flightUntil = now + 1850;
          bus.current.flightStartX = SECTION_PERCHES[prev].x;
          bus.current.flightStartY = SECTION_PERCHES[prev].y;
          bus.current.flightEndX = perch.x;
          bus.current.flightEndY = perch.y;
        }
        bus.current.griffinTargetX = perch.x;
        bus.current.griffinTargetY = perch.y;
        return s;
      });
    },
    [reducedMotion]
  );

  const enterWorld = useCallback(() => {
    setIntroOpen(false);
    bus.current.introActive = false;
    const now = performance.now();
    bus.current.flightStartedAt = now;
    bus.current.flightUntil = now + 1900;
    bus.current.flightStartX = 0.0;
    bus.current.flightStartY = -0.35;
    bus.current.flightEndX = SECTION_PERCHES.hero.x;
    bus.current.flightEndY = SECTION_PERCHES.hero.y;
    bus.current.griffinTargetX = SECTION_PERCHES.hero.x;
    bus.current.griffinTargetY = SECTION_PERCHES.hero.y;
    bus.current.burstQueue.push({ x: 0, y: 0.05, time: now });
  }, []);

  const triggerGriffinFly = useCallback(() => {
    if (reducedMotion) return;
    const now = performance.now();
    const curX = bus.current.griffinTargetX;
    const curY = bus.current.griffinTargetY;
    const oppositeX = curX >= 0 ? -0.74 : 0.74;
    const targetY = -0.48 + (Math.random() - 0.5) * 0.14;
    bus.current.flightStartedAt = now;
    bus.current.flightUntil = now + 2200;
    bus.current.flightStartX = curX;
    bus.current.flightStartY = curY;
    bus.current.flightEndX = oppositeX;
    bus.current.flightEndY = targetY;
    bus.current.griffinTargetX = oppositeX;
    bus.current.griffinTargetY = targetY;
  }, [reducedMotion]);

  const triggerGriffinPlay = useCallback(() => {
    if (reducedMotion) return;
    bus.current.forcePlayUntil = performance.now() + 3400;
  }, [reducedMotion]);

  /** Triggers circular Golden Snitch flight & Griffin wing-flapping celebration when opening a certificate! */
  const triggerCertificateOpenFX = useCallback(
    (isFeaturedWinner: boolean) => {
      if (reducedMotion) return;
      const now = performance.now();
      bus.current.snitchOrbitUntil = now + (isFeaturedWinner ? 2800 : 1900);
      bus.current.burstQueue.push({ x: 0, y: 0.1, time: now });
      if (isFeaturedWinner) {
        bus.current.celebrateUntil = now + 3800;
        // Triple golden celebration sparkle burst
        bus.current.burstQueue.push({ x: -0.35, y: 0.25, time: now + 120 });
        bus.current.burstQueue.push({ x: 0.35, y: 0.25, time: now + 260 });
      }
    },
    [reducedMotion]
  );

  const setCertViewerOpen = useCallback((open: boolean) => {
    bus.current.certViewerOpen = open;
  }, []);

  const triggerSparkleBurst = useCallback(
    (clientX: number, clientY: number) => {
      const nx = (clientX / window.innerWidth) * 2 - 1;
      const ny = -(clientY / window.innerHeight) * 2 + 1;
      bus.current.burstQueue.push({ x: nx, y: ny, time: performance.now() });
      spawnRipple(clientX, clientY, false);
    },
    [spawnRipple]
  );

  const toggleReducedMotion = useCallback(() => setReducedMotion((v) => !v), []);
  const toggleCursor = useCallback(() => setCursorEnabled((v) => !v), []);
  const toggleRoyalTheme = useCallback(
    () => setRoyalTheme((v) => (v === 'royal' ? 'ivory' : 'royal')),
    []
  );

  return (
    <MagicContext.Provider
      value={{
        introOpen,
        enterWorld,
        reducedMotion,
        toggleReducedMotion,
        isTouchDevice,
        activeSection,
        setActiveSection,
        griffinState,
        setGriffinState,
        triggerGriffinFly,
        triggerGriffinPlay,
        triggerCertificateOpenFX,
        setCertViewerOpen,
        triggerSparkleBurst,
        bus,
        cursorEnabled,
        toggleCursor,
        touchSensitivity,
        setTouchSensitivity,
        ripples,
        royalTheme,
        toggleRoyalTheme,
      }}
    >
      {children}
    </MagicContext.Provider>
  );
}

export function useMagic() {
  const ctx = useContext(MagicContext);
  if (!ctx) throw new Error('useMagic must be used inside MagicProvider');
  return ctx;
}
