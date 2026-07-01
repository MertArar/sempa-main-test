import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutRevealSection } from "@/components/home/AboutRevealSection";
import { ImpactMarquee } from "@/components/home/ImpactMarquee";
import { KeyFactsSection } from "@/components/home/KeyFactsSection";
import { SelectedWorksSection } from "@/components/home/SelectedWorksSection";
import { ServicesIntroSection } from "@/components/home/ServicesIntroSection";
import { ServicesStoneSection } from "@/components/home/ServicesStoneSection";
import { ClientStoriesSection } from "@/components/home/ClientStoriesSection";
import { DesignMotionSection } from "@/components/home/DesignMotionSection";
import { FooterCTA } from "@/components/home/FooterCTA";

export function HomePage() {
  return (
    <main id="top" className="main-shell">
      <SiteHeader />
      <div className="noise-layer" />

      <HeroSection />
      <AboutRevealSection />
      <ImpactMarquee />
      <KeyFactsSection />
      <SelectedWorksSection />
      <ServicesIntroSection />
      <ServicesStoneSection />
      <ClientStoriesSection />
      <DesignMotionSection />
      <FooterCTA />
    </main>
  );
}