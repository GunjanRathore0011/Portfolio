import React, { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows, Environment, MeshTransmissionMaterial, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// ——— Cinematic reveal variants ———
const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
};

const titleVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

const cardVariants = {
  hidden: { opacity: 0, x: -24 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.25 + i * 0.12,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1]
    }
  })
};

// ——— Scene 1: Mortar & Pestle with chili ring ———
function SpiceScene() {
  const groupRef = useRef();
  const scanRef = useRef();

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.25;
    if (scanRef.current) scanRef.current.rotation.z -= delta * 0.4;
  });

  return (
    <group ref={groupRef} position={[0, -0.8, 0]}>
      {/* Platform */}
      <mesh position={[0, -1.5, 0]}>
        <cylinderGeometry args={[2.5, 2.7, 0.25, 64]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Mortar */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[1.0, 1.4, 1.5, 32]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.85} metalness={0.15} />
      </mesh>
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.85, 1.25, 1.3, 32]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.9} side={THREE.BackSide} />
      </mesh>

      {/* Pestle */}
      <mesh position={[0.3, 0.5, 0.1]} rotation={[0, 0, Math.PI / 6]}>
        <cylinderGeometry args={[0.12, 0.18, 1.6, 16]} />
        <meshStandardMaterial color="#555555" roughness={0.6} metalness={0.3} />
      </mesh>

      {/* Chili shapes in a circle */}
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        const r = 1.8;
        const tilt = Math.PI / 6 + (i % 3) * 0.2;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * r, -0.6, Math.sin(angle) * r]}
            rotation={[tilt, angle, Math.PI / 4 + i * 0.3]}
            scale={[0.5, 1.2, 0.5]}
          >
            <sphereGeometry args={[0.2, 12, 12]} />
            <meshStandardMaterial color="#dc2626" emissive="#dc2626" emissiveIntensity={0.6} roughness={0.4} />
          </mesh>
        );
      })}

      {/* Scan rings */}
      <group ref={scanRef} position={[0, 0.2, 0]}>
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[2.0, 0.02, 8, 64]} />
          <meshBasicMaterial color="#ef4444" transparent opacity={0.35} />
        </mesh>
        <mesh rotation={[Math.PI / 5, Math.PI / 4, 0]}>
          <torusGeometry args={[2.3, 0.015, 8, 64]} />
          <meshBasicMaterial color="#f97316" transparent opacity={0.2} />
        </mesh>
      </group>

      <Sparkles count={30} scale={4} size={3} speed={0.5} opacity={0.5} color="#ef4444" position={[0, 0.5, 0]} />
      <pointLight position={[0, 3, 0]} color="#ef4444" intensity={2.5} distance={12} />
      <pointLight position={[0, -2, 2]} color="#f97316" intensity={1.5} distance={10} />
    </group>
  );
}

