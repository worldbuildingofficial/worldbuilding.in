"use client";

import React, { useEffect, useState } from "react";
import { LoadingScreen } from "./LoadingScreen";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { ServiceCardsStrip } from "./ServiceCardsStrip";
import { AboutSection } from "./AboutSection";
import { ServicesSection } from "./ServicesSection";
import { PortfolioSection } from "./PortfolioSection";
import { WhyChooseSection } from "./WhyChooseSection";
import { ProcessSection } from "./ProcessSection";
import { OfficeAndTeamSection } from "./OfficeAndTeamSection";
import { OfficeVideoSection } from "./OfficeVideoSection";
import { ContactAndLocationSection } from "./ContactAndLocationSection";
import { Footer } from "./Footer";
import { WhatsAppWidget } from "./WhatsAppWidget";

export function WorldBuildingApp() {
  const [introDone, setIntroDone] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [selectedService, setSelectedService] = useState("Website Development");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (mq.matches) {
        setReducedMotion(true);
      }
    }
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      document.body.classList.add("reduce-motion");
    } else {
      document.body.classList.remove("reduce-motion");
    }
  }, [reducedMotion]);

  const handleEnquireService = (serviceValue: string) => {
    setSelectedService(serviceValue);
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-[#FF2020] selection:text-white">
      {!introDone && <LoadingScreen onComplete={() => setIntroDone(true)} />}

      <Navbar
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setReducedMotion((prev) => !prev)}
      />

      <main>
        <HeroSection
          reducedMotion={reducedMotion}
          onSelectService={handleEnquireService}
        />
        <ServiceCardsStrip reducedMotion={reducedMotion} />
        <AboutSection reducedMotion={reducedMotion} />
        <ServicesSection
          reducedMotion={reducedMotion}
          onEnquireService={handleEnquireService}
        />
        <PortfolioSection onEnquireProject={handleEnquireService} />
        <WhyChooseSection />
        <ProcessSection reducedMotion={reducedMotion} />
        <OfficeAndTeamSection />
        <OfficeVideoSection />
        <ContactAndLocationSection selectedService={selectedService} />
      </main>

      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
