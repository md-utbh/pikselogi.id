import { Metadata } from 'next';
import ParticleBackground from '@/components/ParticleBackground';
import Navbar from '@/components/Navbar';
import ServicesHero from '@/components/sections/ServicesHero';
import ServicesContent from '@/components/sections/ServicesContent';
import Footer from '@/components/sections/Footer';

export const metadata: Metadata = {
  title: 'Our Services | Pikselogi',
  description: 'Brand Identity & Strategy, Digital Experience, and Optimization services for Indonesian MSMEs.',
};

export default function ServicesPage() {
  return (
    <>
      <ParticleBackground />
      <Navbar />

      <main className="relative z-10">
        <ServicesHero />
        <ServicesContent />
        <Footer showCTA={false} />
      </main>
    </>
  );
}
