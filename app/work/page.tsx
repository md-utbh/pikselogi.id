import { Metadata } from 'next';
import ParticleBackground from '@/components/ParticleBackground';
import Navbar from '@/components/Navbar';
import WorkHero from '@/components/sections/WorkHero';
import ProjectGrid from '@/components/sections/ProjectGrid';
import Footer from '@/components/sections/Footer';

export const metadata: Metadata = {
  title: 'Our Work | Pikselogi',
  description: 'Selected works and case studies from Pikselogi. Empowering Indonesian MSMEs with strategic design and digital solutions.',
};

export default function WorkPage() {
  return (
    <>
      <ParticleBackground />
      <Navbar />

      <main className="relative z-10">
        <WorkHero />
        <ProjectGrid />
        <Footer showCTA={false} />
      </main>
    </>
  );
}
