"use client";
import Image from "next/image";
// import { useState, useEffect } from "react";


// const pricingTiers = [
//   {
//     id: "basic",
//     icon: "/frame-121-2.svg",
//     title: "Basic Compliance",
//     subtitle: "Perfect for small\nbusinesses",
//     price: 2999,
//     buttonText: "Get Started",
//     buttonVariant: "disabled" as const,
//     borderGradient:
//       "before:[background:linear-gradient(221deg,rgba(178,248,194,1)_0%,rgba(178,248,194,0)_100%)]",
//     headerBg: "bg-white",
//     featuresTextColor: "text-black",
//     features: [
//       { icon: "/frame-107-4.svg", text: "VAT Registration" },
//       { icon: "/frame-107-9.svg", text: "Quarterly VAT Filing" },
//       { icon: "/frame-107-5.svg", text: "Basic Tax Consultation" },
//       { icon: "/frame-107-11.svg", text: "Email Support" },
//     ],
//   },
//   {
//     id: "full",
//     icon: "/frame-121-1.svg",
//     title: "Full Protection",
//     subtitle: "Complete tax compliance for growing businesses",
//     price: 6999,
//     buttonText: "Add To Cart",
//     buttonVariant: "primary" as const,
//     borderGradient:
//       "before:[background:linear-gradient(49deg,rgba(178,248,194,1)_0%,rgba(178,248,194,0)_100%)]",
//     headerBg:
//       "[background:radial-gradient(circle_at_top_right,#00FFFF_0%,#1635FF_10%,#FFFFFF_25%)]",
//     featuresTextColor: "text-white",
//     mostPopular: true,
//     features: [
//       { icon: "/frame-107-13.svg", text: "Everything in Basic" },
//       { icon: "/frame-107-7.svg", text: "Corporate Tax Registration & Filing" },
//       { icon: "/frame-107-1.svg", text: "Monthly VAT Filing" },
//       { icon: "/frame-107.svg", text: "FTA Audit Support (up to 10 hours)" },
//       { icon: "/frame-107-3.svg", text: "Dedicated Tax Advisor" },
//     ],
//   },
//   {
//     id: "premium",
//     icon: "/frame-121.svg",
//     title: "Premium Advisory",
//     subtitle: "Maximum support for complex businesses Starting at",
//     price: 14999,
//     buttonText: "For AED 10M+ Revenue",
//     buttonVariant: "disabled-alt" as const,
//     borderGradient:
//       "before:[background:linear-gradient(235deg,rgba(178,248,194,1)_0%,rgba(178,248,194,0)_100%)]",
//     headerBg: "bg-white",
//     featuresTextColor: "text-[#100d3c]",
//     features: [
//       { icon: "/frame-107-10.svg", text: "Everything in Full Protection" },
//       { icon: "/frame-107-2.svg", text: "Unlimited FTA Audit Defense" },
//       { icon: "/frame-107-6.svg", text: "Advanced Tax Optimization" },
//       { icon: "/frame-107-12.svg", text: "Freezone Tax Structuring" },
//       { icon: "/frame-107-8.svg", text: "Senior Tax Partner Access" },
//     ],
//   },
// ];
const features = [
  "Monthly Bookkeeping",
  "Annual Bookkeeping",
  "VAT Filing",
  "Annual Corporate Tax Filing",
  "Monthly Management Report",
  "Annual Management Report",
];

