import React, { useState, useRef, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows, Environment, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100, damping: 20 } }
};

// Motion trails: headlight-style streaks that move with the road for a sense of speed
function MotionTrails({ scrollProgress = 0 }) {
  const trailsRef = useRef();
  const trails = useMemo(() =>
    Array.from({ length: 8 }).map(() => ({
      x: (Math.random() - 0.5) * 6,
      y: -0.5 + Math.random() * 2,
      z: Math.random() * -25,
      speed: 10 + Math.random() * 12,
      len: 2 + Math.random() * 3,
    })), []);

  useFrame((state, delta) => {
    if (!trailsRef.current) return;
    const speedMult = 1 + scrollProgress * 1.2;
    const d = delta * speedMult;
    trailsRef.current.children.forEach((mesh, i) => {
      const t = trails[i];
      mesh.position.z += d * t.speed;
      if (mesh.position.z > 8) {
        mesh.position.z = -18 - Math.random() * 8;
        mesh.position.x = (Math.random() - 0.5) * 6;
      }
    });
  });

  return (
    <group ref={trailsRef}>
      {trails.map((t, i) => (
        <mesh key={i} position={[t.x, t.y, t.z]} rotation={[0, 0, Math.PI / 2]}>
          <planeGeometry args={[t.len, 0.15]} />
          <meshBasicMaterial
            color="#94a3b8"
            transparent
            opacity={0.25}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function HighwayScene({ scrollProgress = 0 }) {
  const linesRef = useRef();
  const markersRef = useRef();

  const speedLines = useMemo(() =>
    Array.from({ length: 60 }).map(() => ({
      x: (Math.random() - 0.5) * 10,
      y: -1 + Math.random() * 4,
      z: Math.random() * -20,
      len: 0.4 + Math.random() * 2.5,
      speed: 8 + Math.random() * 8,
    })), []);

  const speedMult = 1 + scrollProgress * 1.2;

  useFrame((state, delta) => {
    const d = delta * speedMult;
    linesRef.current.children.forEach((line, i) => {
      line.position.z += d * speedLines[i].speed;
      if (line.position.z > 7) line.position.z = -14 - Math.random() * 6;
    });

    markersRef.current.children.forEach((marker) => {
      marker.position.z += d * 7;
      if (marker.position.z > 6) marker.position.z -= 22;
    });
  });

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, -5]}>
        <planeGeometry args={[5, 24]} />
        <meshStandardMaterial color="#0a0f1a" roughness={0.95} />
      </mesh>

      {[-2.2, 2.2].map((x) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, -2.19, -5]}>
          <planeGeometry args={[0.06, 24]} />
          <meshBasicMaterial color="#14b8a6" transparent opacity={0.5} />
        </mesh>
      ))}

      <group ref={markersRef}>
        {Array.from({ length: 14 }).map((_, i) => (
          <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.19, -16 + i * 1.6]}>
            <planeGeometry args={[0.07, 0.5]} />
            <meshBasicMaterial color="#94a3b8" transparent opacity={0.4} />
          </mesh>
        ))}
      </group>

      <group ref={linesRef}>
        {speedLines.map((line, i) => (
          <mesh key={i} position={[line.x, line.y, line.z]}>
            <boxGeometry args={[0.012, 0.012, line.len]} />
            <meshBasicMaterial color={line.y > 0.5 ? '#ffffff' : '#14b8a6'} transparent opacity={0.45} />
          </mesh>
        ))}
      </group>

      <MotionTrails scrollProgress={scrollProgress} />

      {Array.from({ length: 6 }).map((_, i) => (
        <React.Fragment key={i}>
          {[-3.2, 3.2].map((x) => (
            <group key={x} position={[x, 0, -14 + i * 5]}>
              <mesh position={[0, -0.7, 0]}>
                <cylinderGeometry args={[0.025, 0.025, 3, 8]} />
                <meshStandardMaterial color="#334155" />
              </mesh>
              <mesh position={[0, 0.8, 0]}>
                <sphereGeometry args={[0.06, 8, 8]} />
                <meshBasicMaterial color="#fbbf24" />
              </mesh>
              <pointLight position={[0, 0.8, 0]} color="#fbbf24" intensity={0.4} distance={4} />
            </group>
          ))}
        </React.Fragment>
      ))}

      <pointLight position={[0, 3, 2]} color="#14b8a6" intensity={1.5} distance={18} />
    </group>
  );
}

