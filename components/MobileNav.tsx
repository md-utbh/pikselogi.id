'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';

const navItems = [
  { label: 'Works', href: '/#works', icon: '◈' },
  { label: 'About', href: '/about', icon: '◇' },
  { label: 'Services', href: '/services', icon: '◆' },
  { label: 'Contact', href: '/#contact', icon: '◈' },
];

export default function MobileNav() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <motion.nav
      className="fixed bottom-4 left-0 right-0 z-50 lg:hidden px-4"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.8 }}>
      <div className="glass-pixel rounded-2xl border border-white/10 max-w-md mx-auto">
        <ul className="flex items-center justify-around py-3 px-2">
          {navItems.map((item, index) => (
            <li
              key={item.href}
              className="relative">
              <Link
                href={item.href}
                className={`flex flex-col items-center gap-1 px-3 py-2 transition-colors duration-300 ${activeIndex === index ? 'text-white' : 'text-[#64748B]'}`}
                onClick={() => setActiveIndex(index)}>
                <span className="text-lg">{item.icon}</span>
                <span className="text-xs font-medium">{item.label}</span>
                {activeIndex === index && (
                  <motion.span
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gradient-to-r from-[#0052D4] to-[#FF4500]"
                    layoutId="mobileNavIndicator"
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
}
