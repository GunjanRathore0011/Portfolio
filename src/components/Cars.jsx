import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows, Environment, MeshTransmissionMaterial, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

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

// Centralized dynamic car feature showcase model
function CarShowcaseModel({ activeItem }) {
  const meshRef = useRef();
  
  // Define target states
  let targetColor = '#ef4444'; 
  let targetGeometry = 'torusKnot';
  let speed = 2;
  
  switch(activeItem) {
    case 0: // Speed
      targetColor = '#ef4444';
      targetGeometry = 'torusKnot';
      speed = 4;
      break;
    case 1: // Engineering
      targetColor = '#eab308';
      targetGeometry = 'cylinder';
      speed = 1;
      break;
    case 2: // Design
      targetColor = '#a855f7';
      targetGeometry = 'icosahedron';
      speed = 2;
      break;
    case 3: // Electric
      targetColor = '#3b82f6';
      targetGeometry = 'octahedron';
      speed = 3;
      break;
  }

  const [color] = useState(() => new THREE.Color(targetColor));

  useFrame((state, delta) => {
    meshRef.current.rotation.x += delta * 0.5 * speed;
    meshRef.current.rotation.y += delta * 0.8 * speed;
    color.lerp(new THREE.Color(targetColor), 0.05);
  });

  return (
    <Float speed={speed} rotationIntensity={2} floatIntensity={1.5}>
      <mesh ref={meshRef} scale={1.2}>
        {targetGeometry === 'torusKnot' && <torusKnotGeometry args={[0.8, 0.3, 100, 16]} />}
        {targetGeometry === 'cylinder' && <cylinderGeometry args={[1, 1, 2, 32]} />}
        {targetGeometry === 'icosahedron' && <icosahedronGeometry args={[1.2, 0]} />}
        {targetGeometry === 'octahedron' && <octahedronGeometry args={[1.5, 0]} />}
        <MeshTransmissionMaterial 
          samples={16}
          resolution={512}
          thickness={0.5}
          roughness={0.1}
          anisotropy={1}
          color={color}
          envMapIntensity={1}
        />
      </mesh>
    </Float>
  );
}

// Dream Garage Premium Showcase
function GarageModel({ activeIndex }) {
  const groupRef = useRef();
  
  let targetColor = '#facc15';
  let isSUV = false;
  switch(activeIndex) {
    case 0: targetColor = '#facc15'; break; // Lambo
    case 1: targetColor = '#4ade80'; isSUV = true; break; // Defender
    case 2: targetColor = '#60a5fa'; break; // Porsche
  }
  const [color] = useState(() => new THREE.Color(targetColor));

  useFrame((state, delta) => {
    groupRef.current.rotation.y += delta * 0.3; // Podium slow rotation
    color.lerp(new THREE.Color(targetColor), 0.1);
  });

  return (
    <group ref={groupRef}>
      
      {/* Showroom Podium */}
      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[2.8, 3.0, 0.2, 64]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Glowing Neon Ring around the podium */}
      <mesh position={[0, -1.09, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.5, 2.55, 64]} />
        <meshBasicMaterial color={color} transparent opacity={0.6} />
      </mesh>

      {/* The Abstract Car Geometry */}
      <Float speed={2} rotationIntensity={0} floatIntensity={0.5}>
        <group position={[0, isSUV ? 0 : -0.2, 0]}>
          
          {/* Main Chassis */}
          <RoundedBox args={[3.2, isSUV ? 0.9 : 0.5, 1.6]} radius={0.15} smoothness={4} position={[0, 0.4, 0]}>
             <meshPhysicalMaterial 
               color={color} 
               metalness={0.9} 
               roughness={0.1} 
               clearcoat={1.0} 
               clearcoatRoughness={0.1} 
             />
          </RoundedBox>
          
          {/* Cabin / Glass Roof */}
          <RoundedBox args={[isSUV ? 1.8 : 1.2, 0.4, 1.3]} radius={0.1} smoothness={4} position={[isSUV ? 0 : -0.3, isSUV ? 1.05 : 0.85, 0]}>
             <meshPhysicalMaterial 
               color="#000000" 
               metalness={1.0} 
               roughness={0.0} 
               clearcoat={1.0} 
             />
          </RoundedBox>

          {/* Aggressive Headlights (Neon Strip) */}
          <mesh position={[1.61, 0.4, 0]}>
             <boxGeometry args={[0.05, 0.08, 1.4]} />
             <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[1.62, 0.4, 0]}>
             <boxGeometry args={[0.06, 0.12, 1.5]} />
             <meshBasicMaterial color="#ffffff" transparent opacity={0.3} />
          </mesh>

          {/* Cyberpunk Taillights */}
          <mesh position={[-1.61, 0.5, 0]}>
             <boxGeometry args={[0.05, 0.08, 1.4]} />
             <meshBasicMaterial color="#ef4444" />
          </mesh>
          <mesh position={[-1.62, 0.5, 0]}>
             <boxGeometry args={[0.06, 0.12, 1.5]} />
             <meshBasicMaterial color="#ef4444" transparent opacity={0.3} />
          </mesh>

          {/* Abstract Cyber Wheels */}
          {[-1.0, 1.0].map((x) => 
            [-0.85, 0.85].map((z) => (
              <group key={`${x}-${z}`} position={[x*1.1, 0, z]}>
                <mesh rotation={[Math.PI/2, 0, 0]}>
                  <cylinderGeometry args={[0.4, 0.4, 0.25, 32]} />
                  <meshStandardMaterial color="#0a0a0a" roughness={0.9} />
                </mesh>
                {/* Glowing Rim Inner */}
                <mesh position={[0, 0, z > 0 ? 0.13 : -0.13]}>
                   <ringGeometry args={[0.2, 0.25, 32]} />
                   <meshBasicMaterial color={color} transparent opacity={0.8} />
                </mesh>
              </group>
            ))
          )}
        </group>
      </Float>

      {/* Atmospheric Showroom Dust Sparkles */}
      <Sparkles count={50} scale={6} size={2} speed={0.4} opacity={0.2} color={color} />
    </group>
  );
}