function ExpoScene() {
  const podiumRef = useRef();
  const flashTimer = useRef(0);
  const flashRef = useRef();

  useFrame((state, delta) => {
    podiumRef.current.rotation.y += delta * 0.35;

    flashTimer.current += delta;
    if (flashTimer.current > 2.2) {
      flashTimer.current = 0;
      if (flashRef.current) flashRef.current.intensity = 12;
    }
    if (flashRef.current && flashRef.current.intensity > 0.1) {
      flashRef.current.intensity *= 0.88;
    }
  });

  return (
    <group>
      <group ref={podiumRef}>
        <mesh position={[0, -2, 0]}>
          <cylinderGeometry args={[2.6, 2.9, 0.25, 64]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, -1.87, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.3, 2.4, 64]} />
          <meshBasicMaterial color="#f59e0b" transparent opacity={0.8} />
        </mesh>

        <Float speed={1} rotationIntensity={0} floatIntensity={0.3}>
          <group position={[0, -1.3, 0]}>
            <RoundedBox args={[2.8, 0.4, 1.3]} radius={0.12} smoothness={4} position={[0, 0, 0]}>
              <meshPhysicalMaterial color="#f59e0b" metalness={0.9} roughness={0.05} clearcoat={1} clearcoatRoughness={0.05} />
            </RoundedBox>
            <RoundedBox args={[1.1, 0.35, 1.1]} radius={0.08} smoothness={4} position={[-0.2, 0.37, 0]}>
              <meshPhysicalMaterial color="#000000" metalness={1} roughness={0} clearcoat={1} />
            </RoundedBox>
            <mesh position={[1.41, 0, 0]}>
              <boxGeometry args={[0.04, 0.06, 1.1]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            <mesh position={[-1.41, 0.05, 0]}>
              <boxGeometry args={[0.04, 0.06, 1.1]} />
              <meshBasicMaterial color="#ef4444" />
            </mesh>
          </group>
        </Float>
      </group>

      {[
        { pos: [3, 3.5, 2], rot: [0.5, -0.4, 0.2] },
        { pos: [-3, 3.5, -2], rot: [-0.5, 0.4, -0.2] },
        { pos: [0, 4, 3], rot: [0.6, 0, 0] },
      ].map((beam, i) => (
        <mesh key={i} position={beam.pos} rotation={beam.rot}>
          <coneGeometry args={[1.4, 5, 32, 1, true]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.025} side={THREE.DoubleSide} />
        </mesh>
      ))}

      <pointLight ref={flashRef} position={[5, 2, 5]} color="#ffffff" intensity={0} distance={25} />
      <Sparkles count={30} scale={7} size={5} speed={0.6} opacity={0.25} color="#ffffff" />
      <spotLight position={[4, 6, 3]} angle={0.25} penumbra={0.8} intensity={2.5} color="#f59e0b" />
      <spotLight position={[-4, 6, -3]} angle={0.25} penumbra={0.8} intensity={2} color="#ffffff" />
    </group>
  );
}

function DetailScene() {
  const wheelRef = useRef();
  const scanRef = useRef();
  const pulseRef = useRef(0);

  useFrame((state, delta) => {
    wheelRef.current.rotation.y += delta * 0.25;
    scanRef.current.rotation.z -= delta * 0.35;
    pulseRef.current += delta;
    const pulse = 1 + Math.sin(pulseRef.current * 2) * 0.05;
    scanRef.current.scale.set(pulse, pulse, pulse);
  });

  return (
    <group>
      <group ref={wheelRef}>
        <mesh>
          <torusGeometry args={[1.8, 0.5, 20, 48]} />
          <meshStandardMaterial color="#1a1a2e" roughness={0.85} />
        </mesh>

        <mesh>
          <torusGeometry args={[1.3, 0.1, 16, 48]} />
          <meshPhysicalMaterial color="#a855f7" metalness={0.9} roughness={0.05} clearcoat={1} />
        </mesh>

        {Array.from({ length: 5 }).map((_, i) => {
          const angle = (i / 5) * Math.PI * 2;
          return (
            <group key={i} rotation={[0, 0, angle]}>
              <mesh position={[0, 0.65, 0]}>
                <boxGeometry args={[0.07, 1.3, 0.07]} />
                <meshPhysicalMaterial color="#c084fc" metalness={0.85} roughness={0.15} />
              </mesh>
            </group>
          );
        })}

        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.28, 0.28, 0.12, 32]} />
          <meshPhysicalMaterial color="#a855f7" metalness={1} roughness={0} clearcoat={1} />
        </mesh>

        <mesh>
          <torusGeometry args={[1.8, 0.5, 20, 48]} />
          <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.08} />
        </mesh>
      </group>

      <group ref={scanRef}>
        <mesh>
          <torusGeometry args={[2.6, 0.015, 8, 64]} />
          <meshBasicMaterial color="#a855f7" transparent opacity={0.35} />
        </mesh>
        <mesh>
          <torusGeometry args={[2.9, 0.01, 8, 64]} />
          <meshBasicMaterial color="#c084fc" transparent opacity={0.15} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 4]}>
          <torusGeometry args={[3.1, 0.008, 8, 64]} />
          <meshBasicMaterial color="#a855f7" transparent opacity={0.08} />
        </mesh>
      </group>

      <Sparkles count={30} scale={5} size={2.5} speed={0.4} opacity={0.2} color="#a855f7" />
      <pointLight position={[0, 2, 4]} color="#a855f7" intensity={2.5} distance={12} />
      <pointLight position={[-3, -1, 2]} color="#c084fc" intensity={1} distance={8} />
    </group>
  );
}

