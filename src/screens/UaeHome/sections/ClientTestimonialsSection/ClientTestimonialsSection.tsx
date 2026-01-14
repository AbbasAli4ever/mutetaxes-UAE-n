"use client";
import { useState } from "react";
import { CalendlyPopup } from "@/components/ui/CalendlyPopup";
import Image from "next/image";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";


const processSteps = [
  {
    number: 1,
    duration: "3-5 days",
    title: "VAT & Tax\nAssessment",
    description:
      "Comprehensive review of your business structure, VAT obligations, and Corporate Tax status",
    position: "bottom",
  },
  {
    number: 2,
    duration: "2-3 days",
    title: "VAT & Corporate\nTax Registration",
    description:
      "Complete registration with FTA for VAT and Corporate Tax with all required documentation Ongoing",
    position: "top",
  },
  {
    number: 3,
    duration: "2-5 days",
    title: "Monthly VAT & Annual Tax Filing",
    description:
      "Professional submission of VAT returns and Corporate Tax returns to FTA with full compliance",
    position: "bottom",
  },
  {
    number: 4,
    duration: "3-7 days",
    title: "FTA Audit Support\n& Defense",
    description:
      "Full representation during FTA audits, queries, and investigations with expert defense",
    position: "top",
  },
];

const benefits = [
  "100% FTA Compliant",
  "Audit Protected",
  "Tax Optimized",
  "Peace of Mind",
];