// ——— Scene 2: Wok on fire with food bits ———
function StreetFoodScene() {
  const groupRef = useRef();
  const flamesRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.25;
    if (flamesRef.current) {
      const t = state.clock.elapsedTime;
      flamesRef.current.children.forEach((flame, i) => {
        flame.scale.y = 0.6 + Math.sin(t * 4 + i * 1.3) * 0.4;
        flame.position.y = -1.9 + flame.scale.y * 0.25;
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      {/* Platform */}
      <mesh position={[0, -2.2, 0]}>
        <cylinderGeometry args={[2.5, 2.7, 0.25, 64]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Wok */}
      <mesh position={[0, -0.8, 0]} rotation={[0, 0, 0]}>
        <sphereGeometry args={[1.5, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.3} side={THREE.DoubleSide} />
      </mesh>

      {/* Tripod legs */}
      {[0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].map((angle, i) => (
        <mesh
          key={i}
          position={[Math.cos(angle) * 0.8, -1.6, Math.sin(angle) * 0.8]}
          rotation={[Math.sin(angle) * 0.3, 0, -Math.cos(angle) * 0.3]}
        >
          <cylinderGeometry args={[0.04, 0.04, 1.4, 8]} />
          <meshStandardMaterial color="#333333" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}

      {/* Flames under wok */}
      <group ref={flamesRef}>
        {Array.from({ length: 5 }).map((_, i) => {
          const angle = (i / 5) * Math.PI * 2;
          const r = 0.4;
          return (
            <mesh key={i} position={[Math.cos(angle) * r, -1.9, Math.sin(angle) * r]}>
              <coneGeometry args={[0.12, 0.6, 8]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? '#f97316' : '#facc15'}
                emissive={i % 2 === 0 ? '#f97316' : '#facc15'}
                emissiveIntensity={1.2}
                transparent
                opacity={0.85}
              />
            </mesh>
          );
        })}
      </group>

      {/* Food bits inside */}
      {[
        { pos: [-0.3, -0.4, 0.2], color: '#22c55e' },
        { pos: [0.4, -0.35, -0.1], color: '#f97316' },
        { pos: [-0.1, -0.45, -0.3], color: '#facc15' },
        { pos: [0.2, -0.5, 0.3], color: '#22c55e' },
        { pos: [-0.4, -0.42, -0.2], color: '#f97316' },
        { pos: [0.1, -0.38, 0.1], color: '#eab308' },
      ].map((bit, i) => (
        <mesh key={i} position={bit.pos}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial color={bit.color} roughness={0.5} />
        </mesh>
      ))}

      {/* Hanging lantern */}
      <group position={[1.8, 1.5, 0]}>
        <mesh position={[0, 0.4, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.8, 8]} />
          <meshStandardMaterial color="#444444" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.25, 16, 16]} />
          <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.8} />
        </mesh>
        <pointLight position={[0, 0, 0]} color="#f59e0b" intensity={1} distance={5} />
      </group>

      <Sparkles count={25} scale={3} size={2} speed={0.8} opacity={0.4} color="#e2e8f0" position={[0, 0.8, 0]} />
      <pointLight position={[0, 3, 2]} color="#f59e0b" intensity={2} distance={12} />
      <pointLight position={[0, -2, -1]} color="#d97706" intensity={1.5} distance={10} />
    </group>
  );
}

// ——— Scene 3: Three-tier cake on plate ———
function DessertScene() {
  const groupRef = useRef();
  const scanRef = useRef();

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.25;
    if (scanRef.current) scanRef.current.rotation.z += delta * 0.3;
  });

  return (
    <group ref={groupRef} position={[0, -1.2, 0]}>
      {/* Platform */}
      <mesh position={[0, -1.5, 0]}>
        <cylinderGeometry args={[2.5, 2.7, 0.25, 64]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Plate */}
      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[1.8, 1.8, 0.1, 64]} />
        <meshPhysicalMaterial color="#f5f0e8" metalness={0.2} roughness={0.3} clearcoat={0.8} clearcoatRoughness={0.1} />
      </mesh>

      {/* Tier 1 (bottom) */}
      <mesh position={[0, -0.85, 0]}>
        <cylinderGeometry args={[1.3, 1.3, 0.5, 32]} />
        <meshPhysicalMaterial color="#f472b6" metalness={0.15} roughness={0.3} clearcoat={0.6} clearcoatRoughness={0.15} />
      </mesh>
      {/* Frosting 1 */}
      <mesh position={[0, -0.58, 0]}>
        <cylinderGeometry args={[1.35, 1.35, 0.06, 32]} />
        <meshPhysicalMaterial color="#ffffff" metalness={0.1} roughness={0.2} clearcoat={1} />
      </mesh>

      {/* Tier 2 (middle) */}
      <mesh position={[0, -0.33, 0]}>
        <cylinderGeometry args={[1.0, 1.0, 0.4, 32]} />
        <meshPhysicalMaterial color="#f9a8d4" metalness={0.15} roughness={0.3} clearcoat={0.6} clearcoatRoughness={0.15} />
      </mesh>
      {/* Frosting 2 */}
      <mesh position={[0, -0.11, 0]}>
        <cylinderGeometry args={[1.05, 1.05, 0.06, 32]} />
        <meshPhysicalMaterial color="#ffffff" metalness={0.1} roughness={0.2} clearcoat={1} />
      </mesh>

      {/* Tier 3 (top) */}
      <mesh position={[0, 0.09, 0]}>
        <cylinderGeometry args={[0.7, 0.7, 0.35, 32]} />
        <meshPhysicalMaterial color="#fbcfe8" metalness={0.15} roughness={0.3} clearcoat={0.6} clearcoatRoughness={0.15} />
      </mesh>

      {/* Cream swirl on top */}
      <mesh position={[0, 0.4, 0]} scale={0.3}>
        <torusKnotGeometry args={[0.5, 0.18, 100, 16]} />
        <meshPhysicalMaterial color="#fffbeb" metalness={0.1} roughness={0.25} clearcoat={1} clearcoatRoughness={0.05} />
      </mesh>

      {/* Cherry on top */}
      <mesh position={[0, 0.65, 0]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshPhysicalMaterial color="#dc2626" metalness={0.6} roughness={0.15} clearcoat={1} />
      </mesh>

      {/* Scan rings */}
      <group ref={scanRef} position={[0, 0, 0]}>
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[2.0, 0.015, 8, 64]} />
          <meshBasicMaterial color="#ec4899" transparent opacity={0.3} />
        </mesh>
        <mesh rotation={[Math.PI / 5, Math.PI / 3, 0]}>
          <torusGeometry args={[2.3, 0.01, 8, 64]} />
          <meshBasicMaterial color="#f9a8d4" transparent opacity={0.15} />
        </mesh>
      </group>

      <Sparkles count={25} scale={4} size={2.5} speed={0.5} opacity={0.45} color="#ec4899" position={[0, 0.5, 0]} />
      <pointLight position={[0, 3, 2]} color="#ec4899" intensity={2} distance={12} />
      <pointLight position={[-2, -1, 2]} color="#f9a8d4" intensity={1.2} distance={10} />
    </group>
  );
}