function MusicScene() {
  const barsRef = useRef();
  const innerRingRef = useRef();
  const outerRingRef = useRef();
  const barCount = 28;

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    barsRef.current.children.forEach((bar, i) => {
      const bass = Math.pow(Math.sin(t * 3.2 + i * 0.15), 2) * 1.2;
      const mid = Math.sin(t * 5.5 + i * 0.45) * 0.4 + 0.4;
      const high = Math.sin(t * 8 + i * 0.8) * 0.25;
      const height = 0.15 + (bass + mid + Math.abs(high)) * 0.8;
      bar.scale.y = height;
      bar.position.y = -1.8 + height * 0.5;
      bar.material.emissiveIntensity = 0.2 + height * 0.35;
    });

    const bassPulse = 1 + Math.pow(Math.sin(t * 3.2), 2) * 0.12;
    innerRingRef.current.scale.set(bassPulse, bassPulse, bassPulse);
    innerRingRef.current.rotation.z += 0.008;
    outerRingRef.current.rotation.z -= 0.005;

    const outerPulse = 1 + Math.sin(t * 5.5) * 0.06;
    outerRingRef.current.scale.set(outerPulse, outerPulse, outerPulse);
  });

  return (
    <group>
      <group ref={barsRef}>
        {Array.from({ length: barCount }).map((_, i) => {
          const angle = (i / barCount) * Math.PI * 2;
          const radius = 2.4;
          return (
            <mesh key={i} position={[Math.cos(angle) * radius, -1.8, Math.sin(angle) * radius]}>
              <boxGeometry args={[0.18, 1, 0.18]} />
              <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.3} />
            </mesh>
          );
        })}
      </group>

      <group ref={innerRingRef} position={[0, -0.5, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.0, 0.03, 16, 64]} />
          <meshBasicMaterial color="#ef4444" transparent opacity={0.5} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.6, 0.015, 16, 64]} />
          <meshBasicMaterial color="#f87171" transparent opacity={0.3} />
        </mesh>
      </group>

      <group ref={outerRingRef} position={[0, -0.5, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.6, 0.012, 16, 64]} />
          <meshBasicMaterial color="#fca5a5" transparent opacity={0.15} />
        </mesh>
      </group>

      <mesh position={[0, -2.2, 0]}>
        <cylinderGeometry args={[2.8, 2.8, 0.08, 64]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
      </mesh>

      <Sparkles count={35} scale={6} size={3} speed={1.2} opacity={0.3} color="#ef4444" />
      <pointLight position={[0, 2, 0]} color="#ef4444" intensity={2.5} distance={12} />
      <pointLight position={[0, -3, 0]} color="#7f1d1d" intensity={1} distance={8} />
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

function CarShowcaseModel({ activeItem, scrollProgress }) {
  return (
    <>
      <FadeScene active={activeItem === 0}><HighwayScene scrollProgress={scrollProgress} /></FadeScene>
      <FadeScene active={activeItem === 1}><ExpoScene /></FadeScene>
      <FadeScene active={activeItem === 2}><DetailScene /></FadeScene>
      <FadeScene active={activeItem === 3}><MusicScene /></FadeScene>
    </>
  );
}

function GarageModel({ activeIndex }) {
  const groupRef = useRef();

  let targetColor = '#facc15';
  let isSUV = false;
  switch (activeIndex) {
    case 0: targetColor = '#facc15'; break;
    case 1: targetColor = '#4ade80'; isSUV = true; break;
    case 2: targetColor = '#60a5fa'; break;
  }
  const [color] = useState(() => new THREE.Color(targetColor));

  useFrame((state, delta) => {
    groupRef.current.rotation.y += delta * 0.3;
    color.lerp(new THREE.Color(targetColor), 0.1);
  });

  return (
    <group ref={groupRef}>
      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[2.8, 3.0, 0.2, 64]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
      </mesh>

      <mesh position={[0, -1.09, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.5, 2.55, 64]} />
        <meshBasicMaterial color={color} transparent opacity={0.6} />
      </mesh>

      <Float speed={2} rotationIntensity={0} floatIntensity={0.5}>
        <group position={[0, isSUV ? 0 : -0.2, 0]}>
          <RoundedBox args={[3.2, isSUV ? 0.9 : 0.5, 1.6]} radius={0.15} smoothness={4} position={[0, 0.4, 0]}>
            <meshPhysicalMaterial color={color} metalness={0.9} roughness={0.1} clearcoat={1.0} clearcoatRoughness={0.1} />
          </RoundedBox>
          <RoundedBox args={[isSUV ? 1.8 : 1.2, 0.4, 1.3]} radius={0.1} smoothness={4} position={[isSUV ? 0 : -0.3, isSUV ? 1.05 : 0.85, 0]}>
            <meshPhysicalMaterial color="#000000" metalness={1.0} roughness={0.0} clearcoat={1.0} />
          </RoundedBox>
          <mesh position={[1.61, 0.4, 0]}>
            <boxGeometry args={[0.05, 0.08, 1.4]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[1.62, 0.4, 0]}>
            <boxGeometry args={[0.06, 0.12, 1.5]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.3} />
          </mesh>
          <mesh position={[-1.61, 0.5, 0]}>
            <boxGeometry args={[0.05, 0.08, 1.4]} />
            <meshBasicMaterial color="#ef4444" />
          </mesh>
          <mesh position={[-1.62, 0.5, 0]}>
            <boxGeometry args={[0.06, 0.12, 1.5]} />
            <meshBasicMaterial color="#ef4444" transparent opacity={0.3} />
          </mesh>
          {[-1.0, 1.0].map((x) =>
            [-0.85, 0.85].map((z) => (
              <group key={`${x}-${z}`} position={[x * 1.1, 0, z]}>
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.4, 0.4, 0.25, 32]} />
                  <meshStandardMaterial color="#0a0a0a" roughness={0.9} />
                </mesh>
                <mesh position={[0, 0, z > 0 ? 0.13 : -0.13]}>
                  <ringGeometry args={[0.2, 0.25, 32]} />
                  <meshBasicMaterial color={color} transparent opacity={0.8} />
                </mesh>
              </group>
            ))
          )}
        </group>
      </Float>
      <Sparkles count={50} scale={6} size={2} speed={0.4} opacity={0.2} color={color} />
    </group>
  );
}

