'use client';

import { motion } from 'framer-motion';
import type { Project } from '@/lib/projectsData';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  // Generate placeholder gradient colors based on category
  const categoryColors: Record<string, string> = {
    'F&B': 'from-amber-600 to-orange-800',
    Retail: 'from-emerald-600 to-teal-800',
    Fashion: 'from-pink-600 to-rose-800',
    Tech: 'from-blue-600 to-indigo-800',
    Corporate: 'from-slate-600 to-gray-800',
  };

  const gradientClass = categoryColors[project.category] || 'from-gray-600 to-gray-800';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group glass-pixel rounded-2xl overflow-hidden">
      {/* Image Area */}
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* Placeholder gradient background */}
        <div className={`absolute inset-0 bg-gradient-to-br ${gradientClass}`} />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px',
          }}
        />

        {/* Project title overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-2xl font-bold text-white/30">{project.title}</span>
        </div>

        {/* Hover: Zoom + Pixel Noise Overlay */}
        <motion.div
          className="absolute inset-0 bg-[#0052D4]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)',
            backgroundSize: '4px 4px',
          }}
        />

        {/* Zoom effect on hover */}
        <motion.div
          className="absolute inset-0 scale-100 group-hover:scale-110 transition-transform duration-500 ease-out"
          style={{
            background: `linear-gradient(135deg, transparent 0%, rgba(0,82,212,0.2) 100%)`,
          }}
        />
      </div>

      {/* Pixelated Line Separator */}
      <div className="pixel-divider mx-4" />

      {/* Content */}
      <div className="p-4 md:p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          {/* Title */}
          <h3 className="font-display text-lg md:text-xl font-bold uppercase text-white tracking-wide">{project.title}</h3>
          {/* Category Badge */}
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#FF4500] bg-[#FF4500]/10 px-2 py-1 rounded shrink-0">{project.category}</span>
        </div>

        {/* Service */}
        <p className="text-sm text-[#94A3B8]">{project.service}</p>
      </div>
    </motion.article>
  );
}
