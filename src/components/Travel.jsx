import React, { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows, Environment, Sparkles, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100, damping: 20 } }
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80, damping: 20 } }
};

// ——— Scene 1: Mountain landscape for "Nature Escapes" ———
function MountainScene() {
  const groupRef = useRef();
  const scanRef = useRef();
  const pulseRef = useRef(0);

  useFrame((state, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.15;
    if (scanRef.current) {
      scanRef.current.rotation.z -= delta * 0.3;
      pulseRef.current += delta;
      const p = 1 + Math.sin(pulseRef.current * 1.5) * 0.04;
      scanRef.current.scale.set(p, p, p);
    }
  });

  const trees = useMemo(() => [
    { pos: [-1.8, -1.6, 0.6], s: 0.9 },
    { pos: [1.5, -1.5, 1.0], s: 1.0 },
    { pos: [-0.6, -1.65, 1.5], s: 0.75 },
    { pos: [2.0, -1.55, -0.3], s: 0.85 },
  ], []);

  return (
    <group>
      <group ref={groupRef}>
        {/* Dark platform base */}
        <mesh position={[0, -2.1, 0]}>
          <cylinderGeometry args={[3.2, 3.5, 0.2, 64]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, -2.0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.9, 3.0, 64]} />
          <meshBasicMaterial color="#22c55e" transparent opacity={0.5} />
        </mesh>

        {/* Ground plane */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.0, 0]}>
          <circleGeometry args={[3.0, 64]} />
          <meshStandardMaterial color="#1a3a2a" roughness={0.95} />
        </mesh>

        {/* Main peak */}
        <mesh position={[0, 0.0, 0]}>
          <coneGeometry args={[1.5, 3.5, 6]} />
          <meshStandardMaterial color="#374151" roughness={0.9} metalness={0.1} />
        </mesh>
        <mesh position={[0, 1.4, 0]}>
          <coneGeometry args={[0.45, 0.8, 6]} />
          <meshPhysicalMaterial color="#e2e8f0" roughness={0.4} clearcoat={0.6} />
        </mesh>

        {/* Side peak left */}
        <mesh position={[-1.6, -0.6, -0.5]}>
          <coneGeometry args={[1.1, 2.5, 6]} />
          <meshStandardMaterial color="#4b5563" roughness={0.85} metalness={0.1} />
        </mesh>
        <mesh position={[-1.6, 0.55, -0.5]}>
          <coneGeometry args={[0.35, 0.6, 6]} />
          <meshPhysicalMaterial color="#f1f5f9" roughness={0.35} clearcoat={0.5} />
        </mesh>

        {/* Side peak right */}
        <mesh position={[1.4, -0.8, -0.8]}>
          <coneGeometry args={[1.0, 2.2, 6]} />
          <meshStandardMaterial color="#374151" roughness={0.88} />
        </mesh>
        <mesh position={[1.4, 0.25, -0.8]}>
          <coneGeometry args={[0.3, 0.55, 6]} />
          <meshPhysicalMaterial color="#e2e8f0" roughness={0.4} clearcoat={0.5} />
        </mesh>

        {/* Rear peak */}
        <mesh position={[0.5, -0.4, -1.5]}>
          <coneGeometry args={[1.2, 2.8, 6]} />
          <meshStandardMaterial color="#4b5563" roughness={0.9} />
        </mesh>
        <mesh position={[0.5, 0.9, -1.5]}>
          <coneGeometry args={[0.38, 0.65, 6]} />
          <meshPhysicalMaterial color="#f1f5f9" roughness={0.35} clearcoat={0.6} />
        </mesh>

        {/* Small front peak */}
        <mesh position={[-0.8, -1.1, 1.0]}>
          <coneGeometry args={[0.8, 1.6, 6]} />
          <meshStandardMaterial color="#374151" roughness={0.85} />
        </mesh>
        <mesh position={[-0.8, -0.35, 1.0]}>
          <coneGeometry args={[0.25, 0.4, 6]} />
          <meshPhysicalMaterial color="#e2e8f0" roughness={0.4} clearcoat={0.5} />
        </mesh>

        {/* Pine trees */}
        {trees.map((t, i) => (
          <group key={i} position={t.pos} scale={t.s}>
            <mesh position={[0, 0.15, 0]}>
              <cylinderGeometry args={[0.06, 0.06, 0.3, 8]} />
              <meshStandardMaterial color="#5c3d2e" roughness={0.9} />
            </mesh>
            <mesh position={[0, 0.55, 0]}>
              <coneGeometry args={[0.3, 0.8, 8]} />
              <meshStandardMaterial color="#166534" roughness={0.8} />
            </mesh>
            <mesh position={[0, 0.8, 0]}>
              <coneGeometry args={[0.22, 0.55, 8]} />
              <meshStandardMaterial color="#15803d" roughness={0.75} />
            </mesh>
          </group>
        ))}

        {/* Sunrise sphere */}
        <mesh position={[0, 0.5, -2.5]}>
          <sphereGeometry args={[0.8, 32, 32]} />
          <meshBasicMaterial color="#f97316" transparent opacity={0.7} />
        </mesh>
        <mesh position={[0, 0.5, -2.5]}>
          <sphereGeometry args={[1.1, 32, 32]} />
          <meshBasicMaterial color="#fb923c" transparent opacity={0.15} />
        </mesh>
      </group>

      {/* Mist sparkles near ground */}
      <Sparkles count={20} scale={[6, 1.5, 6]} size={3} speed={0.3} opacity={0.3} color="#a7f3d0" position={[0, -1.5, 0]} />

      {/* Scan rings */}
      <group ref={scanRef}>
        <mesh>
          <torusGeometry args={[3.5, 0.012, 8, 64]} />
          <meshBasicMaterial color="#22c55e" transparent opacity={0.25} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 5]}>
          <torusGeometry args={[3.8, 0.008, 8, 64]} />
          <meshBasicMaterial color="#10b981" transparent opacity={0.12} />
        </mesh>
      </group>

      <pointLight position={[0, 2, -3]} color="#f97316" intensity={3} distance={12} />
      <pointLight position={[-3, 1, 2]} color="#22c55e" intensity={1.5} distance={10} />
      <pointLight position={[2, -1, 3]} color="#10b981" intensity={0.8} distance={8} />
    </group>
  );
}

