import ParticleBackground from '@/components/ParticleBackground';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import BentoGrid from '@/components/sections/BentoGrid';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <>
      {/* Background elements */}
      <ParticleBackground />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main className="relative z-10">
        <HeroSection />
        <BentoGrid />
        <Footer showCTA={true} />
      </main>
    </>
  );
}
