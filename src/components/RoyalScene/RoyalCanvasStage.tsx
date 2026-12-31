import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { useMagic } from '../../context/MagicContext';
import { GoldenSnitch3D } from './GoldenSnitch3D';
import { GoldenParticles } from './GoldenParticles';

class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/**
 * Fast, zero-CDN-fetch transparent WebGL stage dedicated to:
 *  - Golden Snitch 3D cursor (converted from STL -> GLB)
 *  - Ambient royal dust motes + Snitch trail & click burst sparkles
 *
 * Uses local procedural Lightformers instead of remote HDRI presets so the Snitch
 * gleams immediately with zero network stall.
 */
export function RoyalCanvasStage() {
  const { isTouchDevice, introOpen, cursorEnabled } = useMagic();
  const [webglReady, setWebglReady] = useState(true);
  const [isMobileWidth, setIsMobileWidth] = useState(false);

  useEffect(() => {
    const check = () => setIsMobileWidth(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!webglReady) return null;

  return (
    <div
      className="royal-webgl-stage fixed inset-0 pointer-events-none"
      style={{ zIndex: introOpen ? 70 : 46, pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <CanvasErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 8], fov: 44 }}
          dpr={isMobileWidth ? 1 : [1, 1.5]}
          gl={{
            alpha: true,
            antialias: !isMobileWidth,
            powerPreference: 'high-performance',
            stencil: false,
          }}
          style={{ pointerEvents: 'none' }}
          events={undefined}
          onCreated={({ gl }) => {
            gl.domElement.style.pointerEvents = 'none';
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setWebglReady(false);
            });
          }}
        >
          <ambientLight intensity={0.95} color="#FFF6E2" />
          <directionalLight position={[5, 7, 6]} intensity={2.3} color="#FFE4AD" />
          <directionalLight position={[-6, 3, -3]} intensity={1.0} color="#6E95C8" />
          <pointLight position={[0, -3, 4]} intensity={0.9} color="#C8A75E" distance={14} />

          {/* Local procedural reflections: instant metallic gold glint with ZERO network download */}
          <Environment resolution={128} frames={1} environmentIntensity={0.85}>
            <Lightformer
              form="ring"
              intensity={2.4}
              color="#FFF0C4"
              position={[0, 6, 4]}
              scale={10}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.8}
              color="#FFD980"
              position={[6, 2, 4]}
              rotation={[0, -Math.PI / 3, 0]}
              scale={[8, 4, 1]}
            />
            <Lightformer
              form="rect"
              intensity={0.9}
              color="#80A8DF"
              position={[-6, -2, -2]}
              rotation={[0, Math.PI / 3, 0]}
              scale={[10, 5, 1]}
            />
          </Environment>

          <Suspense fallback={null}>
            <GoldenParticles mobile={isMobileWidth || isTouchDevice} />
            <GoldenSnitch3D
              visible={introOpen || isTouchDevice || cursorEnabled}
              mobile={isMobileWidth || isTouchDevice}
            />
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