// ——— Scene 2: City skyline at night for "City Explorer" ———
function CityScapeScene() {
  const groupRef = useRef();
  const scanRef = useRef();
  const pulseRef = useRef(0);

  const buildings = useMemo(() => [
    { pos: [0, 0, 0], w: 0.6, h: 3.5, d: 0.6 },
    { pos: [-0.9, -0.4, 0.3], w: 0.5, h: 2.7, d: 0.5 },
    { pos: [0.8, -0.6, -0.2], w: 0.7, h: 2.3, d: 0.5 },
    { pos: [-0.3, -0.9, -0.8], w: 0.4, h: 1.7, d: 0.5 },
    { pos: [1.5, -0.5, 0.5], w: 0.5, h: 2.5, d: 0.4 },
    { pos: [-1.6, -0.7, -0.4], w: 0.45, h: 2.1, d: 0.55 },
    { pos: [0.4, -0.3, 0.9], w: 0.55, h: 2.9, d: 0.45 },
    { pos: [-0.5, -1.1, 0.9], w: 0.35, h: 1.3, d: 0.4 },
    { pos: [1.1, -0.85, -0.8], w: 0.4, h: 1.5, d: 0.5 },
    { pos: [-1.2, -0.25, -1.0], w: 0.5, h: 3.0, d: 0.5 },
    { pos: [0.2, -0.7, -1.3], w: 0.6, h: 2.1, d: 0.4 },
    { pos: [1.8, -1.0, -0.1], w: 0.35, h: 1.5, d: 0.35 },
    { pos: [-1.8, -1.1, 0.7], w: 0.3, h: 1.2, d: 0.4 },
    { pos: [0.7, -0.1, -0.9], w: 0.45, h: 3.3, d: 0.45 },
    { pos: [-0.7, -0.5, 1.4], w: 0.4, h: 2.5, d: 0.35 },
  ], []);

  const windows = useMemo(() => {
    const wins = [];
    buildings.forEach((b, bi) => {
      const count = Math.floor(b.h * 1.5);
      for (let j = 0; j < count; j++) {
        if (Math.random() > 0.4) continue;
        const face = Math.floor(Math.random() * 4);
        const yOff = -b.h / 2 + 0.3 + j * 0.5;
        const xOff = (Math.random() - 0.5) * (b.w * 0.5);
        let wx, wy, wz;
        if (face === 0) { wx = b.pos[0] + b.w / 2 + 0.01; wy = b.pos[1] + b.h / 2 + yOff; wz = b.pos[2] + xOff; }
        else if (face === 1) { wx = b.pos[0] - b.w / 2 - 0.01; wy = b.pos[1] + b.h / 2 + yOff; wz = b.pos[2] + xOff; }
        else if (face === 2) { wx = b.pos[0] + xOff; wy = b.pos[1] + b.h / 2 + yOff; wz = b.pos[2] + b.d / 2 + 0.01; }
        else { wx = b.pos[0] + xOff; wy = b.pos[1] + b.h / 2 + yOff; wz = b.pos[2] - b.d / 2 - 0.01; }
        wins.push({ pos: [wx, wy, wz], color: Math.random() > 0.5 ? '#fbbf24' : '#fde68a', bi });
      }
    });
    return wins;
  }, [buildings]);

  useFrame((state, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.2;
    if (scanRef.current) {
      scanRef.current.rotation.z -= delta * 0.4;
      pulseRef.current += delta;
      const p = 1 + Math.sin(pulseRef.current * 2) * 0.04;
      scanRef.current.scale.set(p, p, p);
    }
  });

  return (
    <group>
      <group ref={groupRef}>
        {/* Dark platform */}
        <mesh position={[0, -2.1, 0]}>
          <cylinderGeometry args={[3.0, 3.3, 0.2, 64]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, -2.0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.7, 2.8, 64]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.5} />
        </mesh>

        {/* Ground */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.0, 0]}>
          <circleGeometry args={[2.8, 64]} />
          <meshStandardMaterial color="#0f172a" roughness={0.9} metalness={0.3} />
        </mesh>

        {/* Buildings */}
        {buildings.map((b, i) => (
          <mesh key={i} position={[b.pos[0], b.pos[1] + b.h / 2 - 2.0, b.pos[2]]}>
            <boxGeometry args={[b.w, b.h, b.d]} />
            <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.4} />
          </mesh>
        ))}

        {/* Antenna on tallest building (index 0) */}
        <mesh position={[0, 1.75, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.5, 8]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.8} />
        </mesh>
        <mesh position={[0, 2.05, 0]}>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <pointLight position={[0, 2.05, 0]} color="#ffffff" intensity={0.5} distance={3} />

        {/* Neon accent on a building side */}
        <mesh position={[0.31, 0.3, 0]}>
          <boxGeometry args={[0.02, 1.8, 0.02]} />
          <meshBasicMaterial color="#3b82f6" />
        </mesh>
        <mesh position={[-0.31, 0.1, 0]}>
          <boxGeometry args={[0.02, 1.4, 0.02]} />
          <meshBasicMaterial color="#8b5cf6" />
        </mesh>

        {/* Glowing windows */}
        {windows.map((w, i) => (
          <mesh key={i} position={w.pos}>
            <boxGeometry args={[0.04, 0.04, 0.01]} />
            <meshBasicMaterial color={w.color} />
          </mesh>
        ))}
      </group>

      <Sparkles count={30} scale={[7, 5, 7]} size={2} speed={0.5} opacity={0.3} color="#e2e8f0" />

      {/* Radar scan rings */}
      <group ref={scanRef}>
        <mesh>
          <torusGeometry args={[3.3, 0.012, 8, 64]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.3} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 3]}>
          <torusGeometry args={[3.6, 0.008, 8, 64]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.15} />
        </mesh>
        <mesh rotation={[0, 0, -Math.PI / 6]}>
          <torusGeometry args={[3.9, 0.006, 8, 64]} />
          <meshBasicMaterial color="#60a5fa" transparent opacity={0.08} />
        </mesh>
      </group>

      <pointLight position={[-4, 3, 2]} color="#3b82f6" intensity={2.5} distance={14} />
      <pointLight position={[3, 2, -3]} color="#8b5cf6" intensity={1.5} distance={10} />
      <pointLight position={[0, 0, 4]} color="#fbbf24" intensity={0.8} distance={8} />
    </group>
  );
}

