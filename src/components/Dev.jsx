import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows, Environment, MeshTransmissionMaterial, Stars, Html } from '@react-three/drei';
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

// DEV Showcase Model
function DevShowcaseModel({ activeItem }) {
  const meshRef = useRef();
  
  let targetColor = '#3b82f6'; 
  let targetGeometry = 'octahedron';
  
  switch(activeItem) {
    case 0: // Logical Thinker
      targetColor = '#3b82f6';
      targetGeometry = 'octahedron';
      break;
    case 1: // Problem Solver
      targetColor = '#8b5cf6';
      targetGeometry = 'tetrahedron';
      break;
    case 2: // UI Perfectionist
      targetColor = '#ec4899';
      targetGeometry = 'icosahedron';
      break;
    case 3: // System Architect
      targetColor = '#14b8a6';
      targetGeometry = 'dodecahedron';
      break;
  }

  const [color] = useState(() => new THREE.Color(targetColor));

  useFrame((state, delta) => {
    meshRef.current.rotation.x += delta * 0.8;
    meshRef.current.rotation.y += delta * 1.2;
    color.lerp(new THREE.Color(targetColor), 0.05);
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      {/* Solid Inner Core */}
      <mesh ref={meshRef} scale={1.2}>
        {targetGeometry === 'octahedron' && <octahedronGeometry args={[1, 0]} />}
        {targetGeometry === 'tetrahedron' && <tetrahedronGeometry args={[1.2, 0]} />}
        {targetGeometry === 'icosahedron' && <icosahedronGeometry args={[1, 0]} />}
        {targetGeometry === 'dodecahedron' && <dodecahedronGeometry args={[1, 0]} />}
        
        <meshPhysicalMaterial 
          color={color} 
          roughness={0.1} 
          metalness={0.5} 
          transmission={0.9} 
          thickness={0.5}
          emissive={color}
          emissiveIntensity={0.2}
        />
        
        {/* Outer Wireframe */}
        <mesh scale={1.1}>
          {targetGeometry === 'octahedron' && <octahedronGeometry args={[1, 0]} />}
          {targetGeometry === 'tetrahedron' && <tetrahedronGeometry args={[1.2, 0]} />}
          {targetGeometry === 'icosahedron' && <icosahedronGeometry args={[1, 0]} />}
          {targetGeometry === 'dodecahedron' && <dodecahedronGeometry args={[1, 0]} />}
          <meshBasicMaterial color="#ffffff" wireframe={true} transparent opacity={0.15} />
        </mesh>
      </mesh>
    </Float>
  );
}

// Tech Stack Orbital System
function TechOrbitSystem({ activeIndex }) {
  const coreRef = useRef();
  const groupRef = useRef();

  useFrame((state, delta) => {
    groupRef.current.rotation.y += delta * 0.2;
    coreRef.current.rotation.x -= delta * 0.5;
  });

  const nodes = [
    { radius: 6, speed: 0.5, color: '#facc15' }, // Auth
    { radius: 7, speed: 0.3, color: '#4ade80' }, // REST APIs
    { radius: 8, speed: 0.4, color: '#60a5fa' }, // DB Design
    { radius: 9, speed: 0.2, color: '#db2777' }, // Fluid Anim
    { radius: 10, speed: 0.35, color: '#a855f7' } // Cloud
  ];

  return (
    <group position={[0, -2, 0]}>
      {/* Central Core */}
      <mesh ref={coreRef} position={[0, 2, 0]}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshStandardMaterial color="#0f172a" emissive="#3b82f6" emissiveIntensity={0.4} />
      </mesh>

      <group ref={groupRef}>
        {nodes.map((node, i) => {
          const isActive = activeIndex === i;
          return (
            <mesh 
              key={i} 
              position={[Math.cos((Math.PI * 2 / 5) * i) * node.radius, 2 + Math.sin(i) * 1.5, Math.sin((Math.PI * 2 / 5) * i) * node.radius]}
              scale={isActive ? 2 : 1}
            >
              <sphereGeometry args={[0.4, 16, 16]} />
              <meshStandardMaterial 
                color={node.color} 
                emissive={node.color} 
                emissiveIntensity={isActive ? 2 : 0.5} 
              />
              {/* Orbital rings */}
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[node.radius - 0.02, node.radius + 0.02, 64]} />
                <meshBasicMaterial color={node.color} transparent opacity={isActive ? 0.3 : 0.05} side={THREE.DoubleSide} />
              </mesh>
            </mesh>
          )
        })}
      </group>
    </group>
  );
}

const devTraits = [
  { title: "Logical Thinker", desc: "Breaking down complex problems into manageable step-by-step algorithms.", icon: "🧠" },
  { title: "Problem Solver", desc: "Enjoy diving deep into stack traces to figure out exactly why it broke.", icon: "🛠️" },
  { title: "UI Perfectionist", desc: "Pixel pushing until the animations and layout feel just right.", icon: "✨" },
  { title: "System Architect", desc: "Planning how all the APIs, databases, and frontends talk to each other.", icon: "🏗️" }
];

