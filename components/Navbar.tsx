'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';

const navLinks = [
  { label: 'Works', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
];

// Dropdown chevron icon
const ChevronIcon = ({ isOpen }: { isOpen: boolean }) => (
  <motion.svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    animate={{ rotate: isOpen ? 180 : 0 }}
    transition={{ duration: 0.3 }}>
    <polyline points="6 9 12 15 18 9" />
  </motion.svg>
);

export default function Navbar() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCtaHovered, setIsCtaHovered] = useState(false);

  return (
    <>
      {/* Desktop Navbar */}
      <motion.header
        className="fixed top-6 left-0 right-0 z-50 hidden lg:flex justify-center px-6"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}>
        <nav className="glass-pixel rounded-full px-2 py-2">
          <ul className="flex items-center gap-1">
            {/* Logo - Wordmark text */}
            <li className="px-4">
              <Link
                href="/"
                className="font-display font-bold text-lg text-gradient">
                Pikselogi
              </Link>
            </li>

            {/* Divider */}
            <li className="w-px h-6 bg-white/10" />

            {/* Nav Links */}
            {navLinks.map((link, index) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="relative block px-4 py-2 text-sm font-medium text-[#94A3B8] hover:text-white transition-colors duration-300"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}>
                  {hoveredIndex === index && (
                    <motion.span
                      className="absolute inset-0 rounded-full bg-white/5"
                      layoutId="navHover"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              </li>
            ))}

            {/* CTA Button - Consultation with strong glitch effect */}
            <li className="pl-2">
              <Link
                href="/#contact"
                className="relative block px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-[#0052D4] to-[#FF4500] rounded-full overflow-hidden"
                onMouseEnter={() => setIsCtaHovered(true)}
                onMouseLeave={() => setIsCtaHovered(false)}>
                {/* Default text */}
                <motion.span
                  className="relative z-10 block"
                  animate={{ opacity: isCtaHovered ? 0 : 1, y: isCtaHovered ? -20 : 0 }}
                  transition={{ duration: 0.15 }}>
                  Consultation
                </motion.span>
                {/* Hover text with glitch */}
                <motion.span
                  className="absolute inset-0 flex items-center justify-center font-bold"
                  animate={{ opacity: isCtaHovered ? 1 : 0, y: isCtaHovered ? 0 : 20 }}
                  transition={{ duration: 0.15 }}>
                  Free!
                </motion.span>
                {/* Glitch RGB layers */}
                <AnimatePresence>
                  {isCtaHovered && (
                    <>
                      <motion.span
                        className="absolute inset-0 flex items-center justify-center font-bold text-cyan-400 mix-blend-screen"
                        initial={{ opacity: 0, x: 0 }}
                        animate={{ opacity: [0, 0.8, 0.4, 0.8, 0], x: [-3, 2, -2, 3, 0] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, repeat: Infinity }}>
                        Free!
                      </motion.span>
                      <motion.span
                        className="absolute inset-0 flex items-center justify-center font-bold text-red-400 mix-blend-screen"
                        initial={{ opacity: 0, x: 0 }}
                        animate={{ opacity: [0, 0.6, 0.3, 0.6, 0], x: [3, -2, 2, -3, 0] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, repeat: Infinity, delay: 0.05 }}>
                        Free!
                      </motion.span>
                    </>
                  )}
                </AnimatePresence>
              </Link>
            </li>
          </ul>
        </nav>
      </motion.header>

      {/* Mobile/Tablet Navbar - Compact design */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 lg:hidden"
        style={{ width: '100%', maxWidth: '100vw' }}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}>
        <nav className="glass-pixel mx-3 mt-3 rounded-2xl px-3 py-2.5">
          <div className="flex items-center justify-between">
            {/* Logo - Wordmark text (consistent across all devices) */}
            <Link
              href="/"
              className="font-display font-bold text-sm text-gradient">
              Pikselogi
            </Link>

            {/* Right side: Dropdown Icon + CTA Button */}
            <div className="flex items-center gap-1.5">
              {/* Dropdown Icon - LEFT of button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-white"
                aria-label="Toggle menu">
                <ChevronIcon isOpen={isMenuOpen} />
              </button>

              {/* CTA Button - Compact for mobile */}
              <Link
                href="/#contact"
                className="px-2.5 py-1.5 text-[10px] font-semibold text-white bg-gradient-to-r from-[#0052D4] to-[#FF4500] rounded-full">
                Consultation
              </Link>
            </div>
          </div>

          {/* Dropdown Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                className="overflow-hidden"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}>
                <div className="pt-3 mt-3 border-t border-white/10">
                  <ul className="space-y-1">
                    {navLinks.map((link, index) => (
                      <motion.li
                        key={link.href}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.05 }}>
                        <Link
                          href={link.href}
                          onClick={() => setIsMenuOpen(false)}
                          className="block py-2.5 px-2 text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-white/5 rounded-lg transition-colors text-left">
                          {link.label}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.header>

      {/* Backdrop blur when menu is open */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsMenuOpen(false)}
            style={{
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              backgroundColor: 'rgba(11, 17, 32, 0.6)',
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
