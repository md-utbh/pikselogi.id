'use client';

import { motion } from 'framer-motion';
import PixelCard from '../PixelCard';
import GlitchButton from '../GlitchButton';

const serviceCategories = [
  {
    id: 1,
    title: 'Brand Identity & Strategy',
    description: 'Build a strong foundation for your brand with strategic thinking and cohesive visual identity.',
    services: [
      { name: 'Logo Design', desc: 'Memorable, versatile logos that represent your brand essence' },
      { name: 'Visual Identity System', desc: 'Complete visual language including colors, typography, and imagery' },
      { name: 'Brand Guidelines', desc: 'Comprehensive documentation for consistent brand application' },
    ],
    accent: '#0052D4',
    icon: '◈',
  },
  {
    id: 2,
    title: 'Digital Experience (Web & App)',
    description: 'Create engaging digital touchpoints that convert visitors into customers.',
    services: [
      { name: 'UI/UX Design', desc: 'User-centered interface design with intuitive experiences' },
      { name: 'Frontend Development', desc: 'Modern web development using React/Next.js' },
      { name: 'Motion Graphics', desc: 'Subtle animations that bring your interface to life' },
    ],
    accent: '#FF4500',
    icon: '◇',
  },
  {
    id: 3,
    title: 'Optimization',
    description: 'Maximize your digital presence with performance and visibility improvements.',
    services: [
      { name: 'SEO for Local Business', desc: 'Help customers find you with local search optimization' },
      { name: 'Performance Tuning', desc: 'Faster loading times and better Core Web Vitals' },
    ],
    accent: '#0052D4',
    icon: '◆',
  },
];

export default function ServicesContent() {
  return (
    <section className="py-16 md:py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Services List */}
        <div className="space-y-8">
          {serviceCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}>
              <PixelCard className="overflow-visible">
                <div className="p-2 md:p-4">
                  {/* Category Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                      style={{ background: `${category.accent}15`, color: category.accent }}>
                      {category.icon}
                    </div>
                    <div>
                      <h2 className="font-display text-xl md:text-2xl font-bold text-white">{category.title}</h2>
                      <p className="text-[#94A3B8] text-sm mt-1">{category.description}</p>
                    </div>
                  </div>

                  {/* Services Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {category.services.map((service, serviceIndex) => (
                      <div
                        key={service.name}
                        className="bg-white/5 rounded-xl p-4 border border-white/5 hover:border-white/10 transition-colors">
                        <h3 className="font-semibold text-white text-sm mb-2">{service.name}</h3>
                        <p className="text-[#64748B] text-xs leading-relaxed">{service.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </PixelCard>

              {/* Pixelated Divider between sections */}
              {index < serviceCategories.length - 1 && <div className="pixel-divider my-8" />}
            </motion.div>
          ))}
        </div>

        {/* CTA Card */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}>
          <PixelCard
            className="text-center"
            tilt3D>
            <div className="py-8 px-4">
              <span className="text-[#FF4500] text-xs font-mono uppercase tracking-widest">Ready to Start?</span>
              <h2 className="font-display text-2xl md:text-3xl font-bold mt-3 mb-4">
                Ready to upgrade your <span className="text-gradient">business?</span>
              </h2>
              <p className="text-[#94A3B8] text-sm max-w-md mx-auto mb-6">Let&apos;s discuss how we can help transform your brand and digital presence. No commitment, just a conversation.</p>
              <GlitchButton
                variant="gradient"
                size="lg"
                href="mailto:hello@pikselogi.com">
                Let&apos;s Talk
              </GlitchButton>
            </div>
          </PixelCard>
        </motion.div>

        {/* Pixelated divider */}
        <div className="pixel-divider mt-16" />
      </div>
    </section>
  );
}
