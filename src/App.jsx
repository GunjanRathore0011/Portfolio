import React, { useRef, useEffect } from 'react';
import Hero from './components/Hero';
import Foodie from './components/Foodie';
import Cars from './components/Cars';
import Dev from './components/Dev';
import ThreeScene from './components/ThreeScene';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

function App() {
  const navigateTo = (sectionId) => {
    gsap.to(window, {
      duration: 1.2,
      scrollTo: { y: `#${sectionId}`, offsetY: 0 },
      ease: "power3.inOut"
    });
  };

  return (
    <div className="portfolio-container" style={{ position: 'relative' }}>
      <ThreeScene />
      <Hero onNavigate={navigateTo} />
      
      <section id="foodie" className="min-h-screen flex flex-col justify-center items-center text-center p-8 relative z-10 w-full">
        <Foodie />
      </section>

      <section id="cars" className="min-h-screen flex flex-col justify-center items-center text-center p-8 relative z-10 w-full">
        <Cars />
      </section>

      <section id="dev" className="min-h-screen flex flex-col justify-center items-center text-center p-8 relative z-10 w-full">
        <Dev />
      </section>
    </div>
  );
}

export default App;
