'use client';

import { motion } from 'framer-motion';

export default function AboutHero() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center pt-24 md:pt-32 pb-12 px-6">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120] via-[#0B1120] to-[#162032]" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.span
          className="text-[#0052D4] text-sm font-mono uppercase tracking-widest"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}>
          About Pikselogi
        </motion.span>

        <motion.h1
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mt-4 mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}>
          Small Team, <span className="text-gradient">Big Impact.</span>
        </motion.h1>

        <motion.p
          className="text-[#94A3B8] text-lg md:text-xl max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}>
          We are your digital partners, not just vendors. Together, we build meaningful digital experiences.
        </motion.p>
      </div>
    </section>
  );
}
