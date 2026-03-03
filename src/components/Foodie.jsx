import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows, Environment, MeshTransmissionMaterial, MeshDistortMaterial, Sparkles } from '@react-three/drei';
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

// Premium Culinary Platter Showcase
function ShowcaseModel({ activeItem }) {
  const groupRef = useRef();
  const domeRef = useRef();
  const foodRef = useRef();
  
  let targetColor = '#ef4444'; 
  let targetDomeY = 0; // Dome height based on interaction
  
  switch(activeItem) {
    case 0: targetColor = '#ef4444'; targetDomeY = 1.5; break; // Spice (Hot Red, Dome fully open)
    case 1: targetColor = '#eab308'; targetDomeY = 0.8; break; // Street (Yellow, Dome moderately open)
    case 2: targetColor = '#f472b6'; targetDomeY = 1.2; break; // Dessert (Pink, Dome highly open)
    case 3: targetColor = '#10b981'; targetDomeY = 2.0; break; // Experimental (Green, Dome very open)
  }

  const [color] = useState(() => new THREE.Color(targetColor));

  useFrame((state, delta) => {
    groupRef.current.rotation.y += delta * 0.4; // Slowly rotate the whole platter
    foodRef.current.rotation.y += delta * 1.5; // Food rotates independently
    foodRef.current.rotation.x += delta * 0.8; 
    
    // Smoothly animate color and dome opening lid
    color.lerp(new THREE.Color(targetColor), 0.08);
    domeRef.current.position.y = THREE.MathUtils.lerp(domeRef.current.position.y, targetDomeY, 0.05);
  });

  return (
    <group ref={groupRef} position={[0, -0.8, 0]}>
      
      {/* Premium Dark Serving Platter */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[2.2, 2.4, 0.3, 64]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Platter Inner Golden Ring */}
      <mesh position={[0, 0.16, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.9, 2.0, 64]} />
        <meshBasicMaterial color="#d97706" />
      </mesh>

      {/* Glass Cloche (Dome) */}
      <group ref={domeRef} position={[0, 0, 0]}>
        <mesh position={[0, 0.15, 0]}>
          {/* A half sphere for the dome */}
          <sphereGeometry args={[2.0, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <MeshTransmissionMaterial 
            samples={16}
            resolution={512}
            thickness={0.5}
            roughness={0.1}
            chromaticAberration={0.05}
            anisotropy={1}
            distortion={0.2}
            distortionScale={0.5}
            temporalDistortion={0.1}
            color="#ffffff"
          />
        </mesh>
        {/* Cloche Golden Handle */}
        <mesh position={[0, 2.25, 0]}>
          <cylinderGeometry args={[0.2, 0.25, 0.3, 32]} />
          <meshStandardMaterial color="#d97706" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* Glowing Abstract Food Element */}
      <Float speed={3} rotationIntensity={0} floatIntensity={1}>
        <mesh ref={foodRef} position={[0, 1.0, 0]} scale={1.0}>
          {activeItem === 0 && <icosahedronGeometry args={[0.8, 8]} />}
          {activeItem === 1 && <torusKnotGeometry args={[0.5, 0.2, 128, 16]} />}
          {activeItem === 2 && <sphereGeometry args={[0.7, 64, 64]} />}
          {activeItem === 3 && <octahedronGeometry args={[0.8, 2]} />}
          
          <MeshDistortMaterial 
            color={color} 
            envMapIntensity={2} 
            clearcoat={1} 
            clearcoatRoughness={0.1} 
            metalness={0.5} 
            roughness={0.2} 
            distort={activeItem === 2 ? 0 : 0.4} 
            speed={4} 
          />
        </mesh>
      </Float>

      {/* Culinary Steam / Aroma Sparkles */}
      <Sparkles count={40} scale={3} size={4} speed={0.8} opacity={0.4} color={color} position={[0, 1.5, 0]} />
    </group>
  );
}

const foodTraits = [
  {
    title: "Spice Hunter",
    desc: "Always on the lookout for new spicy dishes to challenge my tastebuds.",
    icon: "🌶️"
  },
  {
    title: "Street Explorer",
    desc: "Discovering hidden local markets and authentic street vendors.",
    icon: "🏙️"
  },
  {
    title: "Dessert Lover",
    desc: "Because no meal is truly complete without something sweet at the end.",
    icon: "🍰"
  },
  {
    title: "Experimental Eater",
    desc: "Random dishes? Exotic ingredients? Count me in for the adventure.",
    icon: "🍽️"
  }
];

export default function Foodie() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="food-section w-full relative z-[1] max-w-[1200px] mx-auto flex flex-col gap-24 py-20"
    >
      
      {/* Intro block */}
      <motion.div variants={itemVariants} className="text-center w-full max-w-4xl mx-auto mb-[-2rem]">
        <h2 className="mb-6 text-6xl md:text-7xl font-black font-outfit tracking-tighter drop-shadow-xl text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">Culinary Explorer</h2>
        <p className="text-slate-300 leading-relaxed text-xl mb-4 font-light">
          Food is the universal language of connection. Whether it's discovering hidden street food stalls or experiencing meticulously plated fine dining, I travel the world one bite at a time.
        </p>
      </motion.div>

      {/* SECTION 1: Features Split */}
      <div className="flex flex-col md:flex-row items-center gap-12 w-full">
        {/* Left Side: Clean Typography List */}
        <div className="w-full md:w-1/2 flex flex-col z-10">
          <h2 className="text-accent-foodie mb-2 text-5xl font-outfit font-black tracking-tight drop-shadow-lg">How I Experience Food</h2>
          <p className="text-text-muted mb-12 text-xl font-light">My Food Personality Type</p>
          
          <div className="flex flex-col gap-6">
            {foodTraits.map((trait, index) => (
              <motion.div 
                key={index} 
                variants={itemVariants}
                onMouseEnter={() => setActiveIndex(index)}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-500 border ${activeIndex === index ? 'bg-white/10 border-accent-foodie/50 shadow-[0_0_30px_rgba(245,158,11,0.15)] scale-105 ml-4' : 'bg-black/20 border-white/5 hover:bg-white/5 opacity-60 hover:opacity-100'}`}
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

        {/* Right Side: 3D Canvas */}
        <div className="w-full md:w-1/2 h-[600px] relative rounded-[40px] bg-gradient-to-tr from-[#1e140a]/80 to-[#1e1b4b]/40 border border-orange-500/20 shadow-2xl overflow-hidden mt-12 md:mt-0">
          <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#ffffff" />
            <ShowcaseModel activeItem={activeIndex} />
            <ContactShadows position={[0, -3.5, 0]} opacity={0.6} scale={15} blur={2.5} far={4} color="#f59e0b" />
            <Environment preset="city" />
          </Canvas>
          
          {/* Decorative elements */}
          {/* <div className="absolute top-8 left-8 text-white/20 font-mono text-sm tracking-widest uppercase">Abstract Mapping</div> */}
          {/* <div className="absolute bottom-8 right-8 text-white/20 font-outfit font-bold text-6xl opacity-20 transition-all duration-500 blur-sm">0{activeIndex + 1}</div> */}
        </div>
      </div>
      
    </motion.div>
  );
}
