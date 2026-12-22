import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StorySection } from './components/StorySection';
import { SignatureDishes } from './components/SignatureDishes';
import { MenuSection } from './components/MenuSection';
import { CrewSection } from './components/CrewSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { VoucherSection } from './components/VoucherSection';
import { ContactSection } from './components/ContactSection';
import { Footer, type LegalModalType } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import type { MenuCategoryId } from './data/restaurantData';

export function App() {
  const [activeMenuCategory, setActiveMenuCategory] = useState<MenuCategoryId | 'alle'>('alle');
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  const handleJumpToMenuCategory = (category: MenuCategoryId) => {
    setActiveMenuCategory(category);
    const el = document.getElementById('speisekarte');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F7F4EE] text-[#1A232C]">
      <Navbar />
      <main>
        <Hero />
        <StorySection />
        <SignatureDishes onSelectCategory={handleJumpToMenuCategory} />
        <MenuSection
          activeCategory={activeMenuCategory}
          onCategoryChange={setActiveMenuCategory}
        />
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
