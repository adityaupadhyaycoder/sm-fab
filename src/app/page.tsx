"use client";

import { FloatingContactRail } from "@/components/layout/FloatingContactRail";
import { Footer } from "@/components/layout/Footer";
import { MobileSupportFab } from "@/components/layout/MobileSupportFab";
import { Navbar } from "@/components/layout/Navbar";
import { CtaSection } from "@/components/sections/CtaSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { TrustBarSection } from "@/components/sections/TrustBarSection";
import { WhoWeServeSection } from "@/components/sections/WhoWeServeSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";

export default function HomePage() {
  useRevealOnScroll();

  return (
    <>
      <Navbar />
      <FloatingContactRail />
      <MobileSupportFab />
      <main>
        <HeroSection />
        <TrustBarSection />
        <WhoWeServeSection />
        <ServicesSection />
        <WhyUsSection />
        <ProjectsSection />
        <TestimonialsSection />
        <ProcessSection />
        <QuoteSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
