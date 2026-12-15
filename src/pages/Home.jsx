import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { SERVICES } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { HeroSection } from '../components/sections/HeroSection';
import { TechStrip } from '../components/sections/TechStrip';
import { AboutSection } from '../components/sections/AboutSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { WorkSection } from '../components/sections/WorkSection';
import { FeaturesLabSection } from '../components/sections/FeaturesLabSection';
import { PlaygroundSection } from '../components/sections/PlaygroundSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { PrinciplesSection } from '../components/sections/PrinciplesSection';
import { ContactSection } from '../components/sections/ContactSection';

export default function Home({ theme, onToggleTheme }) {
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);
  const location = useLocation();

  useDocumentMeta({
    title: 'NOVA Digital Studio — Digital Experiences Built to Move Brands Forward',
    description:
      'NOVA Digital Studio is a frontend portfolio demonstration built with React, Vite, modern CSS, accessible UI components, and six original case studies.',
    path: '/'
  });

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [location.hash]);

  const handleSelectService = (serviceTitle, shouldScrollToContact = true) => {
    setSelectedService(serviceTitle);
    if (shouldScrollToContact) {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <HeroSection />
      <TechStrip />
      <AboutSection />
      <ServicesSection onSelectService={handleSelectService} />
      <WorkSection />
      <FeaturesLabSection
        selectedServiceTitle={selectedService}
        onSelectService={handleSelectService}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />
      <PlaygroundSection theme={theme} onToggleTheme={onToggleTheme} />
      <ProcessSection />
      <PrinciplesSection />
      <ContactSection preselectedService={selectedService} />
    </>
  );
}
