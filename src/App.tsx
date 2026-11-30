import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SolutionsSection } from './components/SolutionsSection';
import { ErpModulesSection } from './components/ErpModulesSection';
import { PricingSection } from './components/PricingSection';
import { PortfolioSection } from './components/PortfolioSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';

export default function App() {
  const [selectedPlanForForm, setSelectedPlanForForm] = useState<string | undefined>(undefined);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B2421]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <SolutionsSection />
        <ErpModulesSection />
        <PricingSection onSelectPlanForForm={setSelectedPlanForForm} />
        <PortfolioSection />
        <WhyChooseSection />
        <ContactSection preselectedService={selectedPlanForForm} />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
