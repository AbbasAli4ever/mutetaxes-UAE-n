"use client";
import { Card, CardContent } from "../../../../components/ui/card";
import NumberFlow from '@number-flow/react';
import { useState, useEffect } from "react";


const impactStats = [
  { value: 2000, suffix: "+", label: "UAE Businesses Served" },
  { value: 80, suffix: "M+", label: "AED Tax Savings" },
  { value: 100, suffix: "%", label: "Compliance Rate" },
];


export const ImpactStatsSection = ()=> {

   const [animateNumbers, setAnimateNumbers] = useState(false);


  useEffect(() => {
  
    setAnimateNumbers(true);

    const interval = setInterval(() => {
      setAnimateNumbers(false);
      setTimeout(() => {
        setAnimateNumbers(true);
      }, 1000);
    }, 5000);

    return () => clearInterval(interval);
  }, []);


  return (
    <section className="flex lg:flex-row flex-col gap-[24px] relative mt-[65px] lg:mt-[136px] lg:max-w-[1152px] mx-auto lg:mb-[147px] mb-[70px] items-center">
      <div className="flex flex-col gap-3 flex-shrink-0 ">
        <h2 className=" lg:mt-[33.5px] text-[#100d3c] text-[44px] lg:pr-[99px] leading-[36px] [font-family:'Bricolage_Grotesque',Helvetica] font-extrabold tracking-[0] whitespace-nowrap">
          Our Impacts
        </h2>

        <p className="[font-family:'Poppins',Helvetica] font-normal text-lg tracking-[0] leading-6">
          <span className="text-[#100d3cb2]">Serving </span>
          <span className="font-semibold text-[#1635ff]">2,000+</span>
          <span className="text-[#100d3cb2]">
            {" "}
            Businesses
            <br />
            Across the UAE
          </span>
        </p>
      </div>

      <div className="flex lg:flex-row flex-col justify-center gap-6 flex-wrap">
        {impactStats.map((stat, index) => (
          <Card
            key={index}
            className=" w-auto bg-[#ffffff66] rounded-[14px] border border-solid border-[#ffffff4c] shadow-[0px_14px_14px_#7588ff1a] overflow-hidden"
          >
            <CardContent className="relative flex flex-col gap-2 lg:pt-[50px] py-[25px] px-[33px] lg:w-[214px]">
              <div className="absolute top-[82px] left-[93px] w-[168px] h-[168px] bg-[#1635ff] rounded-[84px] blur-[82px]" />
              <div className="absolute top-[117px] left-32 w-[98px] mx-auto bg-white rounded-[49px] blur-[82px]" />

              <div className="relative flex items-baseline text-[#1635ff] lg:text-[40px] text-3xl font-extrabold [font-family:'Bricolage_Grotesque',Helvetica] leading-6">
                <span className="inline-block w-[5ch] text-right tabular-nums [backface-visibility:hidden]">
                <NumberFlow
                   value={animateNumbers ? stat.value : 0}
                  format={{ notation: "standard" }}
                  willChange={true}
                  transformTiming={{ duration: 1000 }}
                  spinTiming={{ duration: 1100 }}
                  opacityTiming={{ duration: 350 }}
                /></span>
                <span>{stat.suffix}</span>
                
              </div>

              <div className="relative  [font-family:'Poppins',Helvetica] font-normal text-[#100d3c] text-[17px] tracking-[0] leading-5">
                {stat.label}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
