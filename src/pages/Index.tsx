import { useState, useCallback } from "react";
import MouseGlow from "@/components/MouseGlow";

import IntroLoader from "@/components/IntroLoader";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import VenturesSection from "@/components/VenturesSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import AIChatbot from "@/components/AIChatbot";

const Index = () => {
  const [loaded, setLoaded] = useState(false);
  const handleLoaded = useCallback(() => setLoaded(true), []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <IntroLoader onComplete={handleLoaded} />
      {loaded && (
        <>
          <MouseGlow />
          <Navbar />
          <main className="relative z-10">
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <VenturesSection />
            <ServicesSection />
            <TestimonialsSection />
            <ContactSection />
          </main>
          <footer className="relative z-10 border-t border-glass-border/30 py-8 text-center">
            <p className="text-muted-foreground text-sm font-body">
              © 2026 MR ROHIT. All rights reserved. Building the future, one line of code at a time.
            </p>
          </footer>
          <AIChatbot />
        </>
      )}
    </div>
  );
};

export default Index;
