import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';
import { AppDownloadSection } from '../components/sections/AppDownloadSection';
import { HeroSection } from '../components/sections/HeroSection';
import { HowItWorksSection } from '../components/sections/HowItWorksSection';
import { PartnerRiderSection } from '../components/sections/PartnerRiderSection';
import { ServicesSection } from '../components/sections/ServicesSection';

export function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <HowItWorksSection />
        <PartnerRiderSection />
        <AppDownloadSection />
      </main>
      <Footer />
    </div>
  );
}
