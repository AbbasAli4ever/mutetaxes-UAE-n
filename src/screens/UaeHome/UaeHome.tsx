import { ClientTestimonialsSection } from "./sections/ClientTestimonialsSection";
import { ReviewSection } from "./sections/ReviewSection/ReviewSection";
import { ChooseYourTaxSection } from "./sections/ChooseYourTaxSection/ChooseYourTaxSection";
import { HeroSection } from "./sections/HeroSection/HeroSection";
import { FAQSection } from "./sections/FAQSection/FAQSection";
import { SmartTaxAutomationSection } from "./sections/SmartTaxAutomationSection";
import { TrustedBySection } from "./sections/TrustedBySection";
import { FooterSection } from "./sections/FooterSection";
import { ImpactStatsSection } from "./sections/ImpactStatsSection";
import { WhyChooseUsSection } from "./sections/WhyChooseUsSection";
import { NavBarSection } from "./sections/NavBarSection";
import Image from "next/image";

export const UaeHome = ()=> {
  return (
    <div className="bg-[#d5daff] w-full min-h-screen relative">
      <NavBarSection/>
      <HeroSection />
      <TrustedBySection />
      <SmartTaxAutomationSection />
      <ImpactStatsSection/>
      <ClientTestimonialsSection />
      <WhyChooseUsSection/>
      <ChooseYourTaxSection />
      <ReviewSection />
      <FAQSection />
      <FooterSection />
      <div className="fixed bottom-6 right-8 z-50 animate-whatsappGlow rounded-full cursor-pointer">
        <a  
          href="https://wa.me/message/MMOEESSXPQVZE1"
          target="_blank"
          rel="noopener noreferrer">
            <Image 
              src="/whatsapp.png" 
              height={70} 
              width={70} 
              alt="whatsapp" 
            />
        </a>
      </div>
    </div>
  );
};