// ——— Scene 3: Steaming bowl with chopsticks for "Food First Strategy" ———
function FoodBowlScene() {
  const groupRef = useRef();
  const scanRef = useRef();
  const pulseRef = useRef(0);

  const foodBits = useMemo(() => [
    { pos: [0, 0.15, 0], color: '#22c55e', r: 0.18 },
    { pos: [-0.4, 0.1, 0.3], color: '#f97316', r: 0.15 },
    { pos: [0.35, 0.05, -0.2], color: '#fde68a', r: 0.16 },
    { pos: [-0.2, 0.2, -0.4], color: '#ef4444', r: 0.12 },
    { pos: [0.15, 0.12, 0.45], color: '#22c55e', r: 0.14 },
    { pos: [-0.5, 0.08, -0.1], color: '#fbbf24', r: 0.13 },
    { pos: [0.45, 0.18, 0.15], color: '#f97316', r: 0.11 },
  ], []);

  useFrame((state, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.25;
    if (scanRef.current) {
      scanRef.current.rotation.z -= delta * 0.3;
      pulseRef.current += delta;
      const p = 1 + Math.sin(pulseRef.current * 1.8) * 0.05;
      scanRef.current.scale.set(p, p, p);
    }
  });

  return (
    <group>
      <group ref={groupRef}>
        {/* Dark platform */}
        <mesh position={[0, -2.6, 0]}>
          <cylinderGeometry args={[2.8, 3.1, 0.2, 64]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, -2.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.5, 2.6, 64]} />
          <meshBasicMaterial color="#f59e0b" transparent opacity={0.5} />
        </mesh>

        {/* Plate / saucer */}
        <mesh position={[0, -1.8, 0]}>
          <cylinderGeometry args={[2.0, 2.0, 0.1, 48]} />
          <meshPhysicalMaterial color="#f5f0e8" roughness={0.3} clearcoat={1} clearcoatRoughness={0.1} />
        </mesh>

        {/* Bowl - hemisphere (opening faces up) */}
        <mesh position={[0, -1.0, 0]} rotation={[Math.PI, 0, 0]}>
          <sphereGeometry args={[1.4, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshPhysicalMaterial color="#c2410c" roughness={0.4} metalness={0.1} clearcoat={0.8} clearcoatRoughness={0.15} side={THREE.DoubleSide} />
        </mesh>
        {/* Inner bowl surface */}
        <mesh position={[0, -1.0, 0]} rotation={[Math.PI, 0, 0]}>
          <sphereGeometry args={[1.32, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshPhysicalMaterial color="#fef3c7" roughness={0.5} clearcoat={0.4} side={THREE.DoubleSide} />
        </mesh>

        {/* Broth surface inside bowl */}
        <mesh position={[0, -0.95, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.25, 32]} />
          <meshPhysicalMaterial color="#92400e" roughness={0.2} metalness={0.1} clearcoat={1} transparent opacity={0.85} />
        </mesh>

        {/* Noodle swirl */}
        <mesh position={[0, -0.7, 0]}>
          <torusKnotGeometry args={[0.5, 0.07, 64, 8, 2, 3]} />
          <meshPhysicalMaterial color="#fde68a" roughness={0.5} clearcoat={0.3} />
        </mesh>

        {/* Food bits (small spheres) */}
        {foodBits.map((f, i) => (
          <mesh key={i} position={[f.pos[0], f.pos[1] - 0.85, f.pos[2]]}>
            <sphereGeometry args={[f.r, 12, 12]} />
            <meshStandardMaterial color={f.color} roughness={0.6} />
          </mesh>
        ))}

        {/* Chopstick 1 */}
        <mesh position={[0.4, 0.2, 0.1]} rotation={[0.3, 0, 0.35]}>
          <cylinderGeometry args={[0.03, 0.02, 2.5, 8]} />
          <meshStandardMaterial color="#78350f" roughness={0.7} metalness={0.05} />
        </mesh>
        {/* Chopstick 2 */}
        <mesh position={[0.2, 0.15, 0.15]} rotation={[0.25, 0, 0.5]}>
          <cylinderGeometry args={[0.03, 0.02, 2.5, 8]} />
          <meshStandardMaterial color="#92400e" roughness={0.7} metalness={0.05} />
        </mesh>
      </group>

      {/* Steam sparkles above bowl */}
      <Sparkles count={20} scale={[2, 3, 2]} size={3.5} speed={0.8} opacity={0.4} color="#ffffff" position={[0, 1.0, 0]} />

      {/* Scan rings */}
      <group ref={scanRef}>
        <mesh>
          <torusGeometry args={[3.2, 0.012, 8, 64]} />
          <meshBasicMaterial color="#f59e0b" transparent opacity={0.25} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 4]}>
          <torusGeometry args={[3.5, 0.008, 8, 64]} />
          <meshBasicMaterial color="#fbbf24" transparent opacity={0.12} />
        </mesh>
      </group>

      <pointLight position={[0, 3, 2]} color="#f59e0b" intensity={3} distance={12} />
      <pointLight position={[-3, 1, -2]} color="#fbbf24" intensity={1.5} distance={10} />
      <pointLight position={[2, -1, -3]} color="#ffffff" intensity={1} distance={8} />
    </group>
  );
}

// ——— Scene 4: Infinite road perspective for "Road Trip Person" ———
function RoadScene() {
  const groupRef = useRef();
  const linesRef = useRef();
  const markersRef = useRef();
  const speedLinesRef = useRef();

  const speedLines = useMemo(() =>
    Array.from({ length: 20 }).map(() => ({
      x: (Math.random() - 0.5) * 8,
      y: -0.5 + Math.random() * 3.5,
      z: Math.random() * -18,
      len: 0.5 + Math.random() * 2,
      speed: 6 + Math.random() * 8,
    })), []);

  useFrame((state, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.08;

    if (markersRef.current) {
      markersRef.current.children.forEach((marker) => {
        marker.position.z += delta * 6;
        if (marker.position.z > 5) marker.position.z -= 18;
      });
    }

    if (speedLinesRef.current) {
      speedLinesRef.current.children.forEach((line, i) => {
        line.position.z += delta * speedLines[i].speed;
        if (line.position.z > 6) line.position.z = -12 - Math.random() * 6;
      });
    }
  });

  return (
    <group>
      <group ref={groupRef}>
        {/* Dark platform */}
        <mesh position={[0, -2.3, 0]}>
          <cylinderGeometry args={[3.2, 3.5, 0.2, 64]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, -2.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.9, 3.0, 64]} />
          <meshBasicMaterial color="#ef4444" transparent opacity={0.4} />
        </mesh>

        {/* Road surface */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.19, -4]}>
          <planeGeometry args={[4, 20]} />
          <meshStandardMaterial color="#111827" roughness={0.95} />
        </mesh>

        {/* Edge lines */}
        {[-1.8, 1.8].map((x) => (
          <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, -2.18, -4]}>
            <planeGeometry args={[0.06, 20]} />
            <meshBasicMaterial color="#14b8a6" transparent opacity={0.6} />
          </mesh>
        ))}

        {/* Center lane dashes (animated) */}
        <group ref={markersRef}>
          {Array.from({ length: 12 }).map((_, i) => (
            <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.18, -14 + i * 1.5]}>
              <planeGeometry args={[0.06, 0.5]} />
              <meshBasicMaterial color="#e2e8f0" transparent opacity={0.5} />
            </mesh>
          ))}
        </group>

        {/* Car silhouette */}
        <Float speed={1.5} rotationIntensity={0} floatIntensity={0.15}>
          <group position={[0, -1.6, 1]}>
            <RoundedBox args={[1.6, 0.3, 0.8]} radius={0.08} smoothness={4}>
              <meshPhysicalMaterial color="#ef4444" metalness={0.9} roughness={0.05} clearcoat={1} clearcoatRoughness={0.05} />
            </RoundedBox>
            <RoundedBox args={[0.8, 0.25, 0.7]} radius={0.06} smoothness={4} position={[-0.1, 0.27, 0]}>
              <meshPhysicalMaterial color="#1e293b" metalness={0.8} roughness={0.1} clearcoat={1} />
            </RoundedBox>
            {/* Headlights */}
            <mesh position={[0.82, 0, 0.25]}>
              <sphereGeometry args={[0.04, 8, 8]} />
              <meshBasicMaterial color="#fbbf24" />
            </mesh>
            <mesh position={[0.82, 0, -0.25]}>
              <sphereGeometry args={[0.04, 8, 8]} />
              <meshBasicMaterial color="#fbbf24" />
            </mesh>
            {/* Taillights */}
            <mesh position={[-0.82, 0, 0.25]}>
              <sphereGeometry args={[0.035, 8, 8]} />
              <meshBasicMaterial color="#ef4444" />
            </mesh>
            <mesh position={[-0.82, 0, -0.25]}>
              <sphereGeometry args={[0.035, 8, 8]} />
              <meshBasicMaterial color="#ef4444" />
            </mesh>
          </group>
        </Float>

        {/* Background mountains */}
        <mesh position={[-2.5, -0.5, -10]}>
          <coneGeometry args={[2.5, 4, 6]} />
          <meshStandardMaterial color="#374151" roughness={0.9} />
        </mesh>
        <mesh position={[2.0, -0.8, -11]}>
          <coneGeometry args={[2.0, 3.2, 6]} />
          <meshStandardMaterial color="#4b5563" roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.3, -12]}>
          <coneGeometry args={[3.0, 5, 6]} />
          <meshStandardMaterial color="#374151" roughness={0.9} />
        </mesh>

        {/* Sunset sphere on horizon */}
        <mesh position={[0, 0.5, -13]}>
          <sphereGeometry args={[2.0, 32, 32]} />
          <meshBasicMaterial color="#f97316" transparent opacity={0.5} />
        </mesh>
        <mesh position={[0, 0.5, -13]}>
          <sphereGeometry args={[2.8, 32, 32]} />
          <meshBasicMaterial color="#ef4444" transparent opacity={0.12} />
        </mesh>

        {/* Speed lines (animated) */}
        <group ref={speedLinesRef}>
          {speedLines.map((line, i) => (
            <mesh key={i} position={[line.x, line.y, line.z]}>
              <boxGeometry args={[0.015, 0.015, line.len]} />
              <meshBasicMaterial color={line.y > 1 ? '#ffffff' : '#f97316'} transparent opacity={0.4} />
            </mesh>
          ))}
        </group>
      </group>

      <Sparkles count={15} scale={[8, 4, 8]} size={2} speed={0.4} opacity={0.2} color="#f97316" />

      <pointLight position={[0, 3, -5]} color="#f97316" intensity={3} distance={15} />
      <pointLight position={[-4, 2, 2]} color="#ef4444" intensity={1.5} distance={10} />
      <pointLight position={[3, 1, 3]} color="#fbbf24" intensity={1} distance={8} />
    </group>
  );
}

