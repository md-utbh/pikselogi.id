'use client';

import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import PixelCard from '../PixelCard';

const services = [
  {
    title: 'Brand Strategy',
    description: 'Research & Consulting',
    icon: '◈',
  },
  {
    title: 'Identity Design',
    description: 'Logo & Visual Systems',
    icon: '◇',
  },
  {
    title: 'Digital Experience',
    description: 'Website, UI/UX, Motion',
    icon: '◆',
  },
];

export default function BentoGrid() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  return (
    <section
      id="works"
      className="relative py-20 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}>
          <span className="text-[#0052D4] text-sm font-mono uppercase tracking-widest">Featured Work & About</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4">
            Crafting <span className="text-gradient">Digital Excellence</span>
          </h2>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Tile 1: Large Project Showcase */}
          <PixelCard
            className="lg:col-span-2 lg:row-span-2 min-h-[300px] md:min-h-[500px] overflow-hidden group"
            tilt3D
            delay={0.1}>
            <div className="relative h-full">
              {/* Project Image Placeholder - High contrast gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0052D4] via-[#162032] to-[#FF4500] opacity-80" />

              {/* Grid pattern overlay */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 40px',
                }}
              />

              {/* Project Info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/80 to-transparent">
                <span className="text-[#0052D4] text-sm font-mono">Featured Project</span>
                <h3 className="font-display text-2xl md:text-3xl font-bold mt-2">Digital Platform Redesign</h3>
                <p className="text-[#94A3B8] mt-2">A complete brand and digital transformation</p>
              </div>

              {/* Hover effect overlay */}
              <motion.div className="absolute inset-0 bg-[#0052D4]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </PixelCard>

          {/* Tile 2: Brand Vision */}
          <PixelCard
            className="min-h-[250px]"
            delay={0.2}>
            <div className="h-full flex flex-col justify-between">
              <div>
                <span className="text-[#FF4500] text-xs font-mono uppercase tracking-widest">Our Vision</span>
                <h3 className="font-display text-xl font-bold mt-3 mb-4">Brand Philosophy</h3>
              </div>
              <p className="text-[#94A3B8] text-sm leading-relaxed">&ldquo;Menjadi mitra digital terpercaya yang menjembatani ide-ide kreatif dengan eksekusi teknis yang presisi.&rdquo;</p>
              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-xs text-[#64748B] font-mono">Trusted digital partner bridging creative ideas with precise technical execution.</p>
              </div>
            </div>
          </PixelCard>

          {/* Tile 3: Services - Hover only, no click behavior */}
          <PixelCard
            className="min-h-[250px]"
            delay={0.3}
            id="services">
            <div className="h-full">
              <span className="text-[#0052D4] text-xs font-mono uppercase tracking-widest">What We Do</span>
              <h3 className="font-display text-xl font-bold mt-3 mb-6">Our Services</h3>

              {/* Services list - hover only, no cursor pointer or click */}
              <div
                ref={scrollRef}
                className="flex md:flex-col gap-4 overflow-x-auto snap-scroll-x pb-4 md:pb-0 -mx-2 px-2 md:mx-0 md:px-0">
                {services.map((service, index) => (
                  <div
                    key={service.title}
                    className={`
                      snap-item flex-shrink-0 w-[200px] md:w-full p-4 rounded-xl
                      transition-all duration-300
                      ${hoveredService === index ? 'bg-gradient-to-r from-[#0052D4]/20 to-[#FF4500]/20 border border-[#0052D4]/30' : 'bg-white/5 hover:bg-white/10 border border-transparent'}
                    `}
                    onMouseEnter={() => setHoveredService(index)}
                    onMouseLeave={() => setHoveredService(null)}>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl text-gradient">{service.icon}</span>
                      <div>
                        <h4 className="font-semibold text-white">{service.title}</h4>
                        <p className="text-xs text-[#64748B] mt-1">{service.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </PixelCard>

          {/* Tile 4: Quick About */}
          <PixelCard
            className="min-h-[200px] lg:col-span-2"
            delay={0.4}
            id="about">
            <div className="h-full flex flex-col justify-between">
              <div>
                <span className="text-[#FF4500] text-xs font-mono uppercase tracking-widest">About Us</span>
                <h3 className="font-display text-xl font-bold mt-3">Pikselogi</h3>
              </div>
              <p className="text-[#94A3B8] text-sm leading-relaxed my-4">
                We are a creative digital agency focused on delivering exceptional brand experiences through strategic design and precise development. As a boutique agency, we provide personalized attention and dedicated partnership to help
                Indonesian MSMEs (UMKM) establish their digital presence.
              </p>
              <a
                href="/about"
                className="text-[#0052D4] text-sm font-medium hover:text-[#FF4500] transition-colors inline-flex items-center gap-2">
                Learn more about us
                <span>→</span>
              </a>
            </div>
          </PixelCard>
        </div>
      </div>

      {/* Pixelated divider */}
      <div className="pixel-divider mt-20 md:mt-32 max-w-7xl mx-auto" />
    </section>
  );
}