export const ClientTestimonialsSection = ()=> {
    
    const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="flex flex-col w-full items-center py-8 sm:py-12 md:py-16 relative bg-[#004eff] overflow-hidden">
      <Image
        className="absolute top-0 left-0 lg:block hidden"
        alt="Group"
        src="/group-691314581.png"
        fill
        style={{ objectFit: 'cover' }}
      />
      <Image
        className="absolute top-0 left-0"
        alt="Group"
        src="\Ellipse 2.svg"
        fill
        style={{ objectFit: 'cover' }}
      />
      
      <div className="relative flex flex-col items-center gap-6 lg:gap-10 w-full max-w-[1343px] px-4 lg:px-8 lg:pb-0 pb-[30px]">
        <header className="w-full">
          <div className="flex flex-col items-center gap-[5px]">
            <h2 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#100d3c] text-4xl lg:text-5xl text-center tracking-[0] leading-9">
              We Take You From Tax Chaos to
            </h2>
            <h2 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#2affff] text-4xl lg:text-5xl text-center tracking-[0] leading-9">
              Complete UAE Compliance
            </h2>
          </div>

          <p className="mt-[18px] [font-family:'Poppins',Helvetica] font-normal text-[#110E3CB2] text-[16px] lg:text-lg text-center tracking-[0] leading-6">
            Comprehensive UAE VAT &amp; Corporate Tax services in one expert
            team
          </p>
        </header>

        {/* Mobile/Tablet Timeline - Vertical Layout */}
        <div className="flex lg:hidden flex-col w-full gap-6">
          {processSteps.map((step) => (
            <Card key={step.number} className="w-full border border-[#00EDED]  rounded-2xl ">
              <CardContent className="flex flex-col items-center gap-1 lg:gap-4 p-4 lg:p-6">

                <div className="flex flex-col lg:flex-row items-center sm:items-center gap-0 lg:gap-4">
                  {/* STEP NUMBER CIRCLE */}
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-4 border-solid border-[#FFFFFF57]
                   bg-gradient-to-b from-[#00E0E0] to-[#0FF] bg-clip-padding
                    flex items-center justify-center flex-shrink-0
                  ">
                    <span className="[font-family:'Inter',Helvetica] font-bold text-[#110E3C] text-sm sm:text-base">
                      {step.number}
                    </span>
                  </div>

                  {/* DURATION BADGE */}
                  <div className="relative order-2 lg:order-none lg:mt-0 mt-[10px]">
                    <Image className="lg:w-[78px] lg:h-[30px] w-[66px] h-[28px] "
                      alt="Duration badge"
                      src="/union.svg"
                      width={78} height={30} 
                      />

                    <span className="
                      absolute
                      top-1 lg:top-1.5
                      left-2 lg:left-3
                      [font-family:'Inter',Helvetica]
                      font-semibold
                      text-white
                      text-xs lg:text-sm
                      whitespace-nowrap">
                      {step.duration}
                    </span>
                  </div>
                </div>

                <h3 className="[font-family:'Inter',Helvetica] font-bold text-[#dfdfdf] text-base sm:text-lg text-center leading-6">
                  {step.title}
                </h3>

                <p className="[font-family:'Inter',Helvetica] font-normal text-zinc-400 text-sm sm:text-[15.5px] text-center leading-5">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}

        </div>

        {/* Desktop Timeline - Horizontal Layout */}
        <div className="hidden lg:block relative w-full max-w-[1347px] h-[636.57px]">
          <Image className="absolute top-[364px] left-1/2 -translate-x-1/2 w-[1142px] h-px object-cover"
            alt="Timeline connector"
            src="/line.svg"
            width={800} height={600} />

          <div className="absolute top-0 right-0 w-[250px] h-[298px]">
            <Card className="w-full h-full rounded-[10px] border-transparent bg-gradient-to-br from-[#00FFFF] via-[#00FFFF] to-[#02ACAC] shadow-[#1635FF]">
              <CardContent className="flex flex-col gap-[16px] px-[11px] py-[8px] items-center">
                <Image className="w-[70px] h-[70px]"
                  alt="Mission accomplished shield"
                  src="/freepik--two-overlapping-luxury-security-shields-front-shie--566.png"
                  width={70} height={70} />

                <h3 className="flex  justify-center w-[214px] [font-family:'Inter',Helvetica] font-bold text-[#110E3C] text-lg text-center tracking-[-0.72px] leading-6">
                  Mission Accomplished!
                </h3>

                <div className="flex flex-col gap-[5px] w-full">
                  <p className="flex  justify-center w-full [font-family:'Inter',Helvetica] font-normal text-[rgba(17, 14, 60, 0.70)] text-[15.5px] tracking-[-0.62px] leading-5">
                    Your UAE Tax Compliance is Fully Managed
                  </p>

                  <div className="flex flex-col items-start gap-[5px]">
                    {benefits.map((benefit, index) => (
                      <div key={index} className="flex gap-[5px] items-start">
                        <span className="[font-family:'Inter',Helvetica] font-bold text-[#1635FF] text-[16px] text-base  tracking-[0] leading-6">
                          ✓
                        </span>
                        <span className="opacity-90 [font-family:'Inter',Helvetica] font-normal text-[rgba(17, 14, 60, 0.70)] text-[15px] tracking-[0] leading-6 whitespace-nowrap">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="absolute top-[335px] right-[40px] w-[60px] h-[60px] rounded-full border-[6px] bg-clip-padding border-solid border-[rgba(255,255,255,0.34)] bg-gradient-to-b from-[#00E0E0] to-[#00FFFF] flex items-center justify-center">
            <span className="[font-family:'Inter',Helvetica] font-bold text-[#110E3C] text-base tracking-[-0.64px] leading-6">
              5
            </span>
          </div>

          {processSteps.map((step, index) => {
            
            const desktopPositions = [
              { left: "0px", top: "295px" },   // Step 1
              { left: "250px", top: "131px" }, // Step 2
              { left: "530px", top: "295px" }, // Step 3
              { left: "788px", top: "131px" }, // Step 4
            ];

            return (
              <div
                key={step.number}
                className="absolute flex flex-col items-center gap-6"
                style={{
                  left: desktopPositions[index].left,
                  top: desktopPositions[index].top,
                  width: step.number === 5 ? "234px" : "214px",
                }}

              >
                {step.position === "bottom" && (
                  <>
                    <div className="flex flex-col items-start gap-2.5 ">
                      <div className="relative w-20 h-[35.26px]">
                        <Image className="absolute top-0 left-0 w-[78px] h-[35px] ml-[-15px]"
                          alt="Duration badge"
                          src="/union.svg"
                          width={800} height={600} />
                        <span className="absolute top-[5px] left-[0px] ml-[-5px] h-5 flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold text-white text-[15px] text-center tracking-[-0.60px] leading-5 whitespace-nowrap">
                          {step.duration}
                        </span>
                      </div>

                      <div className="w-[60px] h-[60px] ml-[-8px]  rounded-full border-[6px] bg-clip-padding border-solid border-[rgba(255,255,255,0.34)] bg-gradient-to-b from-[#00E0E0] to-[#00FFFF] flex items-center justify-center">
                        <span className="[font-family:'Inter',Helvetica] font-bold text-[#110E3C] text-base tracking-[-0.64px] leading-6">
                          {step.number}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-center w-full lg:min-w-[268px] gap-4 ml-[-30px]">
                      <h3 className="flex items-center justify-center w-[178px] [font-family:'Inter',Helvetica] font-bold text-[#dfdfdf] text-lg text-center tracking-[-0.72px] leading-6">
                        {step.title}
                      </h3>

                      <p className="flex items-center justify-center w-full [font-family:'Inter',Helvetica] font-normal text-[rgba(255,255,255,0.9)] text-[15.5px] text-center tracking-[-0.62px] leading-5">
                        {step.description}
                      </p>
                    </div>
                  </>
                )}

                {step.position === "top" && (
                  <>
                  {step.number===2 && (<div className="relative flex flex-col items-center w-full lg:min-w-[300px] gap-4 top-[70px]">
                      <p className="flex items-center justify-center w-full [font-family:'Inter',Helvetica] font-normal text-[rgba(255,255,255,0.9)] text-[15.5px] text-center tracking-[-0.62px] leading-5">
                        {step.description}
                      </p>
                      <h3 className="flex items-center justify-center w-[178px] [font-family:'Inter',Helvetica] font-bold text-[#FFFFFF] text-lg text-center tracking-[-0.72px] leading-6">
                        {step.title}
                      </h3>
                    </div>
                  )}
                  {step.number===4 && (<div className="relative flex flex-col items-center w-full lg:min-w-[230px] gap-4 top-[60px]">
                      
                      <h3 className="flex items-center justify-center w-[178px] [font-family:'Inter',Helvetica] font-bold text-[#FFFFFF] text-lg text-center tracking-[-0.72px] leading-6">
                        {step.title}
                      </h3>
                      <p className="flex items-center justify-center w-full [font-family:'Inter',Helvetica] font-normal text-[rgba(255,255,255,0.9)] text-[15.5px] text-center tracking-[-0.62px] leading-5">
                        {step.description}
                      </p>
                    </div>
                  )}
                    

                    <div className="flex flex-col items-center gap-[13px] ">
                      <div className="relative w-[60px] h-[60px] top-[60px] rounded-full border-[6px] bg-clip-padding border-solid border-[rgba(255,255,255,0.34)] bg-gradient-to-b from-[#00E0E0] to-[#00FFFF] flex items-center justify-center">
                        <span className="[font-family:'Inter',Helvetica] font-bold text-[#110E3C] text-base tracking-[-0.64px] leading-6">
                          {step.number}
                        </span>
                      </div>

                      <div className="relative w-20 h-[35.26px]">
                        <Image className="absolute left-0 w-[78px] h-[35px] top-[60px]"
                          alt="Duration badge"
                          src="/union-1.svg"
                          width={800} height={600} />
                        <span className="absolute top-[70px] left-[11px] h-5 flex items-center justify-center [font-family:'Inter',Helvetica] font-bold text-white text-[15px] text-center tracking-[-0.60px] leading-5 whitespace-nowrap">
                          {step.duration}
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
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
            className="z-10 flex items-center gap-2 py-[8px] px-[12px] lg:px-4 lg:py-2 rounded-lg border border-[#FFFFFF47] bg-[linear-gradient(148deg,#97B7FF4D_4.55%,#1635FF4D_136.08%)] cursor-pointer w-max">
            <div className="w-[40px] h-[40px] lg:w-[37px] lg:h-[37px] rounded-lg overflow-hidden bg-white">
              <Image
                  src="/chat_gif.gif"
                  alt="Chat icon"
                  width={37}
                  height={37}
                  className="w-full h-full object-cover"
                  unoptimized
              />
            </div>
            <div className=" [font-family:'Poppins',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal] relative z-10">Chat with Expert</div>
          </div>
      </div>
      <div className="flex items-center gap-2 mt-[50px] z-10">
        <Badge
          variant="secondary"
          className="bg-transparent border-0 [font-family:'Inter',Helvetica] font-medium text-[#54ffff] text-[12px] lg:text-[13px] text-center tracking-[0] leading-[15px]"
        >
          ⚡ 100% Money-Back Guarantee
        </Badge>
        <div className="w-px h-4 bg-[#00bc7d] rounded-[30px]" />
        <Badge
          variant="secondary"
          className="bg-transparent border-0 [font-family:'Inter',Helvetica] font-medium text-[#54ffff] text-[12px] lg:text-[13px] text-center tracking-[0] leading-[15px]"
        >
          ⚡ Fast Processing
        </Badge>
      </div>
      
    </section>



    
  );
};