function FadeScene({ active, children }) {
  const groupRef = useRef();
  const fadeRef = useRef(active ? 1 : 0);

  useFrame((_, delta) => {
    const target = active ? 1 : 0;
    fadeRef.current += (target - fadeRef.current) * delta * 3;
    if (groupRef.current) {
      const s = Math.max(fadeRef.current, 0);
      groupRef.current.scale.setScalar(s);
      groupRef.current.visible = s > 0.02;
    }
  });

  return <group ref={groupRef}>{children}</group>;
}

function TravelShowcaseModel({ activeItem }) {
  return (
    <>
      <FadeScene active={activeItem === 0}><MountainScene /></FadeScene>
      <FadeScene active={activeItem === 1}><CityScapeScene /></FadeScene>
      <FadeScene active={activeItem === 2}><FoodBowlScene /></FadeScene>
      <FadeScene active={activeItem === 3}><RoadScene /></FadeScene>
    </>
  );
}

const travelTraits = [
  { title: "Nature Escapes", desc: "Mountains, fresh air, quiet mornings — the best kind of reset.", icon: "🏔" },
  { title: "City Explorer", desc: "Walking through unfamiliar streets, exploring local markets, observing how people live — that's my kind of sightseeing.", icon: "🌆" },
  { title: "Food First Strategy", desc: "The first thing I search in any new place? \"Best local food near me.\"", icon: "🍜" },
  { title: "Road Trip Person", desc: "Whenever possible, I prefer road trips over flights. The journey matters just as much as the destination.", icon: "🚗" }
];