// ——— Scene 4: Laboratory flask with bubbling liquid ———
function ExperimentScene() {
  const groupRef = useRef();
  const coreRef = useRef();
  const bubblesRef = useRef();
  const scanRef = useRef();
  const colorRef = useRef(new THREE.Color('#a855f7'));

  const bubbleData = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, i) => ({
        baseY: -0.6 + Math.random() * 0.8,
        x: (Math.random() - 0.5) * 0.5,
        z: (Math.random() - 0.5) * 0.5,
        speed: 1.5 + Math.random() * 2,
        phase: Math.random() * Math.PI * 2,
      })),
    []
  );

  useFrame((state, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.25;
    if (scanRef.current) scanRef.current.rotation.z -= delta * 0.35;

    const t = state.clock.elapsedTime;

    // Color cycling: purple → green → blue
    const cycle = (Math.sin(t * 0.5) + 1) / 2;
    const targetColor = new THREE.Color();
    if (cycle < 0.33) {
      targetColor.lerpColors(new THREE.Color('#a855f7'), new THREE.Color('#22c55e'), cycle / 0.33);
    } else if (cycle < 0.66) {
      targetColor.lerpColors(new THREE.Color('#22c55e'), new THREE.Color('#3b82f6'), (cycle - 0.33) / 0.33);
    } else {
      targetColor.lerpColors(new THREE.Color('#3b82f6'), new THREE.Color('#a855f7'), (cycle - 0.66) / 0.34);
    }
    colorRef.current.lerp(targetColor, 0.05);

    if (coreRef.current) {
      coreRef.current.material.color.copy(colorRef.current);
    }

    if (bubblesRef.current) {
      bubblesRef.current.children.forEach((bubble, i) => {
        const bd = bubbleData[i];
        bubble.position.y = bd.baseY + Math.sin(t * bd.speed + bd.phase) * 0.4;
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.8, 0]}>
      {/* Platform */}
      <mesh position={[0, -2, 0]}>
        <cylinderGeometry args={[2.5, 2.7, 0.25, 64]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Stand vertical post */}
      <mesh position={[-1.2, -0.5, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 3, 8]} />
        <meshStandardMaterial color="#555555" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Stand horizontal arm */}
      <mesh position={[-0.5, 0.7, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 1.4, 8]} />
        <meshStandardMaterial color="#555555" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Ring clamp */}
      <mesh position={[0, 0.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.35, 0.03, 8, 24]} />
        <meshStandardMaterial color="#666666" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Flask body (cone wider at bottom) */}
      <mesh position={[0, -0.5, 0]}>
        <coneGeometry args={[0.3, 2.0, 24]} />
        <MeshTransmissionMaterial
          samples={8}
          resolution={256}
          thickness={0.3}
          roughness={0.05}
          chromaticAberration={0.03}
          color="#e0e7ff"
          transparent
          opacity={0.5}
        />
      </mesh>
      {/* Flask neck */}
      <mesh position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.5, 16]} />
        <MeshTransmissionMaterial
          samples={8}
          resolution={256}
          thickness={0.2}
          roughness={0.05}
          color="#e0e7ff"
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Liquid core with distort */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.3}>
        <mesh ref={coreRef} position={[0, -0.6, 0]}>
          <sphereGeometry args={[0.45, 32, 32]} />
          <MeshDistortMaterial
            color="#a855f7"
            envMapIntensity={1.5}
            clearcoat={1}
            clearcoatRoughness={0.1}
            metalness={0.3}
            roughness={0.2}
            distort={0.4}
            speed={3}
          />
        </mesh>
      </Float>

      {/* Bubbles */}
      <group ref={bubblesRef}>
        {bubbleData.map((bd, i) => (
          <mesh key={i} position={[bd.x, bd.baseY, bd.z]}>
            <sphereGeometry args={[0.04 + (i % 3) * 0.015, 8, 8]} />
            <meshStandardMaterial color="#ffffff" transparent opacity={0.35} />
          </mesh>
        ))}
      </group>

      {/* Scan rings */}
      <group ref={scanRef} position={[0, 0, 0]}>
        <mesh rotation={[Math.PI / 3.5, 0, 0]}>
          <torusGeometry args={[2.0, 0.02, 8, 64]} />
          <meshBasicMaterial color="#a855f7" transparent opacity={0.3} />
        </mesh>
        <mesh rotation={[Math.PI / 5, Math.PI / 4, 0]}>
          <torusGeometry args={[2.4, 0.012, 8, 64]} />
          <meshBasicMaterial color="#c084fc" transparent opacity={0.15} />
        </mesh>
      </group>

      <Sparkles count={30} scale={3} size={2.5} speed={0.7} opacity={0.4} color="#a855f7" position={[0, 1.2, 0]} />
      <pointLight position={[0, 3, 2]} color="#a855f7" intensity={2.5} distance={12} />
      <pointLight position={[2, -1, 1]} color="#22c55e" intensity={1.5} distance={10} />
      <pointLight position={[-1, 0, -2]} color="#3b82f6" intensity={1} distance={8} />
    </group>
  );
}

