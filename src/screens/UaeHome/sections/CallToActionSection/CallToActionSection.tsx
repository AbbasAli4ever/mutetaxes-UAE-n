import Image from "next/image";
import { Card, CardContent } from "../../../../components/ui/card";

const formationFeatures = [
  {
    icon: "/icon.svg",
    text: "Company Name Registration",
  },
  {
    icon: "/icon-6.svg",
    text: "Business Registration Certificate",
  },
  {
    icon: "/icon-5.svg",
    text: "Registered Office Address",
  },
];

const complianceYears = [
  {
    year: "2023",
    height: "h-[53px]",
    top: "top-[18px]",
  },
  {
    year: "2024",
    height: "h-16",
    top: "top-[7px]",
  },
  {
    year: "2025",
    height: "h-[58px]",
    top: "top-[13px]",
  },
  {
    year: "2026",
    height: "h-14",
    top: "top-[15px]",
  },
];

const taxBreakdown = [
  {
    label: "Corporate Tax",
    value: "16.5%",
  },
  {
    label: "No VAT/GST",
    value: "0%",
  },
  {
    label: "Capital Gains",
    value: "0%",
  },
];

const services = [
  {
    icon: "/container.svg",
    title: "Tax Filing",
    subtitle: "Annual & Quarterly",
    hasBorder: false,
  },
  {
    icon: "/container-1.svg",
    title: "Audit Services",
    subtitle: "Full Compliance",
    hasBorder: true,
  },
];

const additionalServices = [
  {
    title: "Company Secretary Services",
    status: "Included",
    statusColor: "text-black",
    wrapper: "/wrapper.svg",
  },
  {
    title: "Bookkeeping & Payroll",
    status: "Available",
    statusColor: "text-black",
    wrapper: "/wrapper-2.svg",
  },
  {
    title: "Tax Planning & Advisory",
    status: "Premium",
    statusColor: "text-[#58a4ff]",
    wrapper: "/wrapper-1.svg",
  },
];