export default function Travel() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="travel-section w-full relative z-[1] max-w-[1200px] mx-auto flex flex-col gap-24 py-20"
    >
      {/* Intro */}
      <motion.div variants={fadeUp} className="text-center w-full max-w-4xl mx-auto mb-[-2rem]">
        <h2 className="mb-6 text-6xl md:text-7xl font-black font-outfit tracking-tighter drop-shadow-xl text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">Traveller by Heart</h2>
        <p className="text-slate-300 leading-relaxed text-xl mb-4 font-light whitespace-pre-line">
          I love exploring new places — not just to see them,{'\n'}but to experience them.{'\n\n'}
          Different cities.{'\n'}
          Different cultures.{'\n'}
          Different food.{'\n\n'}
          Every place teaches something new.
        </p>
      </motion.div>

      {/* What I Enjoy About Traveling */}
      <div className="flex flex-col md:flex-row items-center gap-12 w-full">
        <div className="w-full md:w-1/2 flex flex-col z-10">
          <h2 className="text-emerald-400 mb-2 text-5xl font-outfit font-black tracking-tight drop-shadow-lg">What I Enjoy About Traveling</h2>
          <p className="text-text-muted mb-12 text-xl font-light">A few favorites</p>

          <div className="flex flex-col gap-6">
            {travelTraits.map((trait, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                onMouseEnter={() => setActiveIndex(index)}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-500 border ${activeIndex === index ? 'bg-white/10 border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.15)] scale-105 ml-4' : 'bg-black/20 border-white/5 hover:bg-white/5 opacity-60 hover:opacity-100'}`}
              >
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-3xl filter drop-shadow-md">{trait.icon}</span>
                  <h3 className={`text-2xl font-bold font-outfit transition-colors duration-300 ${activeIndex === index ? 'text-white' : 'text-gray-400'}`}>{trait.title}</h3>
                </div>
                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="text-gray-300 text-sm leading-relaxed overflow-hidden pl-11"
                    >
                      {trait.desc}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3D Globe */}
        <div className="w-full md:w-1/2 h-[600px] relative rounded-[40px] bg-gradient-to-tr from-[#0a1a15]/80 to-[#0f172a]/60 border border-emerald-500/15 shadow-2xl overflow-hidden mt-12 md:mt-0">
          <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
            <fog attach="fog" args={['#0a1a15', 10, 50]} />
            <ambientLight intensity={0.4} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1.5} color="#ffffff" />
            <TravelShowcaseModel activeItem={activeIndex} />
            <ContactShadows position={[0, -3.5, 0]} opacity={0.5} scale={15} blur={2.5} far={4} color="#0a0a0a" />
            <Environment preset="night" />
          </Canvas>
        </div>
      </div>

      {/* What Travel Has Taught Me */}
      <motion.div variants={fadeUp} className="w-full max-w-2xl mx-auto text-center pt-8 border-t border-white/10">
        <h3 className="text-white mb-6 text-3xl font-outfit font-black tracking-tighter">What Travel Has Taught Me</h3>
        <p className="text-slate-300 text-lg font-light leading-relaxed whitespace-pre-line">
          Travel has taught me patience, adaptability, and openness.{'\n\n'}
          Not everything goes according to plan —{'\n'}
          and sometimes the unplanned moments{'\n'}
          become the best memories.
        </p>
      </motion.div>

      {/* Bridge to Cars */}
      <motion.div variants={fadeUp} className="text-center w-full max-w-lg mx-auto">
        <p className="text-slate-400 text-xl font-light italic leading-relaxed">
          If travel is the adventure,<br />
          cars are often what make the journey unforgettable.
        </p>
      </motion.div>
    </motion.div>
  );
}