// Smooth crossfade wrapper: scales scene in/out instead of instant mount/unmount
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

function FoodShowcaseModel({ activeItem }) {
  return (
    <>
      <FadeScene active={activeItem === 0}><SpiceScene /></FadeScene>
      <FadeScene active={activeItem === 1}><StreetFoodScene /></FadeScene>
      <FadeScene active={activeItem === 2}><DessertScene /></FadeScene>
      <FadeScene active={activeItem === 3}><ExperimentScene /></FadeScene>
    </>
  );
}

// ——— Card content ———
const foodTraits = [
  {
    title: "A Little Heat is Mandatory",
    desc: "Some people avoid spice.\nI usually look for it.\n\nIf a dish doesn't have that moment\nwhere the flavors wake up,\nsomething feels incomplete.",
    icon: "🌶",
    accent: 'rgba(239,68,68,0.4)',
    borderGlow: '0 0 40px rgba(239,68,68,0.15)',
  },
  {
    title: "Street Food Never Disappoints",
    desc: "The most memorable meals rarely come\nfrom fancy places.\n\nThey come from crowded streets,\nsmall stalls, and kitchens\nfocused on one thing — taste.",
    icon: "🏙",
    accent: 'rgba(245,158,11,0.4)',
    borderGlow: '0 0 40px rgba(245,158,11,0.15)',
  },
  {
    title: "Dessert is Not Optional",
    desc: "For me, a meal isn't finished\nuntil something sweet appears.\n\nSometimes it's just the perfect ending.\nSometimes it becomes the highlight.",
    icon: "🍰",
    accent: 'rgba(236,72,153,0.4)',
    borderGlow: '0 0 40px rgba(236,72,153,0.15)',
  },
  {
    title: "Curiosity Always Wins",
    desc: "New cuisines, unusual combinations,\ndishes I've never heard of before.\n\nTrying something unfamiliar\nis usually where the best food stories begin.",
    icon: "🍜",
    accent: 'rgba(168,85,247,0.4)',
    borderGlow: '0 0 40px rgba(168,85,247,0.15)',
  }
];

const floatingParticles = [
  { emoji: '🌶', x: '8%', y: '15%', size: 'text-2xl', d: 9, delay: 0 },
  { emoji: '🍋', x: '88%', y: '22%', size: 'text-xl', d: 8, delay: 1.5 },
  { emoji: '🥢', x: '12%', y: '78%', size: 'text-xl', d: 7, delay: 2 },
  { emoji: '🍯', x: '92%', y: '70%', size: 'text-2xl', d: 10, delay: 0.8 },
  { emoji: '🫒', x: '50%', y: '8%', size: 'text-xl', d: 8.5, delay: 2.2 },
];

