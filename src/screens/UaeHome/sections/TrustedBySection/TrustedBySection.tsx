"use client";

import Image from "next/image";
import { Badge } from "../../../../components/ui/badge";
// import { useEffect, useRef } from "react"

export const TrustedBySection = () => {

  const logos: string[] = [
    "/logos/logo1.png",
    "/logos/logo2.png",
    "/logos/logo3.png",
    "/logos/logo4.png",
    "/logos/logo5.png",
    "/logos/logo6.png",
    "/logos/logo7.png",
    "/logos/logo8.png",
    "/logos/logo9.png",
    "/logos/logo10.png",
    "/logos/logo11.png",
    "/logos/logo12.png",
    "/logos/logo13.png",
    "/logos/logo14.png",
    "/logos/logo15.png",
    "/logos/logo16.png",
    "/logos/logo17.png",
  ]


  return (
    <section className="flex flex-col w-full items-center gap-[18px] relative lg:mt-[120px]">
      <div className="flex flex-col w-[338px] items-center gap-[9px] relative">
        <Badge
          variant="outline"
          className="inline-flex items-center justify-center gap-2.5 px-4 py-[10px] rounded-[40px] border border-solid border-[#1635ff52] bg-[linear-gradient(0deg,rgba(22,53,255,0.1)_0%,rgba(22,53,255,0.1)_100%)] hover:bg-[linear-gradient(0deg,rgba(22,53,255,0.1)_0%,rgba(22,53,255,0.1)_100%)]">
          <span className="[font-family:'Poppins',Helvetica] font-medium text-[#1635ff] text-xs tracking-[0] leading-[10.3px] whitespace-nowrap">
            BUILT WITH ❤ IN THE UAE
          </span>
        </Badge>

        <h2 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#1a1308] text-[44px] text-center tracking-[0] leading-[39px]">
          Trusted By
        </h2>
      </div>

    <div className="relative w-full max-w-[1170px] mx-auto overflow-hidden group">
      <div
        className="
          flex items-center gap-[31.589px] w-max
          animate-scroll
          group-hover:[animation-play-state:paused]
        "
      >
        {[...logos, ...logos].map((src, index) => (
          <div
            key={index}
            className="relative w-[129.596px] h-[52.648px] flex-shrink-0"
          >
            <Image
              src={src}
              alt="Partner logo"
              fill
              className="object-contain"
            />
          </div>
        ))}
      </div>
  </div>


    
    </section>
  );
};
