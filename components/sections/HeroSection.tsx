'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import GlitchButton from '../GlitchButton';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Parallax effects
  const cardY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const logoY = useTransform(scrollYProgress, [0, 1], [0, 250]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-0">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120] via-[#0B1120] to-[#162032]" />

      {/* Logo behind glass with glow */}
      <motion.div
        className="absolute z-0 glow-logo"
        style={{ y: logoY }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}>
        <Image
          src="/logo.png"
          alt="Pikselogi Logo"
          width={300}
          height={300}
          className="w-48 h-48 md:w-72 md:h-72 lg:w-96 lg:h-96 object-contain opacity-60"
          priority
        />
      </motion.div>

      {/* Main Glass Card */}
      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-6"
        style={{ y: cardY, opacity }}>
        <motion.div
          className="glass-pixel rounded-3xl p-8 md:p-16 text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 60px rgba(0, 82, 212, 0.2)',
          }}>
          {/* Headline */}
          <motion.h1
            className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-4 md:mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}>
            <span className="text-gradient">Design.</span> <span className="text-white">Code.</span> <span className="text-gradient">Logic.</span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            className="text-[#94A3B8] text-lg md:text-xl lg:text-2xl mb-8 md:mb-12 font-light"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}>
            Crafting Digital Logic.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}>
            <GlitchButton
              variant="gradient"
              size="lg"
              href="#works">
              View Our Work
            </GlitchButton>
            <GlitchButton
              variant="outline"
              size="lg"
              href="#contact">
              Get In Touch
            </GlitchButton>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.5 },
          y: { duration: 2, repeat: Infinity, delay: 1.5 },
        }}>
        <div className="flex flex-col items-center gap-2 text-[#64748B]">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-[#64748B] to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
