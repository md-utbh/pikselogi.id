'use client';

import { motion } from 'framer-motion';

export default function WorkHero() {
  return (
    <section className="relative pt-32 pb-12 md:pt-40 md:pb-16 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <motion.span
          className="text-[#0052D4] text-sm font-mono uppercase tracking-widest"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}>
          Our Portfolio
        </motion.span>

        <motion.h1
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mt-4 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}>
          Selected <span className="text-gradient">Works</span>
        </motion.h1>

        <motion.p
          className="text-[#94A3B8] text-base md:text-lg max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}>
          Empowering Indonesian MSMEs with strategic design and digital solutions.
        </motion.p>
      </div>
    </section>
  );
}
