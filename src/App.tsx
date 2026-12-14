import React, { useMemo, useState } from 'react';
import { Header } from './components/Header/Header';
import { Hero } from './components/Hero/Hero';
import { TrustStrip } from './components/TrustStrip/TrustStrip';
import { ValueStory } from './components/ValueStory/ValueStory';
import { About } from './components/About/About';
import { Services } from './components/Services/Services';
import { ServiceModal } from './components/Services/ServiceModal';
import { Process } from './components/Process/Process';
import { Sectors } from './components/Sectors/Sectors';
import { Projects } from './components/Projects/Projects';
import { Testimonials } from './components/Testimonials/Testimonials';
import { FAQ } from './components/FAQ/FAQ';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';
import { FloatingElements } from './components/UI/FloatingElements';
import { navigationLinks } from './data/navigation';
import { ServiceItem } from './data/services';
import { useActiveSection } from './hooks/useActiveSection';

export const App: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [preselectedQuoteService, setPreselectedQuoteService] = useState<string>('');

  const sectionIds = useMemo(() => navigationLinks.map((link) => link.id), []);
  const activeSection = useActiveSection(sectionIds);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestQuoteForService = (serviceTitle: string) => {
    setSelectedService(null);
    setPreselectedQuoteService(serviceTitle);
    window.setTimeout(() => {
      scrollToSection('contact');
    }, 60);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#2B3245] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-[#14213D] focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      <Header
        activeSection={activeSection}
        onRequestQuote={() => scrollToSection('contact')}
      />

      <main id="main-content" className="flex-1">
        <Hero
          onRequestQuote={() => scrollToSection('contact')}
          onExploreServices={() => scrollToSection('services')}
        />
        <ValueStory />
        <TrustStrip />
        <About />
        <Services
          onSelectService={(service) => setSelectedService(service)}
          onTalkToTeam={() => scrollToSection('contact')}
        />
        <Process />
        <Sectors onRequestQuote={() => scrollToSection('contact')} />
        <Projects />
        <Testimonials />
        <FAQ onRequestQuote={() => scrollToSection('contact')} />
        <Contact preselectedService={preselectedQuoteService} />
      </main>

      <Footer
        onSelectService={(service) => setSelectedService(service)}
        onRequestQuote={() => scrollToSection('contact')}
      />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestQuoteForService={handleRequestQuoteForService}
      />

      <FloatingElements />
    </div>
  );
};

export default App;

