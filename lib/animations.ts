import { Variants } from 'framer-motion';

// Fade in from bottom animation
export const fadeInUp: Variants = {
  initial: {
    opacity: 0,
    y: 30,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

// Fade in with scale animation
export const fadeInScale: Variants = {
  initial: {
    opacity: 0,
    scale: 0.95,
  },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

// Stagger container for children
export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

// Pixelated dissolve effect (simulated)
export const pixelDissolve: Variants = {
  initial: {
    opacity: 0,
    filter: 'blur(4px)',
  },
  animate: {
    opacity: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    },
  },
};

// Glitch effect keyframes
export const glitchAnimation = {
  initial: { x: 0 },
  animate: {
    x: [0, -3, 2, -1, 3, 0],
    transition: {
      duration: 0.3,
      times: [0, 0.2, 0.4, 0.6, 0.8, 1],
    },
  },
};

// Parallax scroll config
export const parallaxConfig = {
  slow: { inputRange: [0, 1], outputRange: [0, 100] },
  medium: { inputRange: [0, 1], outputRange: [0, 200] },
  fast: { inputRange: [0, 1], outputRange: [0, 300] },
};

// Float animation
export const floatAnimation = {
  initial: { y: 0 },
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

// Pulse glow animation
export const pulseGlow = {
  initial: {
    boxShadow: '0 0 20px rgba(0, 82, 212, 0.3)',
  },
  animate: {
    boxShadow: ['0 0 20px rgba(0, 82, 212, 0.3)', '0 0 40px rgba(255, 69, 0, 0.4)', '0 0 20px rgba(0, 82, 212, 0.3)'],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

// Reveal from left animation
export const revealFromLeft: Variants = {
  initial: {
    opacity: 0,
    x: -50,
  },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

// Reveal from right animation
export const revealFromRight: Variants = {
  initial: {
    opacity: 0,
    x: 50,
  },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};
