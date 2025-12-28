import { Metadata } from 'next';
import ParticleBackground from '@/components/ParticleBackground';
import Navbar from '@/components/Navbar';
import AboutHero from '@/components/sections/AboutHero';
import AboutContent from '@/components/sections/AboutContent';
import Footer from '@/components/sections/Footer';

export const metadata: Metadata = {
  title: 'About Us | Pikselogi',
  description: 'Small Team, Big Impact. We are your digital partners, not just vendors. Empowering Indonesian MSMEs to go digital.',
};

export default function AboutPage() {
  return (
    <>
      <ParticleBackground />
      <Navbar />

      <main className="relative z-10">
        <AboutHero />
        <AboutContent />
        <Footer showCTA={false} />
      </main>
    </>
  );
}
