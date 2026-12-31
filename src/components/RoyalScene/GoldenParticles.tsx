import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useMagic } from '../../context/MagicContext';

const AMBIENT_COUNT = 55;
const TRAIL_COUNT = 55;

function createGlowSpriteTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 248, 220, 1)');
  grad.addColorStop(0.28, 'rgba(223, 199, 139, 0.85)');
  grad.addColorStop(0.6, 'rgba(200, 167, 94, 0.25)');
  grad.addColorStop(1, 'rgba(200, 167, 94, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  return tex;
}

interface ParticleState {
  pos: Float32Array;
  vel: Float32Array;
  life: Float32Array;
  maxLife: Float32Array;
  cursor: number;
}

export function GoldenParticles({ mobile }: { mobile: boolean }) {
  const { bus, reducedMotion } = useMagic();
  const { viewport } = useThree();

  const ambientRef = useRef<THREE.Points>(null);
  const trailRef = useRef<THREE.Points>(null);
  const lastBurstTimeRef = useRef(0);
  const emitAccum = useRef(0);

  const spriteTex = useMemo(() => createGlowSpriteTexture(), []);
  const ambientCount = mobile ? 40 : AMBIENT_COUNT;

  const ambientData = useMemo(() => {
    const positions = new Float32Array(ambientCount * 3);
    const phases = new Float32Array(ambientCount);
    const speeds = new Float32Array(ambientCount);
    for (let i = 0; i < ambientCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = -4 + Math.random() * 6;
      phases[i] = Math.random() * Math.PI * 2;
      speeds[i] = 0.25 + Math.random() * 0.55;
    }
    return { positions, phases, speeds };
  }, [ambientCount]);

  const trailState = useRef<ParticleState>({
    pos: new Float32Array(TRAIL_COUNT * 3).fill(-999),
    vel: new Float32Array(TRAIL_COUNT * 3),
    life: new Float32Array(TRAIL_COUNT),
    maxLife: new Float32Array(TRAIL_COUNT).fill(1),
    cursor: 0,
  });

  const ambientGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(ambientData.positions, 3));
    return g;
  }, [ambientData]);

  const trailGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(trailState.current.pos, 3));
    return g;
  }, []);

  const spawnParticle = (
    x: number,
    y: number,
    z: number,
    vx: number,
    vy: number,
    vz: number,
    ttl: number
  ) => {
    const st = trailState.current;
    const i = st.cursor;
    st.cursor = (st.cursor + 1) % TRAIL_COUNT;
    st.pos[i * 3] = x;
    st.pos[i * 3 + 1] = y;
    st.pos[i * 3 + 2] = z;
    st.vel[i * 3] = vx;
    st.vel[i * 3 + 1] = vy;
    st.vel[i * 3 + 2] = vz;
    st.life[i] = ttl;
    st.maxLife[i] = ttl;
  };

  useFrame((state, rawDelta) => {
    const dt = Math.min(0.05, rawDelta);
    const t = state.clock.elapsedTime;

    // Gentle floating ambient dust motes
    if (ambientRef.current && !reducedMotion) {
      const attr = ambientGeo.attributes.position as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < ambientCount; i++) {
        const sp = ambientData.speeds[i];
        const ph = ambientData.phases[i];
        arr[i * 3] += Math.sin(t * sp * 0.6 + ph) * dt * 0.14;
        arr[i * 3 + 1] += dt * sp * 0.18;
        if (arr[i * 3 + 1] > viewport.height * 0.65) {
          arr[i * 3 + 1] = -viewport.height * 0.65;
          arr[i * 3] = (Math.random() - 0.5) * viewport.width * 1.15;
        }
      }
      attr.needsUpdate = true;
    }

    // Dynamic Snitch trail + click burst sparkles
    const st = trailState.current;
    const sx = bus.current.snitchX * (viewport.width / 2);
    const sy = bus.current.snitchY * (viewport.height / 2);

    if (!reducedMotion) {
      const emitRate = bus.current.snitchSpeed > 0.08 ? 42 : 12;
      emitAccum.current += dt * emitRate;
      while (emitAccum.current >= 1) {
        emitAccum.current -= 1;
        spawnParticle(
          sx + (Math.random() - 0.5) * 0.22,
          sy + (Math.random() - 0.5) * 0.22,
          2.1 + (Math.random() - 0.5) * 0.2,
          (Math.random() - 0.5) * 0.65,
          (Math.random() - 0.5) * 0.65 + 0.15,
          (Math.random() - 0.5) * 0.25,
          0.45 + Math.random() * 0.45
        );
      }

      // Click bursts
      for (const b of bus.current.burstQueue) {
        if (b.time > lastBurstTimeRef.current) {
          lastBurstTimeRef.current = b.time;
          const bx = b.x * (viewport.width / 2);
          const by = b.y * (viewport.height / 2);
          const count = mobile ? 10 : 18;
          for (let k = 0; k < count; k++) {
            const ang = (k / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
            const spd = 1.6 + Math.random() * 2.2;
            spawnParticle(
              bx,
              by,
              2.25,
              Math.cos(ang) * spd,
              Math.sin(ang) * spd,
              (Math.random() - 0.5) * 0.5,
              0.55 + Math.random() * 0.35
            );
          }
        }
      }
    }

    // Integrate active trail particles
    const tAttr = trailGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < TRAIL_COUNT; i++) {
      if (st.life[i] > 0) {
        st.life[i] -= dt;
        st.pos[i * 3] += st.vel[i * 3] * dt;
        st.pos[i * 3 + 1] += st.vel[i * 3 + 1] * dt;
        st.pos[i * 3 + 2] += st.vel[i * 3 + 2] * dt;
        st.vel[i * 3] *= 0.94;
        st.vel[i * 3 + 1] *= 0.94;
        st.vel[i * 3 + 1] -= dt * 0.35; // gentle fairy dust drift
      } else {
        st.pos[i * 3] = -999;
      }
    }
    tAttr.needsUpdate = true;
  });

  return (
    <>
      <points ref={ambientRef} geometry={ambientGeo} frustumCulled={false}>
        <pointsMaterial
          map={spriteTex}
          color="#DFC78B"
          size={mobile ? 0.16 : 0.18}
          transparent
          opacity={0.45}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <points ref={trailRef} geometry={trailGeo} frustumCulled={false}>
        <pointsMaterial
          map={spriteTex}
          color="#FFE8A3"
          size={mobile ? 0.24 : 0.30}
          transparent
          opacity={0.92}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}