const techStack = [
  { name: "Auth Systems", icon: "🔐" },
  { name: "REST APIs", icon: "📦" },
  { name: "Database Design", icon: "🗄️" },
  { name: "Fluid Animations", icon: "✨" },
  { name: "Scalable Cloud", icon: "☁️" }
];

export default function Dev() {
  const [activeTrait, setActiveTrait] = useState(0);
  const [activeTech, setActiveTech] = useState(null);

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="dev-section w-full relative z-[1] max-w-[1200px] mx-auto flex flex-col gap-24 py-20"
    >
      
      {/* Intro block */}
      <motion.div variants={itemVariants} className="text-center w-full max-w-4xl mx-auto">
        <h2 className="text-accent-dev mb-6 text-6xl font-black font-outfit tracking-tighter drop-shadow-xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">Full Stack Developer</h2>
        <p className="text-slate-300 leading-relaxed text-xl mb-4 font-light">
          Coding is the closest thing we have to magic. You start with a blank screen, type a few lines of logic, and suddenly you've built something that connects everyone.
        </p>
      </motion.div>

      {/* SECTION 1: Features Split */}
      <div className="flex flex-col md:flex-row items-center gap-12 w-full">
        {/* Left Side: Text List */}
        <div className="w-full md:w-1/2 flex flex-col z-10 pr-0 md:pr-12">
          <h3 className="text-white mb-2 text-4xl font-outfit font-black tracking-tighter shadow-sm">My Developer Ecosystem</h3>
          
          <div className="flex flex-col gap-6 mt-8">
            {devTraits.map((trait, index) => (
              <motion.div 
                key={index} 
                variants={itemVariants}
                onMouseEnter={() => setActiveTrait(index)}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-500 border ${activeTrait === index ? 'bg-white/10 border-accent-dev/50 shadow-[0_0_30px_rgba(59,130,246,0.15)] scale-105' : 'bg-black/20 border-white/5 hover:bg-white/5 opacity-60 hover:opacity-100'}`}
              >
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-3xl filter drop-shadow-md">{trait.icon}</span>
                  <h4 className={`text-2xl font-bold font-outfit transition-colors duration-300 ${activeTrait === index ? 'text-white' : 'text-gray-400'}`}>{trait.title}</h4>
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

        {/* Right Side: 3D Canvas */}
        <div className="w-full md:w-1/2 h-[600px] relative rounded-[40px] bg-gradient-to-tr from-[#0f172a]/80 to-[#1e1b4b]/40 border border-blue-500/20 shadow-2xl overflow-hidden mt-12 md:mt-0">
          <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#ffffff" />
            <DevShowcaseModel activeItem={activeTrait} />
            <ContactShadows position={[0, -3.5, 0]} opacity={0.6} scale={15} blur={2.5} far={4} color="#3b82f6" />
            <Environment preset="city" />
            <Stars radius={50} depth={20} count={500} factor={4} saturation={0} fade />
          </Canvas>
          {/* <div className="absolute top-8 right-8 text-blue-400/20 font-mono text-sm tracking-widest uppercase text-right">SYSTEM CORE<br/>ACTIVE</div> */}
        </div>
      </div>

      {/* SECTION 2: Architecture Setup Split */}
      <div className="flex flex-col md:flex-row-reverse items-center gap-12 w-full pt-16 border-t border-white/10">
        
        <div className="w-full md:w-1/2 flex flex-col z-10 pl-0 md:pl-12">
          <h3 className="text-white mb-2 text-4xl font-outfit font-black tracking-tighter">What I Enjoy Building</h3>
          <p className="text-text-muted mb-8 text-xl font-light">The foundational stack.</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {techStack.map((tech, index) => (
              <div 
                key={index}
                onMouseEnter={() => setActiveTech(index)}
                onMouseLeave={() => setActiveTech(null)}
                className={`p-4 rounded-xl cursor-pointer transition-all duration-300 border ${activeTech === index ? 'bg-blue-600/20 border-blue-400 scale-105 shadow-[0_0_15px_rgba(59,130,246,0.2)]' : 'bg-black/40 border-white/5 opacity-60 hover:opacity-100'}`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{tech.icon}</span>
                  <span className={`font-bold font-outfit ${activeTech === index ? 'text-white' : 'text-gray-300'}`}>{tech.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full md:w-1/2 h-[500px] relative rounded-[40px] bg-black/80 border border-white/5 overflow-hidden">
          <Canvas camera={{ position: [0, 8, 15], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <spotLight position={[5, 10, 5]} intensity={1.5} angle={0.2} penumbra={1} color="#ffffff" />
            <TechOrbitSystem activeIndex={activeTech} />
            <Environment preset="night" />
          </Canvas>
        </div>
        
      </div>
      
    </motion.div>
  );
}
