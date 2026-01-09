// import { CallToActionSection } from "./sections/CallToActionSection";
import { ClientTestimonialsSection } from "./sections/ClientTestimonialsSection";
import { ReviewSection } from "./sections/ReviewSection/ReviewSection";
import { ChooseYourTaxSection } from "./sections/ChooseYourTaxSection/ChooseYourTaxSection";
// import { HeaderSection } from "./sections/HeaderSection";
import { HeroSection } from "./sections/HeroSection/HeroSection";
import { ImpactStatsSection } from "./sections/ImpactStatsSection";
import { FAQSection } from "./sections/FAQSection/FAQSection";
import { SmartTaxAutomationSection } from "./sections/SmartTaxAutomationSection";
import { TrustedBySection } from "./sections/TrustedBySection";
import { WhyChooseUsSection } from "./sections/WhyChooseUsSection";
import { FooterSection } from "./sections/FooterSection";

export const UaeHome = (): JSX.Element => {
  return (
    <div className="bg-[#d5daff] w-full min-h-screen relative">
      <HeroSection />
      {/* <CallToActionSection /> */}
      {/* <HeaderSection /> */}
      <ImpactStatsSection />
      <SmartTaxAutomationSection />
      <WhyChooseUsSection />
      <ClientTestimonialsSection />
      <TrustedBySection />
      <ChooseYourTaxSection />
      <ReviewSection />
      <FAQSection />
      <FooterSection />
    </div>
  );
};
