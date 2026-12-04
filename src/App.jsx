import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import CoreSolutions from './components/CoreSolutions';
import FeaturedProducts from './components/FeaturedProducts';
import DeliveryModel from './components/DeliveryModel';
import WorkShowcase from './components/WorkShowcase';
import IndustriesServed from './components/IndustriesServed';
import WhyNeudact from './components/WhyNeudact';
import CapabilitiesMatrix from './components/CapabilitiesMatrix';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ServiceDetailTemplate from './components/ServiceDetailTemplate';
import GlobalTradeSourcingPage from './components/GlobalTradeSourcingPage';
import { SERVICE_PAGES } from './data/servicePagesData';

export default function App() {
  const [activeService, setActiveService] = useState('Tender Management & Procurement Support');
  const [currentPath, setCurrentPath] = useState(window.location.pathname || '/');

  // Listen to popstate (browser back/forward)
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSelectService = (serviceName) => {
    setActiveService(serviceName);
  };

  const navigateToHome = () => {
    window.history.pushState({}, '', '/');
    setCurrentPath('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = 'Neudact Engineers | Engineering & Technology Solutions';
  };

  const navigateToService = (slug) => {
    const targetPath = `/services/${slug}`;
    window.history.pushState({}, '', targetPath);
    setCurrentPath(targetPath);
  };

  const navigateToGlobalTrade = () => {
    const targetPath = '/global-trade-sourcing';
    window.history.pushState({}, '', targetPath);
    setCurrentPath(targetPath);
  };

  // Determine active route view
  const normalizedPath = currentPath.replace(/\/+$/, '') || '/';
  const isGlobalTradePage = normalizedPath === '/global-trade-sourcing';

  let activeServiceData = null;
  if (normalizedPath.startsWith('/services/')) {
    const slug = normalizedPath.replace('/services/', '');
    activeServiceData = SERVICE_PAGES[slug] || null;
  }

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#191C21] flex flex-col font-sans selection:bg-[#B84C2A] selection:text-white">
      {/* Sticky Header Navigation with router support */}
      <Navbar
        onNavigateHome={navigateToHome}
        onNavigateGlobalTrade={navigateToGlobalTrade}
        currentRoute={normalizedPath}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {isGlobalTradePage ? (
          /* Dedicated Global B2B Trade & Sourcing Page */
          <GlobalTradeSourcingPage
            onSelectService={handleSelectService}
            onNavigateHome={navigateToHome}
          />
        ) : activeServiceData ? (
          /* Dedicated Service Page View */
          <ServiceDetailTemplate
            service={activeServiceData}
            onSelectService={handleSelectService}
            onNavigateHome={navigateToHome}
            onNavigateService={navigateToService}
          />
        ) : (
          /* Primary Homepage View */
          <>
            {/* Hero Section with 3D Depth Card & Immediate CTAs */}
            <Hero
              onSelectService={handleSelectService}
              onNavigateGlobalTrade={navigateToGlobalTrade}
            />

            {/* About Neudact Engineers */}
            <AboutSection />

            {/* Core Solution Domains (with direct links to dedicated pages) */}
            <CoreSolutions
              onSelectService={handleSelectService}
              onNavigateService={navigateToService}
              onNavigateGlobalTrade={navigateToGlobalTrade}
            />

            {/* Featured Products: IREPS Tender Harvester & NAYAN Vision Suite */}
            <FeaturedProducts onSelectService={handleSelectService} />

            {/* Delivery Model Transparency (Direct, Specialist Partner, Sourced) */}
            <DeliveryModel />

            {/* Selected Work & Verified Internal Tools */}
            <WorkShowcase />

            {/* 8 Target Industries Served */}
            <IndustriesServed />

            {/* Why Neudact: Operational Rigor & Standards */}
            <WhyNeudact />

            {/* Technical Capabilities Matrix */}
            <CapabilitiesMatrix />

            {/* Contact Form & Quotation Specification */}
            <ContactSection activeService={activeService} />
          </>
        )}
      </main>

      {/* Footer with Service Directory and Deep Links */}
      <Footer
        onNavigateHome={navigateToHome}
        onNavigateService={navigateToService}
        onNavigateGlobalTrade={navigateToGlobalTrade}
      />
    </div>
  );
}
