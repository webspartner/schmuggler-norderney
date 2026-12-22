import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StorySection } from './components/StorySection';
import { MenuSection } from './components/MenuSection';
import { CrewSection } from './components/CrewSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { VoucherSection } from './components/VoucherSection';
import { ContactSection } from './components/ContactSection';
import { Footer, type LegalModalType } from './components/Footer';
import { LegalModal } from './components/LegalModal';

export function App() {
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAFAF8] text-[#0B1319]">
      <Navbar />
      <main>
        <Hero />
        <StorySection />
        <MenuSection />
        <CrewSection />
        <GallerySection />
        <ReviewsSection />
        <VoucherSection />
        <ContactSection />
      </main>
      <Footer onOpenLegal={setLegalModal} />
      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}

export default App;
