import React, { useEffect, useRef, useState, useMemo } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

const NAME = 'Prashant Chauhan';

const HERO_EMOJIS = [
  { emoji: '🍜', x: '6%', y: '12%', size: 'text-2xl', d: 11, delay: 0 },
  { emoji: '🌶', x: '92%', y: '18%', size: 'text-xl', d: 9, delay: 1.2 },
  { emoji: '🍰', x: '14%', y: '82%', size: 'text-xl', d: 10, delay: 2.4 },
  { emoji: '🚗', x: '88%', y: '75%', size: 'text-2xl', d: 12, delay: 0.6 },
  { emoji: '🏎', x: '78%', y: '10%', size: 'text-lg', d: 8, delay: 3.1 },
  { emoji: '✈️', x: '20%', y: '22%', size: 'text-xl', d: 9.5, delay: 1.8 },
  { emoji: '🏔', x: '82%', y: '45%', size: 'text-lg', d: 10, delay: 0.3 },
  { emoji: '💻', x: '10%', y: '55%', size: 'text-xl', d: 8.5, delay: 2.0 },
  { emoji: '🍕', x: '50%', y: '8%', size: 'text-lg', d: 11, delay: 1.5 },
  { emoji: '🌍', x: '35%', y: '88%', size: 'text-xl', d: 9, delay: 0.9 },
  { emoji: '🛞', x: '65%', y: '85%', size: 'text-lg', d: 10, delay: 3.5 },
  { emoji: '⚡', x: '4%', y: '40%', size: 'text-lg', d: 8, delay: 2.8 },
  { emoji: '🗺', x: '95%', y: '55%', size: 'text-lg', d: 9.5, delay: 1.0 },
  { emoji: '🏙', x: '28%', y: '15%', size: 'text-lg', d: 10.5, delay: 3.8 },
  { emoji: '🍜', x: '72%', y: '90%', size: 'text-lg', d: 9, delay: 2.2 },
];

export default function Hero({ onNavigate }) {
  const sectionRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [hoveredBtn, setHoveredBtn] = useState(null);

  const x = useTransform(mouseX, [-0.5, 0.5], [-8, 8]);
  const y = useTransform(mouseY, [-0.5, 0.5], [-8, 8]);
  const taglineX = useTransform(mouseX, [-0.5, 0.5], [-4, 4]);
  const taglineY = useTransform(mouseY, [-0.5, 0.5], [-4, 4]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      mouseX.set((e.clientX - cx) / rect.width);
      mouseY.set((e.clientY - cy) / rect.height);
    };
    el.addEventListener('mousemove', onMove);
    return () => el.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="min-h-screen flex flex-col justify-center items-center text-center p-8 relative z-10 w-full pointer-events-none"
    >
      {/* Floating themed emojis */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {HERO_EMOJIS.map((p, i) => (
          <motion.span
            key={i}
            className={`absolute ${p.size} select-none`}
            style={{ left: p.x, top: p.y, opacity: 0.35 }}
            animate={{
              y: [0, -14, 8, -10, 0],
              x: [0, 8, -5, 4, 0],
              rotate: [0, 10, -8, 5, 0],
            }}
            transition={{ duration: p.d, repeat: Infinity, ease: 'easeInOut', delay: p.delay }}
          >
            {p.emoji}
          </motion.span>
        ))}
      </div>

      <div className="pointer-events-auto">
        <motion.h1
          className="hero-title mb-6 flex flex-wrap justify-center gap-1 md:gap-2"
          style={{ x, y }}
        >
          {NAME.split('').map((char, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
              animate={{
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
              }}
              transition={{
                delay: 0.5 + i * 0.04,
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          className="tagline text-2xl text-text-muted font-light mb-12 max-w-[600px] mx-auto"
          style={{ x: taglineX, y: taglineY }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          Human. Curious. Always Building.
        </motion.p>

        <motion.div
          className="flex flex-wrap justify-center gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.5 }}
        >
          {[
            { id: 'foodie', label: 'What fuels me', icon: '🍜', hint: 'foodie' },
            { id: 'travel', label: 'Where I wander', icon: '🌍', hint: 'travel' },
            { id: 'cars', label: 'What drives me', icon: '🚗', hint: 'cars' },
            { id: 'dev', label: 'What I build', icon: '💻', hint: 'dev' },
          ].map((btn) => (
            <motion.button
              key={btn.id}
              onClick={() => onNavigate(btn.id)}
              onMouseEnter={() => setHoveredBtn(btn.hint)}
              onMouseLeave={() => setHoveredBtn(null)}
              className={`nav-btn ${btn.hint}-btn relative overflow-visible`}
              whileHover={{ y: -8, scale: 1.05, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.span
                className="icon inline-block"
                animate={{ scale: hoveredBtn === btn.hint ? 1.2 : 1, rotate: hoveredBtn === btn.hint ? [0, -8, 8, 0] : 0 }}
                transition={{ duration: 0.3 }}
              >
                {btn.icon}
              </motion.span>
              <span>{btn.label}</span>
              {hoveredBtn === btn.hint && btn.hint === 'foodie' && (
                <motion.span
                  className="absolute -top-1 -right-1 text-lg opacity-80"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  🌶️
                </motion.span>
              )}
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
