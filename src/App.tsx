import { useState } from 'react';
import { CreativeServicesSection } from './components/CreativeServicesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OrderConfirmationSection } from './components/OrderConfirmationSection';
import { PackageSelection } from './components/PackageSelection';
import { SocialConnectSection } from './components/SocialConnectSection';
import { VIDEO_PACKAGES, VideoPackage } from './data/packages';

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState<VideoPackage>(VIDEO_PACKAGES[2]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#040B16] text-[#040B16]">
      <Navbar onSelectPackagesClick={() => scrollToSection('packages')} />

      <main className="flex-1">
        <HeroSection onExplorePackages={() => scrollToSection('packages')} />

        <PackageSelection
          selectedPackage={selectedPackage}
          onSelectPackage={setSelectedPackage}
          onProceedToOrder={() => scrollToSection('order-confirmation')}
        />

        <OrderConfirmationSection
          selectedPackage={selectedPackage}
          onSelectPackage={setSelectedPackage}
        />

        <CreativeServicesSection onSelectPackagesClick={() => scrollToSection('packages')} />

        <SocialConnectSection />
      </main>

      <Footer />
    </div>
  );
}