export const CallToActionSection = (): JSX.Element => {
  return (
    <section className="relative w-full h-[1024px] bg-[#004eff] overflow-hidden">
      <Image
        className="object-cover"
        alt="Background"
        src="/bg.png"
        fill
        priority
      />

      <div className="absolute top-[410px] left-0 w-full h-[635px]">
        <Image
          className="object-cover"
          alt="Skyline"
          src="/skyline.png"
          fill
        />

        <div className="absolute left-1/2 -translate-x-1/2 top-[304px] w-full max-w-[1106px] px-4">
          <div className="relative w-full h-[274px]">
            <Card className="absolute w-[186px] h-[156px] top-[63px] left-0 bg-[#bbb7ff] rounded-[19.52px] overflow-hidden border-[4.88px] border-solid border-[#ffffff12] rotate-[-6.65deg] shadow-[inset_0px_-1.35px_13.54px_#ffffffa6]">
              <CardContent className="p-3 relative h-full">
                <div className="absolute top-[-102px] left-[141px] w-[368px] h-[194px] bg-[#0123ff] rounded-[184.11px/96.79px] rotate-[-25.55deg] blur-[70.39px]" />

                <div className="relative">
                  <div className="w-[130px] h-[11px]">
                    <div className="[font-family:'Bricolage_Grotesque',Helvetica] font-extrabold text-[#1a1308] text-[12.2px] tracking-[0] leading-[10.9px] whitespace-nowrap">
                      Formation Time
                    </div>
                  </div>

                  <div className="flex w-[116px] h-[33px] items-center gap-[8.29px] mt-[17px]">
                    <Image
                      className="relative rotate-[6.65deg]"
                      alt="Icon"
                      src="/icon.svg"
                      width={27.57}
                      height={27.57}
                    />

                    <div className="flex flex-col h-[32.94px] items-start gap-[4.14px] flex-1">
                      <div className="relative self-stretch w-full h-[18.65px]">
                        <div className="[font-family:'Inter',Helvetica] font-normal text-[#1635ff] text-[20.7px] tracking-[-1.04px] leading-[18.6px] whitespace-nowrap">
                          3-5 Days
                        </div>
                      </div>

                      <div className="relative self-stretch w-full h-[10.15px]">
                        <div className="[font-family:'Inter',Helvetica] font-normal text-[#1a1308] text-[9.8px] tracking-[0] leading-[10.2px] whitespace-nowrap">
                          Average formation time
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col w-[130px] h-[45px] items-start gap-[6.22px] mt-[11px]">
                    {formationFeatures.map((feature, index) => (
                      <div
                        key={index}
                        className="flex w-[130.1px] items-center gap-[6.22px]"
                      >
                        <Image
                          className="relative rotate-[6.65deg]"
                          alt="Icon"
                          src={feature.icon}
                          width={11.49}
                          height={11.49}
                        />

                        <div className="relative flex-1">
                          <div className="[font-family:'Inter',Helvetica] font-medium text-[#1a1308] text-[8.5px] tracking-[0] leading-[10.9px] whitespace-nowrap">
                            {feature.text}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="absolute w-[195px] h-[232px] top-[21px] right-0 bg-[#bbb6ff] rounded-[16.43px] overflow-hidden border-[5.55px] border-solid border-[#ffffff12] rotate-[22.18deg] shadow-[inset_0px_-1.03px_10.27px_#ffffffa6,-40px_24px_34px_#00000059]">
              <CardContent className="p-3.5 relative h-full">
                <div className="absolute top-[-29px] left-[153px] w-[279px] h-[147px] bg-[#00ffff] rounded-[139.62px/73.4px] rotate-[-15deg] blur-[53.38px]" />

                <div className="relative">
                  <div className="w-[216px] h-3">
                    <div className="[font-family:'Bricolage_Grotesque',Helvetica] font-extrabold text-[#1a1308] text-[13.3px] tracking-[0] leading-[12.0px] whitespace-nowrap">
                      Compliance success rate
                    </div>
                  </div>

                  <div className="w-[216px] h-[53px] flex flex-col gap-[9.1px] mt-[21px]">
                    <div className="w-[148.67px] h-[21.91px]">
                      <div className="[font-family:'Inter',Helvetica] font-normal text-black text-[27.4px] tracking-[-1.14px] leading-[21.9px] whitespace-nowrap">
                        99.8%
                      </div>
                    </div>

                    <div className="w-[179.2px] h-[22.37px]">
                      <div className="w-[179px] h-[11px]">
                        <div className="[font-family:'Inter',Helvetica] font-normal text-[#100d3c] text-[8px] tracking-[0] leading-[11.2px] whitespace-nowrap">
                          Our clients maintain perfect compliance
                        </div>
                      </div>

                      <div className="w-[179px] h-[11px] mt-0">
                        <div className="[font-family:'Inter',Helvetica] font-normal text-[#100d3c] text-[8px] tracking-[0] leading-[11.2px] whitespace-nowrap">
                          records with zero penalties or fines.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex w-[150px] items-center gap-[6.85px] mt-[22px]">
                    {complianceYears.map((yearData, index) => (
                      <div
                        key={index}
                        className="flex flex-col items-center justify-center gap-[4.57px] flex-1"
                      >
                        <div className="relative self-stretch w-full h-[70.93px]">
                          <div className="absolute top-px left-px w-8 h-[71px] bg-[#ffffff80] rounded-[2.28px] opacity-30" />

                          <div
                            className={`absolute ${yearData.top} left-px w-8 ${yearData.height} bg-[#00f6f6] rounded-[0px_0px_2.28px_2.28px]`}
                          />
                        </div>

                        <div className="relative self-stretch [font-family:'Inter',Helvetica] font-normal text-[#1a1308] text-[6.8px] text-center tracking-[0] leading-[10.3px]">
                          {yearData.year}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="absolute w-[186px] h-[161px] top-[74px] left-[236px] bg-[#b8b2ff] rounded-[13.24px] overflow-hidden border-[4.77px] border-solid border-[#ffffff12] rotate-[8.90deg] shadow-[inset_0px_-2.48px_8.27px_#ffffffa6] backdrop-blur-[14.06px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(14.06px)_brightness(100%)]">
              <CardContent className="p-3.5 relative h-full">
                <div className="absolute top-36 left-[-31px] w-[225px] h-[118px] bg-[#ff2d2d] rounded-[112.52px/59.16px] rotate-[8.98deg] blur-[43.02px]" />

                <div className="absolute top-[53px] left-[159px] w-[225px] h-[118px] bg-white rounded-[112.52px/59.16px] rotate-[-14.68deg] blur-[43.02px]" />

                <div className="relative">
                  <div className="w-[215px] h-6 flex flex-col gap-[2.3px]">
                    <div className="w-[149.12px] h-[11.92px]">
                      <div className="[font-family:'Bricolage_Grotesque',Helvetica] font-extrabold text-[#100d3c] text-[11.4px] tracking-[0] leading-[11.9px] whitespace-nowrap">
                        Tax Saving Potential
                      </div>
                    </div>

                    <div className="w-[157.27px] h-[9.54px]">
                      <div className="[font-family:'Inter',Helvetica] font-normal text-[#100d3c] text-[6.8px] tracking-[0] leading-[9.5px] whitespace-nowrap">
                        Annual Comparison
                      </div>
                    </div>
                  </div>

                  <div className="w-[149px] h-[22px] flex gap-[9.1px] mt-[18px]">
                    <div className="w-[72.15px] h-[21.8px]">
                      <div className="[font-family:'Inter',Helvetica] font-normal text-[#bd4141] text-[27.3px] tracking-[-1.14px] leading-[21.8px] whitespace-nowrap">
                        16.5%
                      </div>
                    </div>

                    <div className="w-[67.55px] h-[18.17px] flex bg-[#bd454133] rounded-[2.27px] mt-[1.8px]">
                      <div className="inline-flex mt-[4.5px] w-[53.52px] h-[9.08px] ml-[9.1px] items-center gap-[4.14px]">
                        <Image
                          className="relative rotate-[-8.90deg]"
                          alt="Icon"
                          src="/icon-7.svg"
                          width={10.38}
                          height={10.38}
                        />

                        <div className="relative w-[40.3px] h-[7.27px]">
                          <div className="[font-family:'Inter',Helvetica] font-normal text-[#bd4141] text-[9.1px] tracking-[0] leading-[7.3px] whitespace-nowrap">
                            Low Rate
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="w-[152px] h-[43px] mt-[9px]">
                    {taxBreakdown.map((item, index) => (
                      <div
                        key={index}
                        className={`w-[136px] h-[11px] flex ${index === 0 ? "gap-[62.2px]" : index === 1 ? "" : "gap-[9.1px]"} ${index > 0 ? "mt-4" : ""}`}
                      >
                        <div className="w-[63.58px] h-[11.13px]">
                          <div className="[font-family:'Inter',Helvetica] font-normal text-[#100d3c] text-[7.9px] tracking-[0] leading-[11.1px] whitespace-nowrap">
                            {item.label}
                          </div>
                        </div>

                        <div
                          className={`[font-family:'Inter',Helvetica] font-normal text-[#100d3c] text-[7.9px] tracking-[0] leading-[11.1px] whitespace-nowrap ${index === 0 ? "" : index === 1 ? "ml-[73.8px]" : "ml-[63.8px]"}`}
                        >
                          {item.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="absolute w-[208px] h-[210px] top-[21px] left-[21px] bg-[#b8b2ff] rounded-[14.73px] overflow-hidden border-[5.52px] border-solid border-[#ffffff12] rotate-[-18.76deg] shadow-[inset_0px_-2.87px_9.57px_#ffffffa6,40px_24px_34px_#00000059]">
              <CardContent className="p-[11px] relative h-full">
                <div className="absolute top-[173px] left-[-99px] w-[260px] h-[137px] bg-[#ffbc58] rounded-[130.2px/68.45px] rotate-[19.45deg] blur-[49.78px]" />

                <div className="relative">
                  <div className="w-[175px] h-2.5">
                    <div className="[font-family:'Bricolage_Grotesque',Helvetica] font-extrabold text-[#1a1308] text-[11px] tracking-[0] leading-[9.7px] whitespace-nowrap">
                      Our Services
                    </div>
                  </div>

                  <div className="w-[175px] h-[151px] flex flex-col mt-[17px]">
                    {services.map((service, index) => (
                      <div
                        key={index}
                        className={`flex w-[174.99px] ${index === 0 ? "h-[30.47px]" : "h-[38.23px]"} flex-col items-start pt-[5.54px] ${index === 0 ? "pb-0" : "pb-[0.37px]"} px-[5.54px] ${index === 0 ? "bg-[#ffffff1a]" : ""} rounded-[3.69px] ${index === 1 ? "mt-[7.4px] border-b-[0.37px] [border-bottom-style:solid] border-[#98989866]" : ""}`}
                      >
                        <div className="relative self-stretch w-full h-[19.39px]">
                          <Image
                            className="absolute -top-0.5 -left-0.5 rotate-[18.76deg]"
                            alt="Container"
                            src={service.icon}
                            width={23}
                            height={23}
                          />

                          <div className="absolute top-px left-6 h-[19px] flex flex-col">
                            <div className="h-[10.34px]">
                              <div className="[font-family:'Inter',Helvetica] font-normal text-[#1a1308] text-[8.3px] tracking-[0] leading-[10.3px] whitespace-nowrap">
                                {service.title}
                              </div>
                            </div>

                            <div className="h-[9.05px] mt-0">
                              <div className="[font-family:'Inter',Helvetica] font-normal text-[#7a7a7a] text-[6.4px] tracking-[0] leading-[9.0px] whitespace-nowrap">
                                {service.subtitle}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}

                    {additionalServices.map((service, index) => (
                      <div
                        key={index}
                        className="w-[174.99px] h-[16.44px] relative mt-[11.1px]"
                      >
                        <div className="absolute top-0 left-0 w-[175px] h-[9px] flex">
                          <div className="flex-1">
                            <div className="[font-family:'Inter',Helvetica] font-medium text-[#1a1308] text-[7.4px] tracking-[0] leading-[9.0px] whitespace-nowrap">
                              {service.title}
                            </div>
                          </div>

                          <div className="ml-auto">
                            <div
                              className={`[font-family:'Inter',Helvetica] font-medium ${service.statusColor} text-[6.5px] tracking-[0] leading-[9.0px] whitespace-nowrap`}
                            >
                              {service.status}
                            </div>
                          </div>
                        </div>

                        <Image
                          className="absolute top-[-13px] left-1 rotate-[18.76deg]"
                          alt="Wrapper"
                          src={service.wrapper}
                          width={166}
                          height={58}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
