import React from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 20 } }
};

export default function BeyondWork() {
  return (
    <motion.section 
      id="beyond"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="w-full relative z-[1] max-w-[800px] mx-auto flex flex-col gap-16 py-20 text-center"
    >
      <motion.h2 variants={itemVariants} className="text-5xl font-black font-outfit tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">
        🌱 Beyond Work
      </motion.h2>
      
      <motion.div variants={itemVariants} className="flex flex-col gap-6 text-slate-400 text-lg md:text-xl font-light leading-relaxed">
        <p>
          At the end of the day, I'm just someone curious about the world and always building something new.
        </p>
        <p>
          Outside code, food, and cars — I'm someone who values growth. I believe in staying curious, trying new things, improving 1% every day.
        </p>
        <p>
          Whether it's a recipe, a road trip, or a feature release — progress is what makes it exciting.
        </p>
      </motion.div>

      {/* Signature moment */}
      <motion.div
        variants={itemVariants}
        className="py-10 flex flex-col gap-2"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <p className="text-2xl md:text-3xl font-light text-slate-300 tracking-wide italic">
          Still exploring.<br />
          Still building.<br />
          Still curious.
        </p>
      </motion.div>

      {/* Closing */}
      <motion.div variants={itemVariants} className="pt-8 border-t border-white/10 flex flex-col gap-3">
        {/* <p className="text-xl font-bold font-outfit text-white tracking-tight">
        Thanks for taking the time to know me beyond technical standups.
        </p> */}
        <p className="text-slate-500 text-base font-light">
          Thanks for taking the time to know me beyond standups.
        </p>
      </motion.div>
    </motion.section>
  );
}
