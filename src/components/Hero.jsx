import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero({ onNavigate }) {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo('.hero-title', 
      { y: 50, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    )
    .fromTo('.tagline',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
      '-=0.5'
    )
    .fromTo('.nav-btn',
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, stagger: 0.2, ease: 'back.out(1.7)' },
      '-=0.3'
    );
  }, []);

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-center text-center p-8 relative z-10 w-full pointer-events-none" ref={containerRef}>
      <h1 className="hero-title pointer-events-auto" ref={textRef}>Prashant Chauhan</h1>
      <p className="tagline text-2xl text-text-muted font-light mb-12 max-w-[600px] pointer-events-auto">"Full Stack Developer | Food Explorer | Car Enthusiast"</p>
      
      <div className="flex flex-wrap justify-center gap-6 pointer-events-auto">
        <button onClick={() => onNavigate('foodie')} className="nav-btn foodie-btn">
          <span className="icon">🍔</span> <span>Foodie</span>
        </button>
        <button onClick={() => onNavigate('cars')} className="nav-btn car-btn">
          <span className="icon">🚗</span> <span>Car Explorer</span>
        </button>
        <button onClick={() => onNavigate('dev')} className="nav-btn dev-btn">
          <span className="icon">💻</span> <span>Developer</span>
        </button>
      </div>
    </section>
  );
}
