'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import InfoSection from '@/components/InfoSection';
import Gallery from '@/components/Gallery';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div style={{ background: 'var(--void)' }}>
      <Navbar />
      <Hero />
      <InfoSection />
      <Gallery />
      <Footer />
    </div>
  );
}