const carTraits = [
  { title: "Speed Lover", desc: "Adrenaline rushes and 0-100 times are what I wake up for.", icon: "⚡" },
  { title: "Engineering Nerd", desc: "Obsessed with engines, aerodynamics, and performance tuning.", icon: "🔧" },
  { title: "Design Appreciator", desc: "Beautiful curves and aggressive stances. Cars are rolling art.", icon: "🎨" },
  { title: "Electric Future", desc: "Fascinated by the insane instant torque of modern electric vehicles.", icon: "🔋" }
];

const garageCars = [
  { name: "Lamborghini Huracan", features: ["V10 Engine", "Supercar", "AWD"], color: "#facc15" },
  { name: "Land Rover Defender", features: ["4x4", "SUV", "Off-Road"], color: "#4ade80" },
  { name: "Porsche 911 GT3", features: ["Track", "Precision", "Flat-6"], color: "#60a5fa" }
];

export default function Cars() {
  const [activeTrait, setActiveTrait] = useState(0);
  const [activeGarage, setActiveGarage] = useState(0);

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="car-section w-full relative z-[1] max-w-[1200px] mx-auto flex flex-col gap-24 py-20"
    >
      
      {/* Intro block */}
      <motion.div variants={itemVariants} className="text-center w-full max-w-4xl mx-auto mb-[-2rem]">
        <h2 className="mb-6 text-6xl md:text-7xl font-black font-outfit tracking-tighter drop-shadow-xl text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-pink-600">Automotive Enthusiast</h2>
        <p className="text-slate-300 leading-relaxed text-xl mb-4 font-light">
          Machines with souls. From the screaming naturally aspirated engines of the golden era to the brutal instant torque of the electric future, the engineering behind speed is pure art.
        </p>
      </motion.div>

      {/* SECTION 1: Features Split */}
      <div className="flex flex-col md:flex-row-reverse items-center gap-12 w-full">
        {/* Right side Text: Reversed from Foodie for layout rhythm */}
        <div className="w-full md:w-1/2 flex flex-col z-10 pl-0 md:pl-12">
          <h2 className="text-accent-car mb-2 text-5xl font-outfit font-black tracking-tight drop-shadow-lg">Why Machines Fascinate Me</h2>
          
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

        {/* Left Side: 3D Canvas */}
        <div className="w-full md:w-1/2 h-[600px] relative rounded-[40px] bg-gradient-to-tr from-[#171717]/80 to-[#1e1b4b]/40 border border-white/5 shadow-2xl overflow-hidden mt-12 md:mt-0">
          <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#ffffff" />
            <CarShowcaseModel activeItem={activeTrait} />
            <ContactShadows position={[0, -3.5, 0]} opacity={0.6} scale={15} blur={2.5} far={4} color="#000000" />
            <Environment preset="city" />
          </Canvas>
          {/* <div className="absolute bottom-8 left-8 text-white/20 font-outfit font-bold text-6xl opacity-20 blur-sm">0{activeTrait + 1}</div> */}
        </div>
      </div>

      {/* SECTION 2: Dream Garage Split */}
      <div className="flex flex-col md:flex-row items-center gap-12 w-full pt-16 border-t border-white/10">
        <div className="w-full md:w-1/2 flex flex-col z-10 pr-0 md:pr-12">
          <h3 className="text-white mb-2 text-4xl font-outfit font-black tracking-tighter">Dream Garage Setup</h3>
          <p className="text-text-muted mb-8 text-xl font-light">Interactive 3D Inspection</p>
          
          <div className="flex flex-col gap-4">
            {garageCars.map((car, index) => (
              <div 
                key={index}
                onMouseEnter={() => setActiveGarage(index)}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border-l-4 bg-black/40 ${activeGarage === index ? 'opacity-100 scale-105 shadow-xl' : 'opacity-50 hover:opacity-80'}`}
                style={{ borderLeftColor: car.color }}
              >
                <h4 className="text-2xl font-bold font-outfit text-white mb-3">{car.name}</h4>
                <div className="flex gap-3">
                  {car.features.map(f => (
                    <span key={f} className="bg-white/10 px-3 py-1 rounded-full text-xs text-gray-300">{f}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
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
