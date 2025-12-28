'use client';

import { motion } from 'framer-motion';
import PixelCard from '../PixelCard';

const teamMembers = [
  {
    name: 'Founder Name',
    role: 'CEO',
    description: 'Strategy & Vision',
    avatar: '👤',
  },
  {
    name: 'Co-Founder Name',
    role: 'Co-CEO',
    description: 'Technical & Creative Lead',
    avatar: '👤',
  },
];

export default function AboutContent() {
  return (
    <section className="py-16 md:py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* The Story Card - Full Width */}
          <PixelCard
            className="md:col-span-2"
            delay={0.1}>
            <div className="p-2 md:p-4">
              <span className="text-[#FF4500] text-xs font-mono uppercase tracking-widest">Our Story</span>
              <h2 className="font-display text-2xl md:text-3xl font-bold mt-3 mb-6">Empowering Local Brands</h2>
              <div className="space-y-4 text-[#94A3B8]">
                <p>
                  <strong className="text-white">Pikselogi</strong> is a newly founded boutique digital agency born from a shared passion among friends. We believe that every local Indonesian business (UMKM) deserves access to professional
                  digital design and development.
                </p>
                <p>
                  Our mission is simple: <span className="text-gradient font-semibold">bridge creative ideas with precise technical execution</span>. We transform traditional businesses into modern digital experiences, helping them compete
                  in the ever-evolving digital landscape.
                </p>
                <p>
                  As a small, agile team, we offer personalized attention and dedicated partnership that larger agencies simply cannot match. When you work with us, you&apos;re not just a client—you&apos;re a partner in building something
                  meaningful.
                </p>
              </div>
            </div>
          </PixelCard>

          {/* Mission Card */}
          <PixelCard delay={0.2}>
            <div className="p-2">
              <span className="text-[#0052D4] text-xs font-mono uppercase tracking-widest">Our Mission</span>
              <h3 className="font-display text-xl font-bold mt-3 mb-4">
                Dedicated to <span className="text-gradient">UMKM</span>
              </h3>
              <p className="text-[#94A3B8] text-sm leading-relaxed">
                We focus on empowering Indonesian Micro, Small, and Medium Enterprises (UMKM) to establish their digital presence. From local warungs to growing startups, we help businesses of all sizes step confidently into the digital
                world.
              </p>

              <div className="mt-6 pt-4 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <span className="font-display text-2xl font-bold text-gradient">Local</span>
                    <p className="text-xs text-[#64748B]">Focus</p>
                  </div>
                  <div className="w-px h-8 bg-white/10" />
                  <div className="text-center">
                    <span className="font-display text-2xl font-bold text-gradient">Global</span>
                    <p className="text-xs text-[#64748B]">Standards</p>
                  </div>
                </div>
              </div>
            </div>
          </PixelCard>

          {/* Values Card */}
          <PixelCard delay={0.3}>
            <div className="p-2">
              <span className="text-[#FF4500] text-xs font-mono uppercase tracking-widest">Our Values</span>
              <h3 className="font-display text-xl font-bold mt-3 mb-4">What Drives Us</h3>
              <ul className="space-y-3">
                {[
                  { icon: '◈', text: 'Partnership over transaction' },
                  { icon: '◇', text: 'Quality over quantity' },
                  { icon: '◆', text: 'Clarity in communication' },
                  { icon: '◈', text: 'Continuous improvement' },
                ].map((value, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-[#94A3B8] text-sm">
                    <span className="text-gradient">{value.icon}</span>
                    {value.text}
                  </li>
                ))}
              </ul>
            </div>
          </PixelCard>

          {/* Team Section Header */}
          <motion.div
            className="md:col-span-2 text-center py-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}>
            <span className="text-[#0052D4] text-sm font-mono uppercase tracking-widest">The Team</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">
              Meet the <span className="text-gradient">Founders</span>
            </h2>
          </motion.div>

          {/* Team Grid */}
          {teamMembers.map((member, index) => (
            <PixelCard
              key={member.name}
              delay={0.4 + index * 0.1}
              tilt3D>
              <div className="flex flex-col items-center text-center p-4">
                {/* Pixel Avatar Placeholder */}
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#0052D4]/20 to-[#FF4500]/20 flex items-center justify-center text-4xl mb-4 border border-white/10">{member.avatar}</div>
                <h3 className="font-display text-xl font-bold text-white">{member.name}</h3>
                <span className="text-gradient font-semibold text-sm mt-1">{member.role}</span>
                <p className="text-[#64748B] text-sm mt-2">{member.description}</p>
              </div>
            </PixelCard>
          ))}
        </div>

        {/* Pixelated divider */}
        <div className="pixel-divider mt-16" />
      </div>
    </section>
  );
}
