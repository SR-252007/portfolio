import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { SENSITIVITY_PRESETS, useMagic } from '../../context/MagicContext';
import { assetUrl } from '../../utils/assetUrl';

const SNITCH_GLB = assetUrl('models/golden-snitch.glb');

interface SnitchProps {
  visible: boolean;
  mobile: boolean;
}

/**
 * Renders the converted Golden Snitch GLB (Body + independently pivoted LeftWingPivot / RightWingPivot)
 * sourced from the user's uploaded STL meshes, with smooth spring tracking, realistic high-speed wing flutter,
 * hover reaction, subtle autonomous wander, and cinematic intro flight toward the camera.
 */
function SnitchGLBMesh({
  leftWingRef,
  rightWingRef,
}: {
  leftWingRef: React.RefObject<THREE.Group>;
  rightWingRef: React.RefObject<THREE.Group>;
}) {
  const gltf = useGLTF(SNITCH_GLB);

  const { bodyGeo, rightWingGeo, leftWingGeo } = useMemo(() => {
    let bGeo: THREE.BufferGeometry | null = null;
    let rGeo: THREE.BufferGeometry | null = null;
    let lGeo: THREE.BufferGeometry | null = null;

    gltf.scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const m = obj as THREE.Mesh;
        if (m.name === 'Body') bGeo = m.geometry;
        else if (m.name === 'RightWing') rGeo = m.geometry;
        else if (m.name === 'LeftWing') lGeo = m.geometry;
      }
    });

    return { bodyGeo: bGeo, rightWingGeo: rGeo, leftWingGeo: lGeo };
  }, [gltf]);

  const bodyMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#D8B25C',
        metalness: 0.94,
        roughness: 0.18,
        emissive: '#8A631E',
        emissiveIntensity: 0.28,
      }),
    []
  );

  const wingMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#F2DC9B',
        metalness: 0.88,
        roughness: 0.16,
        emissive: '#C8A75E',
        emissiveIntensity: 0.24,
        side: THREE.DoubleSide,
      }),
    []
  );

  return (
    <group>
      {bodyGeo && <mesh geometry={bodyGeo} material={bodyMat} />}
      <group ref={rightWingRef} position={[0.45, 0.12, 0]}>
        {rightWingGeo && <mesh geometry={rightWingGeo} material={wingMat} />}
      </group>
      <group ref={leftWingRef} position={[-0.45, 0.12, 0]}>
        {leftWingGeo && <mesh geometry={leftWingGeo} material={wingMat} />}
      </group>
    </group>
  );
}