export const ChooseYourTaxSection = ()=> {

  // const [animateNumbers, setAnimateNumbers] = useState(false);
  
  
    // useEffect(() => {
    
    //   setAnimateNumbers(true);
  
    //   const interval = setInterval(() => {
    //     setAnimateNumbers(false);
    //     setTimeout(() => {
    //       setAnimateNumbers(true);
    //     }, 1000);
    //   }, 5000);
  
    //   return () => clearInterval(interval);
    // }, []);
  

  return (
    <section className="relative w-full bg-[#004eff] overflow-hidden py-[75px] pb-[60px]">
      <Image
        className="absolute right-[-120px] bottom-[-152px]"
        alt="Ellipse"
        src="/ellipse-2-1.svg"
        width={1767}
        height={709}
      />

      <Image
        className="absolute top-0 left-0"
        alt="Group"
        src="/group-691314581-1.png"
        fill
        style={{ objectFit: 'cover' }}
      />

      <div className="relative flex flex-col gap-6 sm:gap-12 items-center  max-w-[1152px] lg:mx-auto mx-0 sm:mx-[30px] px-4 sm:px-[25px]">
        {/* <div className="flex justify-center mb-[39px]">
          <div className="flex justify-center items-center bg-[#ffc2c2] rounded-[33554400px] border border-solid border-[#ff000080] lg:px-4 px-[40px] py-[7px]">
            <div className="[font-family:'Poppins',Helvetica] font-medium text-[#ff2d2d] text-[12px] lg:leading-[20px] leading-[16px] lg:text-sm text-center tracking-[0] lg:whitespace-nowrap">
              🔥 Prices Increase January 15 • Lock in current pricing
            </div>
          </div>
        </div> */}

        <div className="flex flex-col items-center lg:gap-[18px] gap-[12px] w-full">
          <div className="w-full">
            <div className="flex justify-center">
              <h2 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#100d3c] text-4xl lg:text-5xl text-center tracking-[0] leading-9 lg:whitespace-nowrap">
                Choose Your Tax Service Level
              </h2>
            </div>
          </div>

          <p className="[font-family:'Poppins',Helvetica] font-normal text-[#100d3cb2] text-lg text-center tracking-[0] leading-6">
            Professional tax compliance packages for every business size
          </p>
        </div>

        {/* <div className="flex lg:flex-row flex-col gap-6 w-full max-w-[1016px] lg:mt-[93px] mt-[40px]">
          {pricingTiers.map((tier) => (
            <div key={tier.id} className="flex flex-col lg:gap-[20px] gap-[8px] flex-1 relative">
              {tier.mostPopular && (
                <div className="absolute top-[-16px] left-1/2 translate-x-[10%] z-20">
                  <div className="inline-flex items-center justify-center gap-1 px-3 py-1 rounded-[99px] overflow-hidden border-[3px] border-solid border-white rotate-[1.44deg] relative">
                    <div className="relative z-[1] [font-family:'Poppins',Helvetica] font-medium text-black lg:text-[16px] text-[14px] tracking-[0] leading-[normal]">
                      Most Popular
                    </div>
                    <div className="absolute w-[calc(100%)] h-[calc(100%)] top-0 left-0 z-0 bg-[#00ffff]" />
                  </div>
                </div>
              )}

              <div className={`flex p-4 items-start gap-2.5 self-stretch rounded-2xl  ${tier.headerBg}`}>
                <Image className="flex-shrink-0" alt="Frame" src={tier.icon} width={48} height={48} />
                <div className="flex flex-col gap-2.5 flex-1">
                  <div className="[font-family:'Bricolage_Grotesque',Helvetica] font-semibold text-black text-[20px] tracking-[0] leading-[normal]">
                    {tier.title}
                  </div>
                  <div className="opacity-60 [font-family:'Poppins',Helvetica] font-normal text-black text-[15px] tracking-[0] leading-[normal] whitespace-pre-line ">
                    {tier.subtitle}
                  </div>
                </div>
              </div>
              <Card
                className={`flex-1 bg-white rounded-2xl border-[none] before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-2xl before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none`}
              >
                <CardContent className="flex flex-col gap-[30px] p-5">
                  <div className="flex flex-col gap-2.5">
                    <div className="relative h-11">
                      <div className="absolute top-[7px] left-0 [font-family:'Poppins',Helvetica] font-semibold text-[#100d3c] text-base tracking-[0] leading-[normal]">
                        AED
                      </div>
                      <div
                        className={`absolute top-[7px] ${tier.id === "basic" ? "left-36" : tier.id === "full" ? "left-[143px]" : "left-[163px]"} ${tier.id === "basic" ? "text-[#4d4d4d]" : "text-[#100d3c]"} opacity-60 [font-family:'Poppins',Helvetica] font-normal text-base tracking-[0] leading-[normal]`}
                      >
                        /Year
                      </div>
                      <div className="absolute top-0 left-[35px] [font-family:'Poppins',Helvetica] font-bold text-[#100d3c] text-4xl tracking-[0] leading-[normal]">
                        
                        <NumberFlow
                   value={animateNumbers ? tier.price : 0}
                  format={{ notation: "standard" }}
                  willChange={true}
                  transformTiming={{ duration: 1000 }}
                  spinTiming={{ duration: 1100 }}
                  opacityTiming={{ duration: 350 }}
                />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-5">
                    <Button
                      className={`w-full rounded-xl ${
                        tier.buttonVariant === "primary"
                          ? "bg-[#1635ff] text-white hover:bg-[#1635ff]/90 font-semibold"
                          : tier.buttonVariant === "disabled"
                            ? "bg-[#00000033] text-black hover:bg-[#00000033] font-medium"
                            : "bg-[#cccccc] text-[#100d3c] hover:bg-[#cccccc] font-medium"
                      } [font-family:'Poppins',Helvetica] text-sm tracking-[0] leading-[normal]`}
                    >
                      {tier.buttonText}
                    </Button>

                    <div className="flex flex-col gap-3.5">
                      <div
                        className={`[font-family:'Inter',Helvetica] font-semibold ${tier.featuresTextColor} text-base tracking-[0] leading-[25.6px]`}
                      >
                        Features
                      </div>

                      <div className="flex flex-col gap-4">
                        {tier.features.map((feature, index) => (
                          <div key={index} className="flex items-start gap-2.5">
                            <Image
                              className="flex-shrink-0"
                              alt="Frame"
                              src={feature.icon}
                              width={20}
                              height={20}
                            />
                            <div className="flex-1 [font-family:'Poppins',Helvetica] font-medium text-[#100d3c] text-sm tracking-[0] leading-[22.4px]">
                              {feature.text}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div> */}
        <div className="bg-[#f6fbff]  py-8 md:py-10 rounded-2xl p-4 md:p-6 flex flex-col md:flex-row items-start gap-6 md:gap-8 w-full max-w-[1040px] mx-auto shadow-lg">
          {/* Left Side: Plan Details */}
          <div className="flex-1 flex flex-col gap-3 md:gap-4 min-w-[0] md:min-w-[250px] font-inter w-full">
            <div>
              <h3 className="font-semibold text-lg text-black font-inter">
                Expert Accounting
              </h3>
              <p className="text-sm text-[#6b7280] mt-1">
                Perfect for new businesses
                <br />
                testing UAE market
              </p>
            </div>
            <div className="flex items-end gap-1 mt-2">
              <span className="font-semibold mb-3">AED</span>
              <span className="text-2xl md:text-3xl font-bold text-black">
                500
              </span>
              <span className="text-sm md:text-base text-[#6b7280]">
                /Month
              </span>
            </div>
            <div>
              <button
                className="w-full h-9 md:h-10 rounded-xl bg-[#004EFF] text-white font-medium text-xs md:text-sm mt-2 cursor-pointer"
                disabled
              >
                Get Started in 7 Days
              </button>
            </div>
          </div>
          {/* Right Side: What's Included */}
          <div className="bg-white rounded-xl p-4 md:p-5 flex-1 min-w-[0] md:min-w-[220px] w-full md:w-auto shadow font-inter md:h-[280px]">
            <h4 className="font-semibold text-xs md:text-sm text-black mb-3 md:mb-4 tracking-widest">
              WHAT'S INCLUDED:
            </h4>
            <ul className="flex flex-col gap-2 md:gap-3 text-xs md:text-sm text-black list-none">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <Image
                    src="./frame-107-1.svg"
                    height={10}
                    width={10}
                    alt="check"
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* <div className="flex justify-center mt-[20px]">
          <div className="flex justify-center items-center bg-[#ffefd7] rounded-[33554400px]  border border-solid border-[#ffa827] px-4 ">
            <div className="[font-family:'Poppins',Helvetica] font-medium text-[#ffa827] text-[12px] lg:leading-[20px] leading-[16px] lg:text-sm text-center tracking-[0] lg:whitespace-nowrap py-[9px]">
              🎁 BONUS: Book Today, Get Free Tax Health Assessment (AED 1,500
              Value)
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
};
