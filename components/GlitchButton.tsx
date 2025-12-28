'use client';

import { motion } from 'framer-motion';
import { ReactNode, useState } from 'react';

interface GlitchButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'gradient' | 'outline' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  href?: string;
}

export default function GlitchButton({ children, onClick, variant = 'gradient', size = 'md', className = '', href }: GlitchButtonProps) {
  const [isGlitching, setIsGlitching] = useState(false);

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variantClasses = {
    gradient: 'bg-gradient-to-r from-[#0052D4] to-[#FF4500] text-white',
    outline: 'border-2 border-[#0052D4] text-white hover:bg-[#0052D4]/20',
    glass: 'glass-pixel text-white',
  };

  const handleClick = () => {
    setIsGlitching(true);
    setTimeout(() => setIsGlitching(false), 300);
    onClick?.();
  };

  const ButtonContent = (
    <>
      {/* Main content */}
      <span className="relative z-10 font-semibold">{children}</span>

      {/* Glitch layers */}
      {isGlitching && (
        <>
          <span
            className="absolute inset-0 flex items-center justify-center font-semibold text-[#0052D4] opacity-70"
            style={{
              clipPath: 'inset(20% 0 60% 0)',
              transform: 'translate(-3px, 2px)',
            }}>
            {children}
          </span>
          <span
            className="absolute inset-0 flex items-center justify-center font-semibold text-[#FF4500] opacity-70"
            style={{
              clipPath: 'inset(60% 0 20% 0)',
              transform: 'translate(3px, -2px)',
            }}>
            {children}
          </span>
        </>
      )}
    </>
  );

  const buttonClasses = `
    relative overflow-hidden rounded-full font-display
    ${sizeClasses[size]}
    ${variantClasses[variant]}
    transition-all duration-300 ease-out
    hover:scale-105 active:scale-95
    ${className}
  `;

  if (href) {
    return (
      <motion.a
        href={href}
        className={buttonClasses}
        onClick={handleClick}
        whileHover={{ boxShadow: '0 0 30px rgba(0, 82, 212, 0.5)' }}
        whileTap={{ scale: 0.95 }}>
        {ButtonContent}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={buttonClasses}
      onClick={handleClick}
      whileHover={{ boxShadow: '0 0 30px rgba(0, 82, 212, 0.5)' }}
      whileTap={{ scale: 0.95 }}>
      {ButtonContent}
    </motion.button>
  );
}
