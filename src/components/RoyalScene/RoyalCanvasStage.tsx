import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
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
 * Single unified transparent WebGL stage dedicated to:
 *  - Golden Snitch 3D cursor (converted from user's uploaded STL -> GLB)
 *  - Ambient royal dust motes + Snitch trail & click burst sparkles
 *
 * Separating the high-res transparent voxel Griffin sprite into its own
 * compositor layer eliminates all Z-fighting/clipping glitches with the Snitch!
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
          dpr={isMobileWidth ? [1, 1.5] : [1, 2]}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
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
          <ambientLight intensity={0.85} color="#FFF6E2" />
          <directionalLight position={[5, 7, 6]} intensity={2.1} color="#FFE4AD" />
          <directionalLight position={[-6, 3, -3]} intensity={0.95} color="#6E95C8" />
          <pointLight position={[0, -3, 4]} intensity={0.8} color="#C8A75E" distance={14} />

          <Suspense fallback={null}>
            <Environment preset="studio" environmentIntensity={0.65} />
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