export default function Foodie() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={sectionRef}
      variants={sectionVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="food-section w-full relative z-[1] max-w-[1200px] mx-auto flex flex-col gap-24 py-20 overflow-hidden"
    >
      {/* Subtle background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingParticles.map((p, i) => (
          <motion.span
            key={i}
            className={`absolute ${p.size} select-none`}
            style={{ left: p.x, top: p.y, opacity: 0.035, filter: 'blur(0.5px)' }}
            animate={{
              y: [0, -12, 6, -8, 0],
              x: [0, 6, -4, 3, 0],
              rotate: [0, 8, -6, 4, 0]
            }}
            transition={{ duration: p.d, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
          >
            {p.emoji}
          </motion.span>
        ))}
      </div>

      {/* Title block — Step 1: fades in first */}
      <motion.div variants={titleVariants} className="text-center w-full max-w-4xl mx-auto mb-[-1rem]">
        <h2 className="mb-3 text-5xl md:text-7xl font-black font-outfit tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">
          How I Experience Food
        </h2>
        <p className="text-slate-500 text-lg md:text-xl font-light">
          A few personal rules I rarely break.
        </p>
      </motion.div>

      {/* Left: Interactive cards — Step 2: appear one by one */}
      <div className="flex flex-col md:flex-row items-center gap-12 w-full">
        <div className="w-full md:w-1/2 flex flex-col z-10">
          <div className="flex flex-col gap-4">
            {foodTraits.map((trait, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={cardVariants}
                onMouseEnter={() => setActiveIndex(index)}
                className="relative rounded-2xl cursor-pointer overflow-hidden"
              >
                <motion.div
                  className={`relative rounded-2xl border transition-colors duration-300 ${
                    activeIndex === index ? 'bg-white/[0.1]' : 'border-white/10 bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.06]'
                  }`}
                  style={{
                    backdropFilter: activeIndex === index ? 'blur(20px)' : 'blur(16px)',
                    WebkitBackdropFilter: activeIndex === index ? 'blur(20px)' : 'blur(16px)',
                    borderColor: activeIndex === index ? foodTraits[index].accent : undefined,
                    boxShadow: activeIndex === index ? foodTraits[index].borderGlow : undefined,
                  }}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  animate={{
                    scale: activeIndex === index ? 1.02 : 1,
                    opacity: activeIndex === index ? 1 : 0.6
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                >
                  <div className="p-5 md:p-6 flex items-start gap-4">
                    <motion.span
                      className="text-3xl flex-shrink-0 filter drop-shadow-md"
                      animate={{ scale: activeIndex === index ? 1.1 : 1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    >
                      {trait.icon}
                    </motion.span>
                    <div className="min-w-0 flex-1">
                      <h3
                        className={`text-xl md:text-2xl font-bold font-outfit transition-colors duration-300 ${
                          activeIndex === index ? 'text-white' : 'text-slate-400'
                        }`}
                      >
                        {trait.title}
                      </h3>
                      <AnimatePresence>
                        {activeIndex === index && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-slate-400 text-sm md:text-base leading-relaxed mt-3 whitespace-pre-line"
                          >
                            {trait.desc}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Food Showcase 3D */}
        <motion.div
          className="w-full md:w-1/2 h-[560px] md:h-[600px] relative rounded-[32px] overflow-hidden mt-12 md:mt-0"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{
            opacity: isInView ? 1 : 0,
            scale: isInView ? 1 : 0.96
          }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background: 'linear-gradient(135deg, rgba(30,20,10,0.85) 0%, rgba(15,23,42,0.9) 100%)',
            border: '1px solid rgba(245, 158, 11, 0.12)',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.4)'
          }}
        >
          <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
            <fog attach="fog" args={['#0a0f23', 10, 60]} />
            <ambientLight intensity={0.3} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1.5} color="#ffffff" />
            <FoodShowcaseModel activeItem={activeIndex} />
            <ContactShadows position={[0, -3.5, 0]} opacity={0.5} scale={15} blur={2.5} far={4} color="#0a0a0a" />
            <Environment preset="city" />
          </Canvas>
        </motion.div>
      </div>
    </motion.div>
  );
}
