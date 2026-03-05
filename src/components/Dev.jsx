import React from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 100, damping: 22 }
  }
};

const lineDraw = {
  hidden: { scaleY: 0 },
  visible: {
    scaleY: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.15 }
  }
};

const devValues = [
  "Clear communication over clever code",
  "Team success over individual credit",
  "Continuous learning over comfort",
  "Building things people actually enjoy using"
];

export default function Dev() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="dev-section w-full relative z-[1] max-w-[1200px] mx-auto flex flex-col gap-24 py-20"
    >
      <motion.div variants={itemVariants} className="text-center w-full max-w-4xl mx-auto">
        <h2 className="text-accent-dev mb-4 text-5xl md:text-6xl font-black font-outfit tracking-tighter drop-shadow-xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">
          What I Build
        </h2>
        <p className="text-slate-400 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
          I've spent years building things from nothing but ideas. What I love most isn't the code — it's solving problems that make someone's day easier.
        </p>
      </motion.div>

      <motion.div variants={itemVariants} className="w-full max-w-2xl mx-auto">
        <p className="text-slate-500 text-sm font-medium tracking-widest uppercase mb-8 text-center">
          What I Value as a Developer
        </p>
        <ul className="flex flex-col gap-3">
          {devValues.map((value, index) => (
            <motion.li
              key={index}
              variants={itemVariants}
              className="relative pl-6 py-4 rounded-xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] hover:border-blue-500/20 transition-colors duration-300 overflow-hidden"
            >
              <motion.span
                variants={lineDraw}
                className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full origin-top"
                style={{ transformOrigin: 'top' }}
              />
              <span className="text-blue-400/90 font-mono text-base tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="text-slate-200 text-lg font-light ml-3">{value}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}