const carTraits = [
  { title: "Highway Therapy", desc: "There's something peaceful about long drives — especially early mornings or late-night highways with good music playing.", icon: "🚘" },
  { title: "Auto Expo Explorer", desc: "I genuinely enjoy visiting car exhibitions and auto expos. Seeing new launches, concept models, and upcoming innovations in person — never gets old.", icon: "🏁" },
  { title: "Detail Observer", desc: "From headlights to interiors, I appreciate the small design details. The craftsmanship, the curves, the personality of each car — it fascinates me.", icon: "📸" },
  { title: "Drive + Music = Perfect Combo", desc: "A good road, the right car, and a solid playlist — that's my idea of a perfect reset.", icon: "🎵" }
];

const dreamExperiences = [
  { text: "Drive a supercar at least once on a racetrack", color: "#facc15" },
  { text: "Take a long mountain road trip in an SUV", color: "#4ade80" },
  { text: "Attend a major international auto show someday", color: "#60a5fa" }
];

export default function Cars() {
  const [activeTrait, setActiveTrait] = useState(0);
  const [activeGarage, setActiveGarage] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: '#cars',
      start: 'top center',
      end: 'bottom center',
      scrub: true,
      onUpdate: (self) => setScrollProgress(self.progress),
    });
    return () => trigger.kill();
  }, []);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="car-section w-full relative z-[1] max-w-[1200px] mx-auto flex flex-col gap-24 py-20"
    >
      <motion.div variants={itemVariants} className="text-center w-full max-w-4xl mx-auto mb-[-2rem]">
        <h2 className="mb-6 text-6xl md:text-7xl font-black font-outfit tracking-tighter drop-shadow-xl text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-pink-600">Car Lover at Heart</h2>
        <p className="text-slate-300 leading-relaxed text-xl mb-4 font-light whitespace-pre-line">
          I've always loved cars — not just for driving,{'\n'}but for everything around them.{'\n\n'}
          The sound of an engine starting.{'\n'}
          The feeling of a long open highway.{'\n'}
          The excitement of seeing a new model revealed for the first time.{'\n\n'}
          For me, cars are not just machines.{'\n'}
          They're experiences.
        </p>
      </motion.div>

      <div className="flex flex-col md:flex-row-reverse items-center gap-12 w-full">
        <div className="w-full md:w-1/2 flex flex-col z-10 pl-0 md:pl-12">
          <h2 className="text-accent-car mb-2 text-5xl font-outfit font-black tracking-tight drop-shadow-lg">Why Cars Excite Me</h2>

          <div className="flex flex-col gap-6 mt-8">
            {carTraits.map((trait, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                onMouseEnter={() => setActiveTrait(index)}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-500 border ${activeTrait === index ? 'bg-white/10 border-accent-car/50 shadow-[0_0_30px_rgba(239,68,68,0.15)] scale-105' : 'bg-black/20 border-white/5 hover:bg-white/5 opacity-60 hover:opacity-100'}`}
              >
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-3xl filter drop-shadow-md">{trait.icon}</span>
                  <h3 className={`text-2xl font-bold font-outfit transition-colors duration-300 ${activeTrait === index ? 'text-white' : 'text-gray-400'}`}>{trait.title}</h3>
                </div>
                <AnimatePresence>
                  {activeTrait === index && (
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

        <div className="w-full md:w-1/2 h-[600px] relative rounded-[40px] bg-gradient-to-tr from-[#171717]/80 to-[#1e1b4b]/40 border border-white/5 shadow-2xl overflow-hidden mt-12 md:mt-0">
          <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
            <fog attach="fog" args={['#0a0f23', 10, 60]} />
            <ambientLight intensity={0.3} />
            <CarShowcaseModel activeItem={activeTrait} scrollProgress={scrollProgress} />
            <Environment preset="city" />
          </Canvas>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-12 w-full pt-16 border-t border-white/10">
        <div className="w-full md:w-1/2 flex flex-col z-10 pr-0 md:pr-12">
          <h3 className="text-white mb-2 text-4xl font-outfit font-black tracking-tighter">Dream Experiences</h3>
          <p className="text-text-muted mb-8 text-xl font-light">One day, I will...</p>

          <div className="flex flex-col gap-4">
            {dreamExperiences.map((exp, index) => (
              <div
                key={index}
                onMouseEnter={() => setActiveGarage(index)}
                className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 border-l-4 bg-black/40 ${activeGarage === index ? 'opacity-100 scale-105 shadow-xl' : 'opacity-50 hover:opacity-80'}`}
                style={{ borderLeftColor: exp.color }}
              >
                <p className="text-lg font-outfit text-white leading-relaxed">{exp.text}</p>
              </div>
            ))}
          </div>

          <p className="text-slate-400 text-base font-light mt-10 italic">
            Because for me, it's never just about speed — it's about the journey.
          </p>
        </div>

        <div className="w-full md:w-1/2 h-[450px] relative rounded-[40px] bg-black/60 border border-white/5 overflow-hidden">
          <Canvas camera={{ position: [0, 2, 8], fov: 40 }}>
            <ambientLight intensity={0.8} />
            <spotLight position={[5, 10, 5]} intensity={1.5} angle={0.2} penumbra={1} color="#ffffff" />
            <GarageModel activeIndex={activeGarage} />
            <ContactShadows position={[0, -1, 0]} opacity={0.8} scale={15} blur={1.5} far={2} color="#000000" />
            <Environment preset="city" />
          </Canvas>
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
        </div>
      </div>
    </motion.div>
  );
}
