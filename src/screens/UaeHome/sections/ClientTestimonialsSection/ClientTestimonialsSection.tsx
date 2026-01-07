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

export const ClientTestimonialsSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#004eff] overflow-hidden py-[132px]">
      <Image
        className="absolute right-[-657px] bottom-[-270px]"
        alt="Ellipse"
        src="/ellipse-2.svg"
        width={2946}
        height={945}
      />

      <Image
        className="absolute top-0 left-0"
        alt="Group"
        src="/group-691314581.png"
        fill
        style={{ objectFit: 'cover' }}
      />

      <div className="relative flex flex-col w-full max-w-[1152px] mx-auto items-center gap-[18px] px-4">
        <header className="w-full">
          <div className="flex flex-col items-center gap-[5px]">
            <h2 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#100d3c] text-5xl text-center tracking-[0] leading-9">
              We Take You From Tax Chaos to
            </h2>
            <h2 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#2affff] text-5xl text-center tracking-[0] leading-9">
              Complete UAE Compliance
            </h2>
          </div>

          <p className="mt-[18px] [font-family:'Poppins',Helvetica] font-normal text-[#100d3cb2] text-lg text-center tracking-[0] leading-6">
            Comprehensive UAE VAT &amp; Corporate Tax services in one expert
            team
          </p>
        </header>

        <div className="relative w-full max-w-[1356px] mt-[44px]">
          <div className="relative flex items-center justify-between w-full">
            <Image
              className="absolute top-[364px] left-1/2 -translate-x-1/2 object-cover"
              alt="Line"
              src="/line.svg"
              width={1142}
              height={1}
            />

            <div className="relative flex items-end justify-between w-full px-[102px]">
              {processSteps.map((step, index) => (
                <div
                  key={step.number}
                  className={`flex flex-col items-center gap-6 ${
                    step.position === "top" ? "flex-col-reverse" : ""
                  } ${index === 0 ? "w-[268px]" : index === 1 ? "w-[300px]" : index === 2 ? "w-[298px]" : "w-[266px]"}`}
                >
                  {step.position === "bottom" && (
                    <div className="flex flex-col items-center gap-2.5">
                      <div className="relative w-20 h-[35.26px]">
                        <Image
                          className="absolute top-0 left-0"
                          alt="Union"
                          src={
                            index === 0
                              ? "/union.svg"
                              : index === 2
                                ? "/union-2.svg"
                                : "/union.svg"
                          }
                          width={78}
                          height={35}
                        />
                        <div className="absolute top-[5px] left-[11px] h-5 flex items-center justify-center [font-family:'Figtree',Helvetica] font-semibold text-white text-[15px] text-center tracking-[-0.60px] leading-5 whitespace-nowrap">
                          {step.duration}
                        </div>
                      </div>
                      <div className="flex w-[60px] h-[60px] items-center justify-center gap-1 rounded-[100px] border-[6px] border-solid border-[#ffffff57] bg-[linear-gradient(180deg,rgba(0,224,224,1)_0%,rgba(0,255,255,1)_100%)]">
                        <div className="[font-family:'Poppins',Helvetica] font-bold text-[#100d3c] text-base tracking-[-0.64px] leading-6">
                          {step.number}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col items-center gap-4">
                    <h3 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-white text-lg text-center tracking-[0] leading-[22px] whitespace-pre-line">
                      {step.title}
                    </h3>
                    <p className="[font-family:'Poppins',Helvetica] font-normal text-[#ffffffe6] text-base text-center tracking-[-0.64px] leading-5">
                      {step.description}
                    </p>
                  </div>

                  {step.position === "top" && (
                    <div className="flex flex-col items-center gap-[13px]">
                      <div className="flex w-[60px] h-[60px] items-center justify-center gap-1 rounded-[100px] border-[6px] border-solid border-[#ffffff57] bg-[linear-gradient(180deg,rgba(0,224,224,1)_0%,rgba(0,255,255,1)_100%)]">
                        <div className="[font-family:'Poppins',Helvetica] font-bold text-[#100d3c] text-base tracking-[-0.64px] leading-6">
                          {step.number}
                        </div>
                      </div>
                      <div className="relative w-20 h-[35.26px]">
                        <Image
                          className="absolute top-0 left-0"
                          alt="Union"
                          src={index === 1 ? "/union-1.svg" : "/union.svg"}
                          width={78}
                          height={35}
                        />
                        <div className="absolute top-2.5 left-[11px] h-5 flex items-center justify-center [font-family:'Figtree',Helvetica] font-bold text-white text-[15px] text-center tracking-[-0.60px] leading-5 whitespace-nowrap">
                          {step.duration}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              <div className="absolute top-0 right-0 flex flex-col items-center gap-6">
                <Card className="w-[238px] rounded-[10px] overflow-hidden shadow-[0px_4px_66px_#6c04fd6e] border-0">
                  <CardContent className="relative p-0">
                    <div className="flex flex-col items-center gap-4 px-[11px] py-2 bg-[#00ffff] rounded-[10px] shadow-[0px_4px_44px_#6c04fd]">
                      <Image
                        className="absolute top-20 left-[-454px]"
                        alt="Rectangle"
                        src="/rectangle-1.svg"
                        width={880}
                        height={583}
                      />

                      <Image
                        className="relative z-10"
                        alt="Freepik two"
                        src="/freepik--two-overlapping-luxury-security-shields-front-shie--566.png"
                        width={70}
                        height={70}
                      />

                      <h3 className="relative z-10 w-[214px] [font-family:'Figtree',Helvetica] font-bold text-[#100d3c] text-lg text-center tracking-[-0.72px] leading-6">
                        Mission Accomplished!
                      </h3>

                      <div className="relative z-10 flex flex-col items-start gap-[5px] w-full">
                        <p className="w-[194px] [font-family:'Poppins',Helvetica] font-normal text-[#100d3cb2] text-[15.5px] tracking-[-0.62px] leading-5">
                          Your UAE Tax Compliance is Fully Managed
                        </p>

                        <div className="flex flex-col gap-[5px]">
                          {benefits.map((benefit, index) => (
                            <div
                              key={index}
                              className="flex items-start gap-[5px]"
                            >
                              <span className="[font-family:'Figtree',Helvetica] font-normal text-[#1635ff] text-base text-center tracking-[0] leading-6">
                                ✓
                              </span>
                              <span className="opacity-90 [font-family:'Poppins',Helvetica] font-normal text-[#100d3cb2] text-[15px] text-center tracking-[0] leading-6">
                                {benefit}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Image
                        className="absolute top-[-3083px] left-[-1156px]"
                        alt="Rectangle"
                        src="/rectangle.svg"
                        width={297}
                        height={829}
                      />
                    </div>
                  </CardContent>
                </Card>

                <div className="flex w-[60px] h-[60px] items-center justify-center gap-1 rounded-[100px] border-[6px] border-solid border-[#ffffff57] bg-[linear-gradient(180deg,rgba(0,224,224,1)_0%,rgba(0,255,255,1)_100%)]">
                  <div className="[font-family:'Poppins',Helvetica] font-bold text-[#100d3c] text-base tracking-[-0.64px] leading-6">
                    5
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-[118px]">
          <Button className="relative flex items-center justify-center gap-2.5 px-[11px] py-2 rounded-lg overflow-hidden border border-solid border-[#ffffff47] bg-[linear-gradient(148deg,rgba(151,183,255,1)_0%,rgba(22,53,255,1)_100%),linear-gradient(139deg,rgba(69,125,255,1)_0%,rgba(10,34,190,1)_100%)] hover:opacity-90">
            <div className="absolute top-[-62px] left-[-13px] w-[248px] h-[74px] bg-[#e8ebff] rounded-[124px/37px] blur-[17px]" />
            <Image
              className="relative z-10"
              alt="Rectangle"
              src="/rectangle-5-3.png"
              width={37}
              height={37}
            />
            <span className="relative z-10 [font-family:'Poppins',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal]">
              Book a Meeting
            </span>
          </Button>

          <Button className="px-[11px] py-2 border border-solid border-[#ffffff47] bg-[linear-gradient(150deg,rgba(151,183,255,0.3)_0%,rgba(22,53,255,0.3)_100%)] flex items-center justify-center gap-2.5 rounded-lg hover:opacity-90">
            <Image
              alt="Rectangle"
              src="/rectangle-5-4.png"
              width={37}
              height={37}
            />
            <span className="[font-family:'Poppins',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal]">
              Chat with Expert
            </span>
          </Button>
        </div>

        <div className="flex items-center gap-2 mt-[50px]">
          <Badge
            variant="secondary"
            className="bg-transparent border-0 [font-family:'Inter',Helvetica] font-medium text-[#54ffff] text-[13px] text-center tracking-[0] leading-[15px]"
          >
            ⚡ 100% Money-Back Guarantee
          </Badge>
          <div className="w-px h-4 bg-[#00bc7d] rounded-[30px]" />
          <Badge
            variant="secondary"
            className="bg-transparent border-0 [font-family:'Inter',Helvetica] font-medium text-[#54ffff] text-[13px] text-center tracking-[0] leading-[15px]"
          >
            ⚡ Fast Processing
          </Badge>
        </div>
      </div>
    </section>
  );
};