/** Graceful procedural fallback if GLB fails to load */
export function SnitchFallbackMesh({
  leftWingRef,
  rightWingRef,
}: {
  leftWingRef: React.RefObject<THREE.Group>;
  rightWingRef: React.RefObject<THREE.Group>;
}) {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color="#D8B25C"
          metalness={0.94}
          roughness={0.18}
          emissive="#8A631E"
          emissiveIntensity={0.3}
        />
      </mesh>
      <group ref={rightWingRef} position={[0.46, 0.12, 0]}>
        <mesh position={[1.1, -0.05, 0]}>
          <boxGeometry args={[2.2, 0.34, 0.04]} />
          <meshStandardMaterial color="#F2DC9B" metalness={0.85} roughness={0.2} />
        </mesh>
      </group>
      <group ref={leftWingRef} position={[-0.46, 0.12, 0]}>
        <mesh position={[-1.1, -0.05, 0]}>
          <boxGeometry args={[2.2, 0.34, 0.04]} />
          <meshStandardMaterial color="#F2DC9B" metalness={0.85} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

class GLBErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export function GoldenSnitch3D({ visible, mobile }: SnitchProps) {
  const { bus, reducedMotion, introOpen, cursorEnabled } = useMagic();
  const { viewport } = useThree();

  const rootRef = useRef<THREE.Group>(null);
  const leftWingRef = useRef<THREE.Group>(null);
  const rightWingRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const posRef = useRef(new THREE.Vector3(0, 0.3, 2.2));
  const introStartRef = useRef<number | null>(null);
  const flapPhaseRef = useRef(0);

  const glowTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255, 236, 175, 0.9)');
    g.addColorStop(0.32, 'rgba(200, 167, 94, 0.42)');
    g.addColorStop(0.7, 'rgba(200, 167, 94, 0.08)');
    g.addColorStop(1, 'rgba(200, 167, 94, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);

  useFrame((state, rawDelta) => {
    if (!rootRef.current) return;
    const dt = Math.min(0.05, rawDelta);
    const t = state.clock.elapsedTime;

    if (introStartRef.current === null) introStartRef.current = t;
    const introElapsed = t - introStartRef.current;

    let targetX: number;
    let targetY: number;
    let targetZ = 2.2;
    let scaleTarget = mobile ? 0.28 : 0.27;

    const preset = SENSITIVITY_PRESETS[bus.current.sensitivity];
    const recentTouch = performance.now() - bus.current.lastTouchTime < 2600;
    const isCertOrbit = performance.now() < bus.current.snitchOrbitUntil && !reducedMotion;

    if (introOpen) {
      // Cinematic opening: Snitch swoops toward camera then orbits gracefully above the crest
      const swoop = Math.min(1, introElapsed / 2.2);
      const easeOut = 1 - Math.pow(1 - swoop, 3);
      if (swoop < 1) {
        targetX = Math.sin(swoop * Math.PI * 1.4) * 1.8 * (1 - swoop);
        targetY = 0.65 - swoop * 0.1 + Math.sin(swoop * Math.PI * 2) * 0.45;
        targetZ = -2.2 + easeOut * 4.55;
        scaleTarget = 0.24 + easeOut * 0.22;
      } else {
        targetX = Math.sin(t * 0.85) * (mobile ? 1.05 : 2.3);
        targetY = 0.6 + Math.sin(t * 1.7) * 0.45;
        targetZ = 2.35 + Math.cos(t * 0.9) * 0.4;
        scaleTarget = mobile ? 0.34 : 0.44;
      }
      if (bus.current.hasPointer && (swoop > 0.7 || bus.current.isTouchActive)) {
        targetX = THREE.MathUtils.lerp(
          targetX,
          bus.current.pointerX * (viewport.width / 2),
          bus.current.isTouchActive ? 0.95 : 0.72
        );
        targetY = THREE.MathUtils.lerp(
          targetY,
          bus.current.pointerY * (viewport.height / 2),
          bus.current.isTouchActive ? 0.95 : 0.72
        );
      }
    } else if (isCertOrbit) {
      // Circular celebration flight around the opened certificate!
      const rx = mobile ? viewport.width * 0.36 : viewport.width * 0.32;
      const ry = mobile ? viewport.height * 0.28 : viewport.height * 0.30;
      targetX = Math.cos(t * 3.8) * rx;
      targetY = Math.sin(t * 3.8) * ry;
      targetZ = 2.6;
      scaleTarget = mobile ? 0.30 : 0.35;
    } else if (mobile && (bus.current.isTouchActive || recentTouch)) {
      // Crisp direct touch guidance on mobile/tablet!
      targetX = bus.current.pointerX * (viewport.width / 2);
      targetY = bus.current.pointerY * (viewport.height / 2);
      scaleTarget = bus.current.isTouchActive ? 0.30 : 0.26;
    } else if (mobile || !cursorEnabled) {
      // Autonomous corner orbit when touch is idle or custom cursor disabled
      const orbitAmpX = mobile ? 0.65 : 1.8;
      targetX = Math.sin(t * 0.65) * orbitAmpX + (mobile ? viewport.width * 0.28 : viewport.width * 0.32);
      targetY = Math.cos(t * 1.1) * 0.38 + viewport.height * 0.3;
      scaleTarget = mobile ? 0.24 : 0.26;
    } else {
      // Live desktop cursor tracking + subtle alive unpredictable drift
      const driftAmp = bus.current.isHoveringInteractive ? 0.035 : 0.10;
      const driftX = reducedMotion ? 0 : Math.sin(t * 2.1) * driftAmp + Math.sin(t * 4.3) * (driftAmp * 0.4);
      const driftY = reducedMotion ? 0 : Math.cos(t * 1.7) * driftAmp + Math.sin(t * 3.8) * (driftAmp * 0.35);
      targetX = bus.current.pointerX * (viewport.width / 2) + driftX;
      targetY = bus.current.pointerY * (viewport.height / 2) + driftY;
      scaleTarget = bus.current.isHoveringInteractive ? 0.31 : 0.255;
    }

    const prevX = posRef.current.x;
    const prevY = posRef.current.y;
    const smooth = reducedMotion
      ? 18
      : introOpen
        ? 6
        : mobile && (bus.current.isTouchActive || recentTouch)
          ? preset.touchSnitchFollow
          : preset.snitchFollow;
    posRef.current.x = THREE.MathUtils.damp(posRef.current.x, targetX, smooth, dt);
    posRef.current.y = THREE.MathUtils.damp(posRef.current.y, targetY, smooth, dt);
    posRef.current.z = THREE.MathUtils.damp(posRef.current.z, targetZ, 5, dt);

    const vx = (posRef.current.x - prevX) / Math.max(dt, 0.001);
    const vy = (posRef.current.y - prevY) / Math.max(dt, 0.001);
    const speed = Math.hypot(vx, vy);

    // Publish live NDC position to shared magic bus for Griffin tracking
    bus.current.snitchX = THREE.MathUtils.clamp(posRef.current.x / (viewport.width / 2), -1, 1);
    bus.current.snitchY = THREE.MathUtils.clamp(posRef.current.y / (viewport.height / 2), -1, 1);
    bus.current.snitchSpeed = speed * 0.05;

    rootRef.current.position.copy(posRef.current);

    // Natural banking and pitch based on flight velocity
    const bankZ = THREE.MathUtils.clamp(-vx * 0.045, -0.55, 0.55);
    const pitchX = THREE.MathUtils.clamp(vy * 0.032, -0.35, 0.35);
    const yawY = THREE.MathUtils.clamp(vx * 0.06, -0.6, 0.6) + Math.sin(t * 1.3) * 0.14;
    rootRef.current.rotation.z = THREE.MathUtils.damp(rootRef.current.rotation.z, bankZ, 8, dt);
    rootRef.current.rotation.x = THREE.MathUtils.damp(rootRef.current.rotation.x, pitchX, 8, dt);
    rootRef.current.rotation.y = THREE.MathUtils.damp(rootRef.current.rotation.y, yawY, 8, dt);

    const s = THREE.MathUtils.damp(rootRef.current.scale.x, visible ? scaleTarget : 0.001, 7, dt);
    rootRef.current.scale.setScalar(s);

    // Realistic rapid wing flapping (faster on hover and movement!)
    const hoverBoost = bus.current.isHoveringInteractive ? 1.85 : 1;
    const speedBoost = 1 + Math.min(1.4, speed * 0.06);
    const flapFreq = reducedMotion ? 2.5 : 34 * hoverBoost * speedBoost;
    flapPhaseRef.current += dt * flapFreq;
    const flapAngle = Math.sin(flapPhaseRef.current) * (reducedMotion ? 0.25 : 0.78);
    const sweepAngle = Math.cos(flapPhaseRef.current) * 0.16;

    if (rightWingRef.current) {
      rightWingRef.current.rotation.z = flapAngle + 0.12;
      rightWingRef.current.rotation.y = -sweepAngle - 0.12;
    }
    if (leftWingRef.current) {
      leftWingRef.current.rotation.z = -flapAngle - 0.12;
      leftWingRef.current.rotation.y = sweepAngle + 0.12;
    }

    if (glowRef.current) {
      const pulse = 1 + Math.sin(t * 4.5) * 0.12 + (bus.current.isHoveringInteractive ? 0.35 : 0);
      glowRef.current.scale.setScalar(2.4 * pulse);
    }
  });

  return (
    <group ref={rootRef}>
      {/* Golden radiant halo sprite */}
      <mesh ref={glowRef} position={[0, 0, -0.25]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={glowTex}
          transparent
          opacity={0.78}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <pointLight color="#FFE08C" intensity={1.9} distance={5} decay={2} />

      <GLBErrorBoundary
        fallback={
          <SnitchFallbackMesh leftWingRef={leftWingRef} rightWingRef={rightWingRef} />
        }
      >
        <SnitchGLBMesh leftWingRef={leftWingRef} rightWingRef={rightWingRef} />
      </GLBErrorBoundary>
    </group>
  );
}

useGLTF.preload(SNITCH_GLB);
