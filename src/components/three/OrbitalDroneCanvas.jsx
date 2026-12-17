import React, { useEffect, useRef } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';
import { toggleBeeLight, triggerDronePulse } from '../../motion/motionStore';
import LuminousFirefly from './LuminousFirefly';

function DroneClickBridge({ droneGroupRef }) {
  const { camera, raycaster } = useThree();

  useEffect(() => {
    const pointer = new THREE.Vector2();

    const handleClick = (e) => {
      if (!droneGroupRef.current) return;
      if (e.target.closest('a, button, input, textarea, select, [role="button"]')) return;

      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObject(droneGroupRef.current, true);
      if (hits.length > 0) {
        triggerDronePulse();
        toggleBeeLight();
      }
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [camera, raycaster, droneGroupRef]);

  return null;
}

export default function OrbitalDroneCanvas() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const droneGroupRef = useRef(null);

  return (
    <div
      className="fixed inset-0 z-30 pointer-events-none [&_*]:pointer-events-none select-none"
      aria-hidden="true"
    >
      <Canvas
        style={{ pointerEvents: 'none' }}
        camera={{ position: [0, 0, 5.2], fov: 42, near: 0.1, far: 30 }}
        dpr={[1, 1.5]}
        performance={{ min: 0.5 }}
        gl={{
          powerPreference: 'high-performance',
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
      >
        <ambientLight intensity={isDark ? 0.55 : 0.9} />
        <directionalLight position={[5, 6, 5]} intensity={isDark ? 1.4 : 1.75} color="#ffffff" />
        <directionalLight position={[-5, 2, 3]} intensity={0.9} color="#38bdf8" />
        <pointLight position={[0, -3, 3]} intensity={0.75} color="#818cf8" />

        <Environment resolution={256} frames={1}>
          <group rotation={[-Math.PI / 3, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={isDark ? 2.4 : 3.0}
              color="#ffffff"
              scale={[10, 4, 1]}
              position={[0, 5, -4]}
            />
            <Lightformer
              form="ring"
              intensity={2.0}
              color="#38bdf8"
              scale={5}
              position={[-5, 1, 2]}
            />
            <Lightformer
              form="rect"
              intensity={1.6}
              color="#818cf8"
              scale={[6, 3, 1]}
              position={[5, -1, 2]}
            />
          </group>
        </Environment>

        <LuminousFirefly theme={theme} droneGroupRef={droneGroupRef} />
        <DroneClickBridge droneGroupRef={droneGroupRef} />
      </Canvas>
    </div>
  );
}
