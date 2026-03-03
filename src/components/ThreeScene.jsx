import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Environment } from '@react-three/drei';
import * as THREE from 'three';

function FloatingShape({ position, color, speed = 2, scale = 1, geometryType = 'icosahedron', isSolid = false }) {
  const meshRef = useRef();
  const [hovered, setHover] = useState(false);
  
  useFrame((state, delta) => {
    // Rotation speeds up on hover
    const rotSpeed = hovered ? 2.0 : 0.4;
    meshRef.current.rotation.x += delta * rotSpeed * 0.8;
    meshRef.current.rotation.y += delta * rotSpeed;
    
    // Scale jumps up smoothly on hover
    const targetScale = hovered ? scale * 1.4 : scale;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
  });

  // Pick a geometry based on the prop
  const geometry = useMemo(() => {
    switch (geometryType) {
      case 'torus': return <torusGeometry args={[1, 0.3, 16, 100]} />;
      case 'octahedron': return <octahedronGeometry args={[1.2, 0]} />;
      case 'tetrahedron': return <tetrahedronGeometry args={[1.5, 0]} />;
      case 'box': return <boxGeometry args={[1.2, 1.2, 1.2]} />;
      case 'icosahedron':
      default: return <icosahedronGeometry args={[1.3, 0]} />;
    }
  }, [geometryType]);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => { document.body.style.cursor = 'auto'; };
  }, [hovered]);

  return (
    <Float speed={speed} rotationIntensity={isSolid ? 1 : 2} floatIntensity={isSolid ? 1.5 : 3} position={position}>
      <mesh 
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); setHover(true); }}
        onPointerOut={() => setHover(false)}
        onClick={(e) => {
          e.stopPropagation();
          meshRef.current.rotation.y += Math.PI; // Fun spin jump on click
        }}
      >
        {geometry}
        <meshStandardMaterial 
          color={color} 
          wireframe={!isSolid} 
          transparent 
          opacity={isSolid ? 0.9 : 0.6} 
          emissive={color} 
          emissiveIntensity={hovered ? 2.5 : (isSolid ? 0.2 : 0.8)} 
        />
      </mesh>
    </Float>
  );
}

function SceneGroup() {
  const groupRef = useRef();
  
  // Slowly rotate the entire field of shapes for a dynamic feel
  useFrame((state, delta) => {
    groupRef.current.rotation.y -= delta * 0.05;
  });

  return (
    <group ref={groupRef}>
      {/* Foreground / Close-up shapes (Foodie Accent) */}
      <FloatingShape position={[-6, 4, -2]} color="#f59e0b" scale={1.5} speed={1.5} geometryType="icosahedron" />
      <FloatingShape position={[8, -3, 1]} color="#f59e0b" scale={0.8} speed={3} geometryType="tetrahedron" />
      
      {/* Midground shapes (Car Accent) */}
      <FloatingShape position={[7, 5, -5]} color="#ef4444" scale={1.8} speed={1} geometryType="octahedron" />
      <FloatingShape position={[-7, -6, -3]} color="#ef4444" scale={1.2} speed={2} geometryType="torus" />
      
      {/* Background shapes (Dev Accent) */}
      <FloatingShape position={[-4, -2, -8]} color="#3b82f6" scale={2.5} speed={0.5} geometryType="icosahedron" isSolid={true} />
      <FloatingShape position={[5, 1, -10]} color="#3b82f6" scale={3.0} speed={1} geometryType="box" />
      
      {/* Distant / Atmospheric shapes */}
      <FloatingShape position={[0, 8, -15]} color="#ffffff" scale={4.0} speed={0.3} geometryType="tetrahedron" isSolid={false} />
      <FloatingShape position={[-10, 0, -12]} color="#94a3b8" scale={2.5} speed={0.6} geometryType="torus" isSolid={true} />
      <FloatingShape position={[10, -8, -14]} color="#ffffff" scale={3.5} speed={0.4} geometryType="octahedron" />
      <FloatingShape position={[0, -10, -6]} color="#f59e0b" scale={1.5} speed={1.2} geometryType="box" isSolid={true} />
      <FloatingShape position={[-9, 7, -6]} color="#ef4444" scale={1.2} speed={2.5} geometryType="icosahedron" />
      <FloatingShape position={[3, 9, -5]} color="#3b82f6" scale={1.7} speed={1.5} geometryType="torus" />

    </group>
  );
}

export default function ThreeScene() {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0, pointerEvents: 'auto' }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        {/* Adds interactive stars in the background to heavily boost visual density */}
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 20, 10]} intensity={1.5} />
        <pointLight position={[-10, -10, -10]} color="#3b82f6" intensity={2} distance={50} />
        <pointLight position={[10, 0, 10]} color="#ef4444" intensity={2} distance={50} />
        
        <SceneGroup />
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
