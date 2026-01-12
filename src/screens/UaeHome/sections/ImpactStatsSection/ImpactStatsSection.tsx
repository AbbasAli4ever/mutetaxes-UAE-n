import { Card, CardContent } from "../../../../components/ui/card";

const impactStats = [
  {
    value: "2,000+",
    label: "UAE Businesses Served",
  },
  {
    value: "80M+",
    label: "AED Tax Savings",
  },
  {
    value: "100%",
    label: "Compliance Rate",
  },
];

export const ImpactStatsSection = ()=> {
  return (
    <section className="flex gap-[24px] relative lg:mt-[136px] lg:max-w-[1152px] mx-auto lg:mb-[147px]">
      <div className="flex flex-col gap-3 flex-shrink-0">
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

      <div className="flex justify-center gap-6 flex-wrap">
        {impactStats.map((stat, index) => (
          <Card
            key={index}
            className="lg:w-[241px] shrink-0 bg-[#ffffff66] rounded-[14px] border border-solid border-[#ffffff4c] shadow-[0px_14px_14px_#7588ff1a] overflow-hidden"
          >
            <CardContent className="relative flex flex-col items-start gap-2 pt-[50px] px-[33px]">
              <div className="absolute top-[82px] left-[93px] w-[168px] h-[168px] bg-[#1635ff] rounded-[84px] blur-[82px]" />
              <div className="absolute top-[117px] left-32 w-[98px] h-[98px] bg-white rounded-[49px] blur-[82px]" />

              <div className="relative z-10 [font-family:'Bricolage_Grotesque',Helvetica] font-extrabold text-[#1635ff] text-[40px] tracking-[0] leading-6 whitespace-nowrap">
                {stat.value}
              </div>

              <div className="relative z-10 [font-family:'Poppins',Helvetica] font-normal text-[#100d3c] text-[17px] tracking-[0] leading-5">
                {stat.label}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
