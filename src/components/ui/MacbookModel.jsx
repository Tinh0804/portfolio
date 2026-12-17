import React, { useEffect, useRef, useState } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { createMacbookScreenTexture } from '../../three/createMacbookScreenTexture';

export default function MacbookModel({ scrollYProgress, rotation = [0.1, -0.2, 0], ...props }) {
  const { nodes, materials } = useGLTF('/assets/models/macbook.glb');
  const rootRef = useRef();
  const lidRef = useRef();
  const { viewport } = useThree();
  const [screenBundle] = useState(() => createMacbookScreenTexture());
  const screenTexture = screenBundle.texture;

  useEffect(() => {
    const cancelLoad = screenBundle.loadAvatar('/assets/images/avatar-cutout.png');
    return () => {
      cancelLoad();
    };
  }, [screenBundle]);

  const dynamicScale = Math.min(0.95, Math.max(0.68, (viewport.width / 4.8) * 0.95));
  const dynamicPosY = dynamicScale < 0.78 ? -0.85 : dynamicScale < 0.88 ? -0.95 : -1.05;
  const baseRotY = rotation[1] ?? -0.2;

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const scroll = scrollYProgress ? scrollYProgress.get() : 0;

    if (lidRef.current) {
      const targetLid = THREE.MathUtils.lerp(-1.925, 0, Math.min(scroll * 2.4, 1));
      lidRef.current.rotation.x = THREE.MathUtils.damp(lidRef.current.rotation.x, targetLid, 8, delta);
    }

    // Cinematic scroll zoom & 3D sweep as user scrolls out of Hero
    if (rootRef.current) {
      const zoomCurve = Math.sin(Math.min(scroll * 1.4, 1) * Math.PI);
      const targetScale = dynamicScale * (1 + zoomCurve * 0.08 - scroll * 0.14);
      const nextScale = THREE.MathUtils.damp(rootRef.current.scale.x, targetScale, 7, delta);
      rootRef.current.scale.setScalar(nextScale);

      const targetRotY = baseRotY + scroll * 0.55;
      rootRef.current.rotation.y = THREE.MathUtils.damp(rootRef.current.rotation.y, targetRotY, 6, delta);
    }
  });

  return (
    <group
      ref={rootRef}
      {...props}
      rotation={rotation}
      position={[0, dynamicPosY, 0]}
      scale={dynamicScale}
      dispose={null}
    >
      {/* 1. LID (Nắp máy tính) */}
      <group ref={lidRef} position={[0, 0.1, -1.012]} rotation={[-1.925, 0, 0]}>
        <mesh geometry={nodes.Object_17.geometry} material={materials['Material.003']} />
        <mesh geometry={nodes.Object_18.geometry} material={materials['Material.007']} />
        <mesh geometry={nodes.Object_19.geometry} material={materials['Material.006']} />
        <mesh geometry={nodes.Object_20.geometry} material={materials['Material.005']} />

        {/* Physical LCD Display Mesh (Object_21 / Material.008) — Self-Lit OLED (Zero Glare on Scroll/Tilt!) */}
        <mesh geometry={nodes.Object_21.geometry}>
          {screenTexture ? (
            <meshBasicMaterial
              map={screenTexture}
              side={THREE.DoubleSide}
              toneMapped={false}
            />
          ) : (
            <meshBasicMaterial color="#040712" side={THREE.DoubleSide} />
          )}
        </mesh>

        {/* Lid Accent / Logo */}
        <mesh
          geometry={nodes.Object_23.geometry}
          material={materials['Material.017']}
          position={[-0.033, 0.616, 1.019]}
          rotation={[-Math.PI, 0, -Math.PI]}
          scale={[32.945, 32.945, 33.488]}
        />
      </group>

      {/* 2. BASE (Bàn phím & Thân máy) */}
      <mesh geometry={nodes.Object_4.geometry} material={materials['Material.003']} />
      <mesh geometry={nodes.Object_5.geometry} material={materials['Material.013']} />
      <mesh geometry={nodes.Object_6.geometry} material={materials['Material.016']} />
      <mesh geometry={nodes.Object_7.geometry} material={materials['Material.004']} />
      <mesh geometry={nodes.Object_8.geometry} material={materials['Material.002']} />
      <mesh geometry={nodes.Object_9.geometry} material={materials['Material.002']} />
      <mesh geometry={nodes.Object_10.geometry} material={materials['Material.002']} />
      <mesh geometry={nodes.Object_11.geometry} material={materials['Material.002']} />
      <mesh geometry={nodes.Object_12.geometry} material={materials['Material.009']} />
      <mesh geometry={nodes.Object_13.geometry} material={materials['Material.009']} />
      <mesh
        geometry={nodes.Object_15.geometry}
        material={materials['Material.011']}
        position={[-1.454, 0.086, -0.566]}
      />
      <mesh geometry={nodes.Object_25.geometry} material={materials['Material.003']} />
      <mesh geometry={nodes.Object_26.geometry} material={materials['Material.014']} />
      <mesh
        geometry={nodes.Object_28.geometry}
        material={materials['Material.010']}
        position={[-1.485, 0.086, -0.761]}
        rotation={[Math.PI, 0, Math.PI / 2]}
        scale={[-0.005, 0.005, 0.005]}
      />
    </group>
  );
}

useGLTF.preload('/assets/models/macbook.glb');
