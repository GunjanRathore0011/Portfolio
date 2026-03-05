import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';

const NODE_POSITIONS = [
  [-11, 2, -6], [11, 0, -7], [0, 8, -10], [-10, -6, -8], [10, -7, -9],
  [-4, 9, -11], [4, 8, -10], [0, -9, -5], [-5, -10, -6], [5, -9, -6],
];
const CONNECTIONS = [
  [0, 2], [0, 3], [1, 2], [1, 4], [2, 5], [2, 6], [3, 7], [3, 8], [4, 7], [4, 9],
  [5, 6], [7, 8], [7, 9], [8, 9], [0, 5], [1, 6],
];

const GATHER_CENTER = new THREE.Vector3(0, 0, -8);

function Constellation({ section, gathering }) {
  const groupRef = useRef();
  const gatherT = useRef(0);
  const nodeMeshes = useRef([]);
  const lineRef = useRef();

  const lineGeometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(CONNECTIONS.length * 2 * 3);
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    if (gathering) {
      gatherT.current = Math.min(1, gatherT.current + delta * 0.15);
    } else {
      gatherT.current = Math.max(0, gatherT.current - delta * 0.2);
    }

    const t = gatherT.current;
    const pulse = 0.15 + 0.1 * Math.sin(state.clock.elapsedTime * 0.6);

    NODE_POSITIONS.forEach((pos, i) => {
      const v = new THREE.Vector3(...pos).lerp(GATHER_CENTER, t);
      const node = groupRef.current.children[i + 1];
      if (node && node.isMesh) {
        node.position.copy(v);
        node.material.opacity = 0.12 + pulse;
      }
    });

    if (lineRef.current && lineRef.current.geometry) {
      const attr = lineRef.current.geometry.attributes.position;
      CONNECTIONS.forEach(([a, b], segIndex) => {
        const v1 = new THREE.Vector3(...NODE_POSITIONS[a]).lerp(GATHER_CENTER, t);
        const v2 = new THREE.Vector3(...NODE_POSITIONS[b]).lerp(GATHER_CENTER, t);
        attr.setXYZ(segIndex * 2, v1.x, v1.y, v1.z);
        attr.setXYZ(segIndex * 2 + 1, v2.x, v2.y, v2.z);
      });
      attr.needsUpdate = true;
      lineRef.current.material.opacity = 0.06 + pulse * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments ref={lineRef} geometry={lineGeometry}>
        <lineBasicMaterial color="#94a3b8" transparent opacity={0.1} />
      </lineSegments>
      {NODE_POSITIONS.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.14, 10, 10]} />
          <meshBasicMaterial color="#94a3b8" transparent opacity={0.2} />
        </mesh>
      ))}
    </group>
  );
}

function SectionLighting({ section }) {
  const colorRef = useRef(new THREE.Color('#3b82f6'));
  const targetColors = {
    hero: '#6478c9',
    foodie: '#d97706',
    travel: '#0d9488',
    cars: '#b91c1c',
    dev: '#7c3aed',
    beyond: '#94a3b8',
  };
  const target = new THREE.Color(targetColors[section] || targetColors.hero);

  useFrame(() => {
    colorRef.current.lerp(target, 0.03);
  });

  return (
    <>
      <ambientLight intensity={0.5} color={colorRef.current} />
      <directionalLight position={[10, 20, 10]} intensity={0.8} color={colorRef.current} />
      <pointLight position={[-8, -8, 5]} color={colorRef.current} intensity={0.6} distance={40} />
      <pointLight position={[8, 8, 5]} color={colorRef.current} intensity={0.6} distance={40} />
    </>
  );
}

export default function ThreeScene({ activeSection = 'hero' }) {
  const gathering = activeSection === 'beyond';

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        <fog attach="fog" args={['#0a0f23', 10, 60]} />
        <Stars radius={100} depth={50} count={1800} factor={2.5} saturation={0} fade speed={0.4} />
        <SectionLighting section={activeSection} />
        <Constellation section={activeSection} gathering={gathering} />
      </Canvas>
    </div>
  );
}
