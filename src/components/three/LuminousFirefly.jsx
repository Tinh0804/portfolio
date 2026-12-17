import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { motionStore } from '../../motion/motionStore';

const _targetPos = new THREE.Vector3();
const _worldPos = new THREE.Vector3();
const _projPos = new THREE.Vector3();

const TRAIL_COUNT = 18;
const TRAIL_PALETTE = ['#fbbf24', '#38bdf8', '#f472b6', '#34d399', '#a78bfa', '#fde047'];

function createOrganicWingGeometry(length, width) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(
    length * 0.18,
    width * 0.82,
    length * 0.72,
    width * 0.96,
    length,
    width * 0.22
  );
  shape.bezierCurveTo(
    length * 0.94,
    -width * 0.44,
    length * 0.36,
    -width * 0.52,
    0,
    0
  );
  return new THREE.ShapeGeometry(shape, 28);
}

function createCurvedAntenna(side) {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(side * 0.05, 0.08, 0.24),
    new THREE.Vector3(side * 0.11, 0.18, 0.34),
    new THREE.Vector3(side * 0.19, 0.16, 0.42),
  ]);
  return new THREE.TubeGeometry(curve, 16, 0.009, 8, false);
}

export default function LuminousFirefly({ theme, droneGroupRef }) {
  const { viewport, camera } = useThree();
  const rootRef = useRef();
  const bodyTiltRef = useRef();
  const spinWrapRef = useRef();
  const wingFLRef = useRef();
  const wingFRRef = useRef();
  const wingBLRef = useRef();
  const wingBRRef = useRef();
  const tailGlowMatRef = useRef();
  const tailHaloRef = useRef();
  const pulseRingRef = useRef();
  const pulseMatRef = useRef();

  const smoothPos = useRef(new THREE.Vector3(2.8, 1.24, 0.14));
  const prevPos = useRef(new THREE.Vector3(2.8, 1.24, 0.14));
  const lastPulseAt = useRef(0);
  const pulseProgress = useRef(1);

  const trailMeshesRef = useRef([]);
  const trailStatesRef = useRef(
    Array.from({ length: TRAIL_COUNT }, (_, i) => ({
      pos: new THREE.Vector3(2.8, 1.24, 0.14),
      vel: new THREE.Vector3(0, -0.15, 0),
      age: (i / TRAIL_COUNT) * 1.3,
      maxAge: 1.0 + (i % 4) * 0.24,
    }))
  );

  const isDark = theme === 'dark';
  const isNarrow = viewport.width < 5.4;

  const geometries = useMemo(() => {
    const foreWing = createOrganicWingGeometry(0.66, 0.31);
    const hindWing = createOrganicWingGeometry(0.45, 0.22);
    const antLeft = createCurvedAntenna(-1);
    const antRight = createCurvedAntenna(1);
    return { foreWing, hindWing, antLeft, antRight };
  }, []);

  useEffect(() => {
    return () => {
      geometries.foreWing.dispose();
      geometries.hindWing.dispose();
      geometries.antLeft.dispose();
      geometries.antRight.dispose();
    };
  }, [geometries]);

  const sectionAnchors = useMemo(() => {
    if (isNarrow) {
      const mx = Math.min(0.46, viewport.width * 0.25);
      const my = Math.min(1.38, viewport.height * 0.35);
      const mobileAnchor = [mx, my, 0.15];
      return {
        home: mobileAnchor,
        about: mobileAnchor,
        journey: mobileAnchor,
        skills: mobileAnchor,
        projects: mobileAnchor,
        contact: mobileAnchor,
      };
    }

    const rx = Math.min(2.96, viewport.width * 0.472);
    return {
      home: [rx, 1.24, 0.14],            // Top-Right
      about: [-rx, 1.56, 0.16],          // Upper-Left (clear above About badge)
      'about-pillars': [rx, 0.96, 0.16], // Switches to Right when viewing 3 Pillars
      journey: [rx, 0.92, 0.16],         // Right margin gliding down
      skills: [-rx, 1.28, 0.16],         // Switches to Left above 3 macOS Folders
      projects: [rx, 0.96, 0.16],        // Switches to Right above Featured Projects
      contact: [-rx, -0.56, 0.18],       // Switches to Left beside Contact form
    };
  }, [isNarrow, viewport.width, viewport.height]);

  const setRootRef = (el) => {
    rootRef.current = el;
    if (droneGroupRef) droneGroupRef.current = el;
  };

  useFrame(({ clock }, rawDelta) => {
    if (!rootRef.current || !bodyTiltRef.current || !spinWrapRef.current) return;

    const delta = Math.min(rawDelta, 0.05);
    const t = clock.getElapsedTime();

    if (motionStore.dronePulseAt !== lastPulseAt.current) {
      lastPulseAt.current = motionStore.dronePulseAt;
      pulseProgress.current = 0;
    }
    if (pulseProgress.current < 1) {
      pulseProgress.current = Math.min(1, pulseProgress.current + delta * 1.45);
    }

    const secKey = motionStore.activeSection || 'home';
    const regionId = motionStore.activeBeamTarget?.active ? motionStore.activeBeamTarget.id : null;
    const anchor =
      (!isNarrow && regionId && sectionAnchors[regionId]) ||
      sectionAnchors[secKey] ||
      sectionAnchors.home;
    const secProg = motionStore.sectionProgress?.[secKey] || 0;
    const verticalGlide = !isNarrow && secKey === 'journey' ? -secProg * 1.42 : 0;

    // Soft organic figure-8 bee hover
    const hoverX = Math.sin(t * 1.45) * (isNarrow ? 0.03 : 0.075);
    const hoverY = Math.sin(t * 2.9) * (isNarrow ? 0.035 : 0.068);
    const swayX = motionStore.mouse.x * (isNarrow ? 0.025 : 0.08);
    const swayY = motionStore.mouse.y * (isNarrow ? 0.025 : 0.07);

    _targetPos.set(
      anchor[0] + hoverX + swayX,
      anchor[1] + verticalGlide + hoverY + swayY,
      anchor[2]
    );

    prevPos.current.copy(smoothPos.current);
    smoothPos.current.x = THREE.MathUtils.damp(smoothPos.current.x, _targetPos.x, 8.2, delta);
    smoothPos.current.y = THREE.MathUtils.damp(smoothPos.current.y, _targetPos.y, 8.2, delta);
    smoothPos.current.z = THREE.MathUtils.damp(smoothPos.current.z, _targetPos.z, 8.2, delta);

    rootRef.current.position.copy(smoothPos.current);

    rootRef.current.getWorldPosition(_worldPos);
    _projPos.copy(_worldPos).project(camera);
    motionStore.droneScreenPos.x = THREE.MathUtils.clamp((_projPos.x + 1) * 0.5, 0.04, 0.96);
    motionStore.droneScreenPos.y = THREE.MathUtils.clamp((1 - _projPos.y) * 0.5, 0.05, 0.95);

    const vx = (smoothPos.current.x - prevPos.current.x) / Math.max(delta, 0.001);
    const vy = (smoothPos.current.y - prevPos.current.y) / Math.max(delta, 0.001);
    const speed = Math.min(8, Math.hypot(vx, vy));

    const baseScale = isNarrow ? 0.34 : 0.6;
    const pulseBump = pulseProgress.current < 1 ? Math.sin(pulseProgress.current * Math.PI) * 0.09 : 0;
    rootRef.current.scale.setScalar(baseScale + pulseBump);

    const sideSign = smoothPos.current.x >= 0 ? -1 : 1;
    const targetYaw = sideSign * 0.65 + THREE.MathUtils.clamp(vx * 0.14, -0.5, 0.5);
    const targetPitch = 0.2 + THREE.MathUtils.clamp(-vy * 0.12, -0.35, 0.35);
    const targetRoll = THREE.MathUtils.clamp(-vx * 0.12, -0.36, 0.36) + Math.sin(t * 2.1) * 0.05;

    bodyTiltRef.current.rotation.y = THREE.MathUtils.damp(bodyTiltRef.current.rotation.y, targetYaw, 6, delta);
    bodyTiltRef.current.rotation.x = THREE.MathUtils.damp(bodyTiltRef.current.rotation.x, targetPitch, 6, delta);
    bodyTiltRef.current.rotation.z = THREE.MathUtils.damp(bodyTiltRef.current.rotation.z, targetRoll, 6, delta);

    const spinEase =
      pulseProgress.current < 1 ? Math.sin(pulseProgress.current * Math.PI * 0.5) * Math.PI * 2 : 0;
    spinWrapRef.current.rotation.y = spinEase;

    // Rapid natural honeybee/firefly wing flutter
    const flapFreq = 22 + speed * 4.5;
    const foreAngle = Math.sin(t * flapFreq) * 0.68 + 0.2;
    const hindAngle = Math.sin(t * flapFreq - 0.6) * 0.52 + 0.12;

    if (wingFLRef.current && wingFRRef.current) {
      wingFLRef.current.rotation.z = foreAngle;
      wingFRRef.current.rotation.z = -foreAngle;
    }
    if (wingBLRef.current && wingBRRef.current) {
      wingBLRef.current.rotation.z = hindAngle;
      wingBRRef.current.rotation.z = -hindAngle;
    }

    // Warm Golden-Yellow Glowing Tail Pulse (dims softly if user clicks Bee to switch light OFF in Dark Mode)
    const lightOn = !isDark || motionStore.beeLightEnabled;
    const breathe = 0.88 + Math.sin(t * 3.2) * 0.12;
    const pulseBoost = pulseProgress.current < 1 ? Math.sin(pulseProgress.current * Math.PI) * 1.8 : 0;
    if (tailGlowMatRef.current) {
      const baseIntensity = isDark ? (lightOn ? 3.1 : 0.45) : 1.45;
      tailGlowMatRef.current.emissiveIntensity = baseIntensity * breathe + pulseBoost;
    }
    if (tailHaloRef.current) {
      tailHaloRef.current.visible = lightOn;
      const auraScale = (isDark ? 1.24 : 0.85) * (0.94 + Math.sin(t * 2.8) * 0.08);
      tailHaloRef.current.scale.setScalar(auraScale);
    }

    if (pulseRingRef.current && pulseMatRef.current) {
      if (pulseProgress.current < 1) {
        pulseRingRef.current.visible = true;
        const ps = 0.4 + pulseProgress.current * 1.9;
        pulseRingRef.current.scale.setScalar(ps);
        pulseMatRef.current.opacity = (1 - pulseProgress.current) * 0.75;
      } else {
        pulseRingRef.current.visible = false;
      }
    }

    // Colorful Falling Pollen / Stardust Trail (Multi-color on BOTH Dark & Light Mode with gentle downward drift)
    const states = trailStatesRef.current;
    for (let i = 0; i < TRAIL_COUNT; i++) {
      const s = states[i];
      s.age += delta;
      if (s.age >= s.maxAge) {
        s.age = 0;
        s.pos.set(
          smoothPos.current.x + Math.sin(t * 10 + i * 2.3) * 0.09,
          smoothPos.current.y - 0.08 + Math.cos(t * 8 + i * 1.9) * 0.05,
          smoothPos.current.z - 0.05
        );
        s.vel.set(
          -vx * 0.07 + Math.sin(i * 3.7 + t) * 0.16,
          -0.22 - (i % 3) * 0.08, // gentle falling gravity drift
          Math.sin(i * 2.1) * 0.05
        );
      } else {
        s.pos.x += s.vel.x * delta;
        s.pos.y += s.vel.y * delta;
        s.pos.z += s.vel.z * delta;
        s.vel.y -= 0.18 * delta; // soft gravity acceleration
      }

      const mesh = trailMeshesRef.current[i];
      if (mesh) {
        const life = s.age / s.maxAge;
        const size = Math.sin(life * Math.PI) * (isNarrow ? 0.022 : 0.036);
        mesh.position.copy(s.pos);
        mesh.scale.setScalar(Math.max(0.0001, size));
      }
    }
  });

  return (
    <>
      {/* Colorful Falling Pollen / Fairy-Dust Particles (Multi-color on BOTH Dark & Light Mode!) */}
      {Array.from({ length: TRAIL_COUNT }, (_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            trailMeshesRef.current[i] = el;
          }}
        >
          <sphereGeometry args={[1, 10, 10]} />
          <meshBasicMaterial
            color={TRAIL_PALETTE[i % TRAIL_PALETTE.length]}
            transparent
            opacity={isDark ? 0.92 : 0.78}
            toneMapped={false}
          />
        </mesh>
      ))}

      <group ref={setRootRef}>
        <group ref={bodyTiltRef}>
          <group ref={spinWrapRef}>
            {/* 1. Soft Velvety Head (Warm Dark Espresso — Organic, Non-Robotic) */}
            <mesh position={[0, 0.04, 0.23]} scale={[1.05, 0.98, 0.96]}>
              <sphereGeometry args={[0.13, 32, 32]} />
              <meshPhysicalMaterial
                color="#2d1c10"
                roughness={0.72}
                metalness={0.0}
                sheen={1}
                sheenRoughness={0.65}
                sheenColor="#fbbf24"
              />
            </mesh>

            {/* Cute Expressive Glossy Eyes with White Catchlights */}
            <mesh position={[-0.072, 0.065, 0.32]}>
              <sphereGeometry args={[0.042, 20, 20]} />
              <meshPhysicalMaterial color="#0b0908" roughness={0.04} clearcoat={1} />
            </mesh>
            <mesh position={[-0.085, 0.082, 0.356]}>
              <sphereGeometry args={[0.013, 12, 12]} />
              <meshBasicMaterial color="#ffffff" toneMapped={false} />
            </mesh>
            <mesh position={[0.072, 0.065, 0.32]}>
              <sphereGeometry args={[0.042, 20, 20]} />
              <meshPhysicalMaterial color="#0b0908" roughness={0.04} clearcoat={1} />
            </mesh>
            <mesh position={[0.085, 0.082, 0.356]}>
              <sphereGeometry args={[0.013, 12, 12]} />
              <meshBasicMaterial color="#ffffff" toneMapped={false} />
            </mesh>

            {/* Rosy Subtle Cheeks */}
            <mesh position={[-0.095, 0.025, 0.305]}>
              <sphereGeometry args={[0.022, 12, 12]} />
              <meshBasicMaterial color="#fb923c" transparent opacity={0.45} />
            </mesh>
            <mesh position={[0.095, 0.025, 0.305]}>
              <sphereGeometry args={[0.022, 12, 12]} />
              <meshBasicMaterial color="#fb923c" transparent opacity={0.45} />
            </mesh>

            {/* Soft Curved Organic Antennae */}
            <mesh geometry={geometries.antLeft}>
              <meshStandardMaterial color="#3b2313" roughness={0.65} metalness={0.05} />
            </mesh>
            <mesh geometry={geometries.antRight}>
              <meshStandardMaterial color="#3b2313" roughness={0.65} metalness={0.05} />
            </mesh>
            <mesh position={[-0.19, 0.16, 0.42]}>
              <sphereGeometry args={[0.02, 12, 12]} />
              <meshBasicMaterial color="#fde047" toneMapped={false} />
            </mesh>
            <mesh position={[0.19, 0.16, 0.42]}>
              <sphereGeometry args={[0.02, 12, 12]} />
              <meshBasicMaterial color="#fde047" toneMapped={false} />
            </mesh>

            {/* 2. Plump Fuzzy Golden-Honey Thorax (Velvet Sheen, Zero Metal) */}
            <mesh position={[0, 0.02, 0.05]} scale={[1.08, 1.0, 1.15]}>
              <sphereGeometry args={[0.155, 32, 32]} />
              <meshPhysicalMaterial
                color="#f59e0b"
                roughness={0.78}
                metalness={0.0}
                sheen={1}
                sheenRoughness={0.6}
                sheenColor="#fef08a"
              />
            </mesh>

            {/* 3. Plump Organic Segmented Bee Abdomen with Luminous Golden-Yellow Tail */}
            <group position={[0, -0.03, -0.22]} rotation={[0.18, 0, 0]}>
              {/* Main Honey-Gold Abdomen */}
              <mesh scale={[1.04, 0.96, 1.38]}>
                <sphereGeometry args={[0.175, 36, 36]} />
                <meshPhysicalMaterial
                  color="#fbbf24"
                  roughness={0.68}
                  metalness={0.0}
                  sheen={0.9}
                  sheenColor="#fef9c3"
                />
              </mesh>

              {/* Soft Velvet Espresso Stripes Hugging the Abdomen */}
              <mesh position={[0, 0, 0.085]} scale={[1.04, 0.96, 0.9]}>
                <torusGeometry args={[0.158, 0.024, 16, 36]} />
                <meshPhysicalMaterial color="#2d1c10" roughness={0.76} sheen={0.6} sheenColor="#78350f" />
              </mesh>
              <mesh position={[0, 0, -0.02]} scale={[1.04, 0.96, 0.9]}>
                <torusGeometry args={[0.17, 0.026, 16, 36]} />
                <meshPhysicalMaterial color="#2d1c10" roughness={0.76} sheen={0.6} sheenColor="#78350f" />
              </mesh>

              {/* Warm Luminous Golden-Yellow Glowing Tail Tip (Bioluminescent Honey Lantern!) */}
              <mesh position={[0, -0.005, -0.14]} scale={[0.92, 0.86, 1.12]}>
                <sphereGeometry args={[0.145, 28, 28]} />
                <meshStandardMaterial
                  ref={tailGlowMatRef}
                  color="#fef08a"
                  emissive="#facc15"
                  emissiveIntensity={isDark ? 3.1 : 1.45}
                  roughness={0.22}
                  toneMapped={false}
                />
              </mesh>

              {/* Soft Warm Golden Halo Around Glowing Tail */}
              <mesh ref={tailHaloRef} position={[0, -0.005, -0.15]} scale={[1.24, 1.18, 1.42]}>
                <sphereGeometry args={[0.22, 24, 24]} />
                <meshBasicMaterial
                  color="#fde047"
                  transparent
                  opacity={isDark ? 0.36 : 0.18}
                  depthWrite={false}
                  blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
                />
              </mesh>
            </group>

            {/* 4. Four Soft Gossamer Translucent Organic Wings */}
            <group ref={wingFLRef} position={[-0.08, 0.13, 0.06]} rotation={[0.22, -0.25, 0]}>
              <mesh geometry={geometries.foreWing} rotation={[-Math.PI / 2, 0, Math.PI]}>
                <meshPhysicalMaterial
                  color="#fffdf5"
                  emissive="#fef3c7"
                  emissiveIntensity={isDark ? 0.25 : 0.1}
                  roughness={0.14}
                  metalness={0.0}
                  iridescence={0.85}
                  iridescenceIOR={1.32}
                  transparent
                  opacity={isDark ? 0.52 : 0.62}
                  side={THREE.DoubleSide}
                  depthWrite={false}
                />
              </mesh>
            </group>

            <group ref={wingFRRef} position={[0.08, 0.13, 0.06]} rotation={[0.22, 0.25, 0]}>
              <mesh geometry={geometries.foreWing} rotation={[-Math.PI / 2, 0, 0]}>
                <meshPhysicalMaterial
                  color="#fffdf5"
                  emissive="#fef3c7"
                  emissiveIntensity={isDark ? 0.25 : 0.1}
                  roughness={0.14}
                  metalness={0.0}
                  iridescence={0.85}
                  iridescenceIOR={1.32}
                  transparent
                  opacity={isDark ? 0.52 : 0.62}
                  side={THREE.DoubleSide}
                  depthWrite={false}
                />
              </mesh>
            </group>

            <group ref={wingBLRef} position={[-0.07, 0.11, -0.05]} rotation={[0.28, -0.6, 0]}>
              <mesh geometry={geometries.hindWing} rotation={[-Math.PI / 2, 0, Math.PI]}>
                <meshPhysicalMaterial
                  color="#fef9c3"
                  emissive="#fde68a"
                  emissiveIntensity={isDark ? 0.18 : 0.08}
                  roughness={0.16}
                  iridescence={0.7}
                  transparent
                  opacity={isDark ? 0.42 : 0.5}
                  side={THREE.DoubleSide}
                  depthWrite={false}
                />
              </mesh>
            </group>

            <group ref={wingBRRef} position={[0.07, 0.11, -0.05]} rotation={[0.28, 0.6, 0]}>
              <mesh geometry={geometries.hindWing} rotation={[-Math.PI / 2, 0, 0]}>
                <meshPhysicalMaterial
                  color="#fef9c3"
                  emissive="#fde68a"
                  emissiveIntensity={isDark ? 0.18 : 0.08}
                  roughness={0.16}
                  iridescence={0.7}
                  transparent
                  opacity={isDark ? 0.42 : 0.5}
                  side={THREE.DoubleSide}
                  depthWrite={false}
                />
              </mesh>
            </group>

            {/* Click Sparkle Pulse Ring */}
            <mesh ref={pulseRingRef} visible={false} rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.38, 0.44, 48]} />
              <meshBasicMaterial
                ref={pulseMatRef}
                color="#fde047"
                transparent
                opacity={0}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          </group>
        </group>
      </group>
    </>
  );
}
