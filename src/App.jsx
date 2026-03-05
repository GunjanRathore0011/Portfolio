import React, { useState, useEffect, useRef } from 'react';
import Hero from './components/Hero';
import Foodie from './components/Foodie';
import Travel from './components/Travel';
import Cars from './components/Cars';
import Dev from './components/Dev';
import BeyondWork from './components/BeyondWork';
import ThreeScene from './components/ThreeScene';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const SECTION_IDS = ['hero', 'foodie', 'travel', 'cars', 'dev', 'beyond'];

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const containerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const viewportCenter = window.innerHeight / 2;
      let closest = { id: 'hero', distance: Infinity };
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const sectionCenter = rect.top + rect.height / 2;
        const distance = Math.abs(sectionCenter - viewportCenter);
        if (distance < closest.distance) closest = { id, distance };
      });
      setActiveSection(closest.id);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigateTo = (sectionId) => {
    gsap.to(window, {
      duration: 1.2,
      scrollTo: { y: `#${sectionId}`, offsetY: 0 },
      ease: "power3.inOut"
    });
  };

  return (
    <div ref={containerRef} className="portfolio-container" style={{ position: 'relative' }}>
      <ThreeScene activeSection={activeSection} />
      <Hero onNavigate={navigateTo} />

      <section id="foodie" className="min-h-screen flex flex-col justify-center items-center text-center p-8 relative z-10 w-full">
        <Foodie />
      </section>

      <section id="travel" className="min-h-screen flex flex-col justify-center items-center text-center p-8 relative z-10 w-full">
        <Travel />
      </section>

      <section id="cars" className="min-h-screen flex flex-col justify-center items-center text-center p-8 relative z-10 w-full">
        <Cars />
      </section>

      <section id="dev" className="min-h-screen flex flex-col justify-center items-center text-center p-8 relative z-10 w-full">
        <Dev />
      </section>

      <section id="beyond" className="min-h-screen flex flex-col justify-center items-center p-8 relative z-10 w-full">
        <BeyondWork />
      </section>
    </div>
  );
}

export default App;
