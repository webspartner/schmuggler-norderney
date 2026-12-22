import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StorySection } from './components/StorySection';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { CrewSection } from './components/CrewSection';
import { VoucherSection } from './components/VoucherSection';
import { ContactSection } from './components/ContactSection';
import { Footer, type LegalModalType } from './components/Footer';
import { LegalModal } from './components/LegalModal';

export function App() {
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#ECE7DD] text-[#1B1917]">
        <Navbar />
        <main>
          <Hero />
          <StorySection />
          <MenuSection />
          <GallerySection />
          <CrewSection />
          <VoucherSection />
          <ContactSection />
        </main>
        <Footer onOpenLegal={setLegalModal} />
        <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;
