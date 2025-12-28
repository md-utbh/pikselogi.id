'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import GlitchButton from '../GlitchButton';

// SVG Icons for social media
const InstagramIcon = () => (
  <svg
    className="w-5 h-5"
    fill="currentColor"
    viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const GitHubIcon = () => (
  <svg
    className="w-5 h-5"
    fill="currentColor"
    viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const BehanceIcon = () => (
  <svg
    className="w-5 h-5"
    fill="currentColor"
    viewBox="0 0 24 24">
    <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z" />
  </svg>
);

const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com/pikselogi', icon: InstagramIcon },
  { label: 'GitHub', href: 'https://github.com/pikselogi', icon: GitHubIcon },
  { label: 'Behance', href: 'https://behance.net/pikselogi', icon: BehanceIcon },
];

interface FooterProps {
  showCTA?: boolean;
}

export default function Footer({ showCTA = true }: FooterProps) {
  return (
    <footer
      id="contact"
      className="relative pt-20 md:pt-32 pb-24 lg:pb-12 px-6">
      {/* Top pixelated border */}
      <div className="pixel-divider absolute top-0 left-6 right-6" />

      <div className="max-w-7xl mx-auto">
        {/* CTA Section - Only show if showCTA is true */}
        {showCTA && (
          <motion.div
            className="text-center mb-16 md:mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>
            <span className="text-[#0052D4] text-sm font-mono uppercase tracking-widest">Let&apos;s Create Together</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold mt-4 mb-6">
              Ready to Start
              <br />
              <span className="text-gradient">Your Project?</span>
            </h2>
            <p className="text-[#94A3B8] text-base md:text-lg max-w-xl mx-auto mb-8">Let&apos;s transform your vision into a stunning digital reality. Reach out and let&apos;s discuss your next big idea.</p>
            <GlitchButton
              variant="gradient"
              size="lg"
              href="mailto:hello@pikselogi.com">
              Start a Conversation
            </GlitchButton>
          </motion.div>
        )}

        {/* Footer Content */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 mb-12">
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo-secondary.png"
                alt="Pikselogi Logo"
                width={48}
                height={48}
                className="w-12 h-12 object-contain drop-shadow-[0_0_10px_rgba(0,82,212,0.5)]"
              />
              <span className="font-display text-xl font-bold text-white">Pikselogi</span>
            </div>
            <p className="text-[#64748B] text-sm">Crafting Digital Logic.</p>
          </div>

          {/* Connect / Social Links */}
          <div className="text-center md:text-right">
            <h4 className="font-semibold text-white mb-4">Connect</h4>
            <ul className="flex items-center gap-6">
              {socialLinks.map((link) => {
                const IconComponent = link.icon;
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-[#94A3B8] hover:text-[#0052D4] transition-colors"
                      title={link.label}>
                      <IconComponent />
                      <span className="hidden sm:inline text-sm">{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#64748B] text-sm">© 2025 Pikselogi. All Rights Reserved.</p>
          <p className="text-[#64748B] text-sm font-mono">Design. Code. Logic.</p>
        </div>
      </div>

      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(0, 82, 212, 0.15) 0%, transparent 70%)',
        }}
      />
    </footer>
  );
}
