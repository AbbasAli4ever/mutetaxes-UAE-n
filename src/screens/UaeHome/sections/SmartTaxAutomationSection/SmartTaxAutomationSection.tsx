"use client";
import { useState } from "react";
import { CalendlyPopup } from "@/components/ui/CalendlyPopup";
import Image from "next/image";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const riskCards = [
  {
    icon: "/container-4.svg",
    title: "New Tax Regulations",
    description:
      "UAE's new Corporate Tax & VAT laws are complex - missing updates leads to costly penalties",
  },
  {
    icon: "/container-7.svg",
    title: "FTA Audit & Penalty Risks",
    description:
      "FTA audits without proper documentation cost AED 50K+ in penalties and legal fees",
  },
  {
    icon: "/container-5.svg",
    title: "Missed Tax Optimization",
    description:
      "Without expert planning, businesses overpay taxes by 20-30% annually",
  },
];

export const SmartTaxAutomationSection = ()=> {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="flex flex-col w-full items-center gap-[37px] px-4 lg:mt-[130px]">
      <header className="flex flex-col items-center gap-[32px] w-full max-w-[1152px]">
        <Badge className="bg-[#ff3500] text-white border-[#ffffff80] rounded-full px-4 py-2 font-medium text-sm [font-family:'Poppins',Helvetica]">
          ⚠️ Critical Business Risk
        </Badge>

        <div className="flex flex-col items-center gap-[19px]">
          <h2 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#100d3c] text-4xl lg:text-5xl text-center tracking-[0] leading-9">
            Why DIY Tax Filing Keeps
          </h2>
          <h3 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#fa2b36] text-4xl lg:text-5xl text-center tracking-[0] leading-9">
            Destroying UAE Businesses
          </h3>
        </div>
      </header>

      <div className="flex flex-col items-start gap-[30px] w-full max-w-[1152px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {riskCards.map((card, index) => (
            <Card
              key={index}
              className="bg-[#ffffffcc] rounded-[20px] border-[#ff000080] overflow-hidden relative"
            >
              <div className="absolute top-[202px] left-[233px] w-[168px] h-[168px] bg-[#ff2d2d] rounded-[84px] blur-[82px]" />
              <div className="absolute top-[237px] left-[268px] w-[98px] h-[98px] bg-white rounded-[49px] blur-[82px]" />

              <CardContent className="flex flex-col items-start gap-6 pt-[33px] pb-px px-[33px] relative z-10">
                <div className="h-12 relative w-full">
                  <Image className="object-contain" alt={card.title} src={card.icon} fill style={{ objectFit: 'contain', objectPosition: 'left' }} />
                </div>

                <div className="flex flex-col items-start gap-3 w-full">
                  <h4 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#100d3c] text-lg tracking-[0] leading-[27px]">
                    {card.title}
                  </h4>
                  <p className="[font-family:'Poppins',Helvetica] font-normal text-[#100d3cb2] text-sm tracking-[0] leading-[22.8px] pb-[30px]">
                    {card.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="w-full bg-[#54ffff] rounded-3xl border-[#ffffffa3] overflow-hidden relative">
          <Image
            className="absolute top-[-124px] left-[-347px]"
            alt="Background decoration"
            src="/rectangle-9.svg"
            width={855}
            height={881}
          />
          <Image
            className="absolute top-[-141px] left-[568px]"
            alt="Background decoration"
            src="/rectangle-10.svg"
            width={855}
            height={881}
          />

          <CardContent className="flex flex-col items-center gap-4 py-11 px-4 relative z-10">
            <div className="flex flex-col items-center gap-8 w-full max-w-[668px]">
              <div className="flex flex-col items-center gap-4 w-full">
                <div className="flex flex-col items-center gap-3 w-full">
                  <Badge className="bg-[#00c7c7] border-[#ffffffa1] rounded-full px-6 py-2 shadow-[0px_4px_14px_#00000040] relative overflow-hidden">
                    <div className="absolute top-[26px] left-[51px] w-[147px] h-[43px] bg-white rounded-[73.5px/21.5px] blur-[17px]" />
                    <div className="absolute top-[-33px] left-[-52px] w-[147px] h-[43px] bg-white rounded-[73.5px/21.5px] blur-[17px]" />
                    <span className="[font-family:'Poppins',Helvetica] font-medium text-[#100d3c] text-sm text-center tracking-[0] leading-5 relative z-10">
                      ✨ Smart Strategy
                    </span>
                  </Badge>

                  <h2 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#100d3c] text-4xl lg:text-[44px] text-center tracking-[0] leading-[42px] max-w-[725px]">
                    Smart Business Owners Don't
                    <br />
                    DIY Taxes. They Partner with MuteTaxes UAE.
                  </h2>
                </div>

                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#100d3cb2] text-lg text-center tracking-[0] leading-6 max-w-[607px]">
                  Escape tax complexity – Unlock expert VAT filing, Corporate
                  Tax compliance, and strategic tax optimization
                </p>
              </div>
              <Button onClick={() => setIsOpen(true)} className="px-[18px] py-[27.5px] shadow-[0px_7px_14px_#0000005e] bg-[linear-gradient(0deg,rgba(26,19,8,1)_0%,rgba(26,19,8,1)_100%)] rounded-lg relative overflow-hidden">
                  <div className="absolute top-[-62px] left-[-13px] w-[248px] h-[74px] bg-[#e8ebff] rounded-[124px/37px] blur-[17px]"/>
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
              {/* Calendly Popup */}
              <CalendlyPopup
                  url="https://calendly.com/alihamid-swiftnine/mutetaxes-discovery-call"
                  isOpen={isOpen}
                  onClose={() => setIsOpen(false)}
                  primaryColor="004eff"
                  textColor="1a1a1a"
                  backgroundColor="ffffff"
              />
            </div>

            <p className="[font-family:'Poppins',Helvetica] font-medium text-sm text-center tracking-[0] leading-6 max-w-[607px]">
              <span className="text-[#100d3cb2]">VAT &amp; Corporate Tax </span>
              <span className="text-[#100d3c4c]">|</span>
              <span className="text-[#100d3cb2]"> FTA Audit Support </span>
              <span className="text-[#100d3c4c]">|</span>
              <span className="text-[#100d3cb2]"> Tax Optimization</span>
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
