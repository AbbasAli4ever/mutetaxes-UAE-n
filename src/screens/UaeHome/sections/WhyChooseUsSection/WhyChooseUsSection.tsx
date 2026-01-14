
"use client";
import { useState } from "react";
import { CalendlyPopup } from "@/components/ui/CalendlyPopup";
import Image from "next/image";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const featureCardsLeft = [
  {
    icon: "/container-9.svg",
    title: "VAT Registration & Filing",
    description: "Complete VAT registration and monthly return filing with FTA",
  },
  {
    icon: "/container-10.svg",
    title: "Corporate Tax Services",
    description:
      "Expert Corporate Tax registration, filing, and compliance management",
  },
  {
    icon: "/container-2.svg",
    title: "FTA Audit Defense",
    description: "Full representation during FTA tax audits and investigations",
  },
];

const featureCardsRight = [
  {
    icon: "/container-8.svg",
    title: "Financial Statements",
    description: "FTA-compliant financial reports and documentation",
  },
  {
    icon: "/container-3.svg",
    title: "Deadline Management",
    description:
      "Never miss VAT & Corporate Tax deadlines with automated tracking",
  },
  {
    icon: "/container-6.svg",
    title: "Freezone Tax Support",
    description: "Specialized tax services for UAE Freezone companies",
  },
];

export const WhyChooseUsSection = ()=> {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="flex flex-col w-full items-center gap-[42px] py-12">
      <header className="flex flex-col items-center gap-6 w-full max-w-[1152px]">
        <Badge
          variant="outline"
          className="bg-[#1635ff33] border-[#1635ff] text-[#1635ff] px-5 py-2 rounded-full [font-family:'Poppins',Helvetica] font-medium text-sm"
        >
          WHAT YOU&#39;RE GETTING
        </Badge>

        <h2 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#100d3c] text-4xl lg:text-5xl text-center tracking-[0] leading-9 lg:px-0 px-[24px]">
          Why Choose MuteTaxes UAE?
        </h2>
      </header>

      <div className="flex items-center lg:flex-row flex-col lg:gap-[15px] w-full max-w-[1152px] mx-auto">
        <div className="flex flex-col w-[306px] gap-3">
          {featureCardsLeft.map((card, index) => (
            <Card
              key={`left-card-${index}`}
              className="bg-[#ffffff99] border-[#6e6eff33] rounded-2xl h-[191px]"
            >
              <CardContent className="flex flex-col gap-4 pt-[25px]  px-[20px]">
                <div className="relative w-full h-10">
                  <Image className="object-contain" alt={card.title} src={card.icon} fill style={{ objectFit: 'contain', objectPosition: 'left' }} />
                </div>

                <h3 className="[font-family:'Bricolage_Grotesque',Helvetica] font-semibold text-[#100d3c] text-lg tracking-[0] leading-[27px]">
                  {card.title}
                </h3>

                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#100d3cb2] text-sm tracking-[0] leading-[18.8px] pb-[25.5px]">
                  {card.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Image
          alt="Tax professional working"
          src="/rectangle-40028.png"
          width={452}
          height={606}
          className="lg:block hidden"
        />

        <Image
          alt="Tax professional working"
          src="/Rectangle 40028.svg"
          width={306}
          height={192}
          className="lg:hidden block py-[15px]"
        />


        {/* w-[306px] h-[192px] */}
        <div className="flex flex-col w-[306px] gap-3">
          {featureCardsRight.map((card, index) => (
            <Card
              key={`right-card-${index}`}
              className="bg-[#ffffff99] border-[#6e6eff33] rounded-2xl h-[191px]"
            >
              <CardContent className="flex flex-col gap-4 pt-[25px]  px-[20px] ">
                <div className="relative w-full h-10">
                  <Image className="object-contain" alt={card.title} src={card.icon} fill style={{ objectFit: 'contain', objectPosition: 'left' }} />
                </div>

                <h3 className="[font-family:'Bricolage_Grotesque',Helvetica] font-semibold text-[#100d3c] text-lg tracking-[0] leading-[27px]">
                  {card.title}
                </h3>

                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#100d3cb2] text-sm tracking-[0] leading-[18.8px] pb-[25.5px]">
                  {card.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-4  w-full md:w-auto">
        <Button onClick={() => setIsOpen(true)} className="px-[18px] py-[27.5px] shadow-[0px_7px_14px_#0000005e] rounded-[8px]  bg-[linear-gradient(142deg,#97B7FF_5.14%,#1635FF_100.3%),linear-gradient(130deg,#457DFF_6.47%,#0A22BE_100%)] relative overflow-hidden hover:opacity-90">
          <div className="absolute top-[-62px] left-[-13px] w-[248px] h-[74px] bg-[#e8ebff] rounded-[124px/37px] blur-[17px]"/>
          <div className="absolute top-[-62px] left-[-13px] w-[248px] h-[74px] bg-[#FFFFFF47] rounded-[124px/37px] blur-[17px]"/>
            <div className="w-[40px] h-[40px] lg:w-[37px] lg:h-[37px] rounded-md md:rounded-lg overflow-hidden bg-lightgray ">
              <Image
                  src="/Calender_gif.gif"
                  alt="Calender"
                  width={37}
                  height={37}
                  className="w-full h-full object-cover"
                  unoptimized
              />
            </div>
          <span className="[font-family:'Poppins',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal] relative z-10">
            Book a Meeting
          </span>
        </Button>
        <CalendlyPopup
            url="https://calendly.com/alihamid-swiftnine/mutetaxes-discovery-call"
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            primaryColor="004eff"
            textColor="1a1a1a"
            backgroundColor="ffffff"
        />
        
        <div 
          onClick={() => window.open("https://wa.me/message/MMOEESSXPQVZE1", "_blank", "noopener,noreferrer")}
          className="z-10 flex items-center gap-2 py-[6px] px-[12px] lg:px-4 lg:py-2 rounded-lg border border-[#1635FF] bg-[linear-gradient(148deg,#97B7FF4D_4.55%,#1635FF4D_136.08%)] cursor-pointer w-max">
          <div className="w-[40px] h-[40px] lg:w-[37px] lg:h-[37px] rounded-lg overflow-hidden bg-white">
            <Image
                src="/Chat_gif.gif"
                alt="Chat icon"
                width={37}
                height={37}
                className="w-full h-full object-cover"
                unoptimized
            />
          </div>
          <div className=" [font-family:'Poppins',Helvetica] font-semibold text-[#1635FF] text-xl tracking-[0] leading-[normal] relative z-10">Chat with Expert</div>
        </div>
      </div>
    </section>
  );
};
