import { CallToActionSection } from "@/src/screens/UaeHome/sections/CallToActionSection";
import { ClientTestimonialsSection } from "@/src/screens/UaeHome/sections/ClientTestimonialsSection";
import { FAQSection } from "@/src/screens/UaeHome/sections/FAQSection";
import { FooterSection } from "@/src/screens/UaeHome/sections/FooterSection";
import { HeaderSection } from "@/src/screens/UaeHome/sections/HeaderSection";
import { HeroSection } from "@/src/screens/UaeHome/sections/HeroSection";
import { ImpactStatsSection } from "@/src/screens/UaeHome/sections/ImpactStatsSection";
import { PricingPlansSection } from "@/src/screens/UaeHome/sections/PricingPlansSection";
import { SmartTaxBenefitsSection } from "@/src/screens/UaeHome/sections/SmartTaxBenefitsSection";
import { TrustedByBrandsSection } from "@/src/screens/UaeHome/sections/TrustedByBrandsSection";
import { WhyChooseUsSection } from "@/src/screens/UaeHome/sections/WhyChooseUsSection";


export default function Home() {
  return (
    <main className="min-h-screen w-full bg-black overflow-x-hidden">
      {/* Hero Area */}
      <div className="relative bg-gradient-to-b from-[#0a0a0a] via-[#1635ff] to-black">
        <HeaderSection />
      </div>

      {/* Main Content */}
      <HeroSection />
      <ImpactStatsSection />
      {/* Feature Sections */}
      <div className="bg-black">
        <TrustedByBrandsSection />
        <SmartTaxBenefitsSection />
        <WhyChooseUsSection />

      </div>

      {/* Pricing and Social Proof */}
      <div className="bg-black">
        <PricingPlansSection />
        <ClientTestimonialsSection />
        <FAQSection />
      </div>

      {/* Call to Action */}
      <CallToActionSection />

      {/* Footer */}
      <FooterSection />
    </main>
  );
}
