'use client';

import { motion } from 'framer-motion';
import { ReactNode, useRef } from 'react';

interface PixelCardProps {
  children: ReactNode;
  className?: string;
  tilt3D?: boolean;
  glowOnHover?: boolean;
  delay?: number;
  id?: string;
}

export default function PixelCard({ children, className = '', tilt3D = false, glowOnHover = true, delay = 0, id }: PixelCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tilt3D || !cardRef.current) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    if (!tilt3D || !cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <motion.div
      id={id}
      ref={cardRef}
      className={`
        glass-pixel rounded-2xl p-6 card-sheen
        ${glowOnHover ? 'hover:shadow-[0_0_40px_rgba(0,82,212,0.3)] transition-shadow duration-500' : ''}
        ${className}
      `}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transition: tilt3D ? 'transform 0.1s ease-out' : undefined,
      }}>
      {children}
    </motion.div>
  );
}
