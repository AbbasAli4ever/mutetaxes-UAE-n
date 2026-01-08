import Image from "next/image";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const expertCards = [
  {
    top: "top-[5px]",
    left: "left-[133px]",
    rotation: "-rotate-2",
    logo: "/company-s-logo.png",
    title: "Tax Advisor",
    icon: "/icon-3.svg",
    tags: ["FTA", "VAT", "Tax Support"],
    tagBg: ["bg-[#d8ddff]", "bg-[#d8ddff]", "bg-[#1635ff2b]"],
  },
  {
    top: "top-[157px]",
    left: "left-0.5",
    rotation: "rotate-2",
    logo: "/rectangle-37.png",
    isImage: true,
    title: "VAT Advisor",
    icon: "/icon-1.svg",
    tags: ["FTA", "VAT", "Tax Support"],
    tagBg: ["bg-[#d8ddff]", "bg-[#d8ddff]", "bg-[#d8ddff]"],
  },
  {
    top: "top-[308px]",
    left: "left-[111px]",
    rotation: "-rotate-2",
    logo: "/tech-logos---mailchimp.png",
    isBackground: true,
    title: "FTA Advisor",
    icon: "/icon-3.svg",
    tags: ["Corporate Tax", "Tax Planning", "FTA"],
    tagBg: ["bg-[#d8ddff]", "bg-[#d8ddff]", "bg-[#d8ddff]"],
  },
];

const servicesLinks = [
  "VAT Registration & Filing",
  "Corporate Tax Services",
  "FTA Audit Defense",
  "Tax Planning",
];

const companyLinks = ["About Us", "Pricing", "Contact", "Partners"];

const contactInfo = ["hello@mutetaxes.ae", "+971 50 123 4567"];

const socialLinks = ["Instagram", "Twitter", "Facebook", "LinkeInd"];

export const HeroSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-center gap-20 pt-20 pb-0 px-4 md:px-28 w-full bg-black">
      <div className="flex flex-col w-full max-w-[1216px] items-start gap-2.5 px-8 py-14 relative bg-[#1635ff] rounded-3xl">
        <Image
          className="absolute top-0 left-0 object-cover rounded-3xl"
          alt="Element turbine"
          src="/25347817-turbine-1.png"
          fill
          sizes="100vw"
          style={{ maxHeight: '364px' }}
        />

        <div className="inline-flex flex-col items-start gap-8 relative z-10">
          <div className="inline-flex flex-col items-start gap-4">
            <h1 className="w-full max-w-[770px] [font-family:'Bricolage_Grotesque',Helvetica] font-bold text-5xl tracking-[0] leading-[48px]">
              <span className="text-white leading-[50.9px]">
                Don&#39;t Let Tax Complexity{" "}
              </span>
              <span className="text-[#54ffff] leading-[50.9px]">
                Destroy Your Business
              </span>
            </h1>

            <p className="w-full max-w-[561px] [font-family:'Poppins',Helvetica] font-normal text-lg tracking-[0] leading-[27px]">
              <span className="[font-family:'Poppins',Helvetica] font-normal text-white text-lg tracking-[0] leading-[27px]">
                One partnership with MuteTaxes prevents all tax headaches. Join{" "}
              </span>
              <span className="font-medium text-white">2,000+</span>
              <span className="[font-family:'Poppins',Helvetica] font-normal text-white text-lg tracking-[0] leading-[27px]">
                {" "}
                successful UAE businesses who chose expertise.
              </span>
            </p>
          </div>

          <div className="inline-flex flex-col items-start gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <Button className="px-[11px] py-2 overflow-hidden shadow-[0px_7px_14px_#0000005e] bg-[linear-gradient(0deg,rgba(26,19,8,1)_0%,rgba(26,19,8,1)_100%)] inline-flex items-center justify-center gap-2.5 relative rounded-lg border-0 h-auto hover:bg-[linear-gradient(0deg,rgba(26,19,8,0.9)_0%,rgba(26,19,8,0.9)_100%)]">
                <div className="absolute top-[-62px] left-[-13px] w-[248px] h-[74px] bg-[#54ffff] rounded-[124px/37px] blur-[17px]" />
                <Image
                  className="relative"
                  alt="Rectangle"
                  src="/rectangle-5-5.png"
                  width={37}
                  height={37}
                />
                <span className="relative [font-family:'Poppins',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal]">
                  Book a Meeting
                </span>
              </Button>

              <Button className="px-[11px] py-2 border border-solid border-[#ffffff80] shadow-[0px_4px_4px_#00000040] bg-[linear-gradient(0deg,rgba(0,0,0,0.1)_0%,rgba(0,0,0,0.1)_100%)] inline-flex items-center justify-center gap-2.5 relative rounded-lg h-auto hover:bg-[linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%)]">
                <Image
                  className="relative"
                  alt="Rectangle"
                  src="/rectangle-5-6.png"
                  width={37}
                  height={37}
                />
                <span className="relative [font-family:'Poppins',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal]">
                  Chat with Expert
                </span>
              </Button>
            </div>

            <div className="flex flex-wrap items-start gap-2">
              <div className="[font-family:'Inter',Helvetica] font-medium text-[#54ffff] text-[13px] text-center tracking-[0] leading-[15px] whitespace-nowrap">
                ⚡ 100% Money-Back Guarantee
              </div>
              <div className="w-px h-4 bg-[#00bc7d] rounded-[30px]" />
              <div className="[font-family:'Inter',Helvetica] font-medium text-[#54ffff] text-[13px] text-center tracking-[0] leading-[15px] whitespace-nowrap">
                ⚡ Fast Processing
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden lg:block absolute top-[63px] right-[calc(50%-720px+917px)] w-[399px] h-[438px]">
        {expertCards.map((card, index) => (
          <Card
            key={index}
            className={`flex flex-col w-[264px] items-start gap-4 p-4 absolute ${card.top} ${card.left} bg-neutral-10 rounded-3xl border border-solid border-[#ededed] ${card.rotation} shadow-[8px_8px_56px_#0000004c]`}
          >
            <CardContent className="p-0 w-full">
              <div className="flex items-center gap-[157px] w-full">
                <div className="inline-flex items-start gap-3">
                  {card.isImage ? (
                    <div className="relative w-12 h-12">
                      <Image
                        className="rounded-[100px] object-cover"
                        alt="Expert avatar"
                        src={card.logo}
                        fill
                      />
                    </div>
                  ) : card.isBackground ? (
                    <div className="relative w-12 h-12 rounded-[50px]">
                      <Image
                        className="rounded-[50px] object-cover"
                        alt="Company logo"
                        src={card.logo}
                        fill
                      />
                    </div>
                  ) : (
                    <Image
                      className="relative rotate-2"
                      alt="Company logo"
                      src={card.logo}
                      width={49.65}
                      height={49.65}
                    />
                  )}

                  <div className="inline-flex flex-col items-start gap-2">
                    <div className="[font-family:'BDO_Grotesk-Medium',Helvetica] font-medium text-[#212427] text-base tracking-[-0.16px] leading-[19.2px] whitespace-nowrap">
                      {card.title}
                    </div>
                    <div className="inline-flex items-start gap-2.5">
                      <div className="[font-family:'Poppins',Helvetica] font-normal text-base tracking-[-0.16px] leading-[19.2px] text-[#9e9e9e] whitespace-nowrap">
                        Expert
                      </div>
                      <Image
                        className={`relative ${card.rotation === "-rotate-2" ? "rotate-2" : "-rotate-2"}`}
                        alt="Verified icon"
                        src={card.icon}
                        width={16.55}
                        height={16.55}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-4 w-full mt-4">
                <div className="inline-flex items-start gap-2 flex-wrap">
                  {card.tags.map((tag, tagIndex) => (
                    <Badge
                      key={tagIndex}
                      className={`inline-flex items-center justify-center gap-2.5 p-1.5 ${card.tagBg[tagIndex]} rounded-lg border-0 hover:${card.tagBg[tagIndex]}`}
                    >
                      <span className="[font-family:'BDO_Grotesk-Regular',Helvetica] font-normal text-[#1635ff] text-xs tracking-[0] leading-[18px] whitespace-nowrap">
                        {tag}
                      </span>
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <footer className="inline-flex flex-col items-start gap-14 w-full max-w-[1216px]">
        <div className="flex flex-col lg:flex-row w-full items-start justify-between gap-8">
          <div className="inline-flex flex-col items-start gap-4">
            <Image
              alt="MuteTaxes logo"
              src="/group-101.png"
              width={162.05}
              height={29.43}
            />
            <div className="inline-flex flex-col items-start gap-3">
              <div className="w-40 [font-family:'BDO_Grotesk-Regular',Helvetica] font-normal text-[#878787] text-base tracking-[0] leading-6">
                Communities
              </div>
              <div className="w-20 h-6" />
            </div>
          </div>

          <nav className="inline-flex flex-col items-start gap-4">
            <h3 className="w-40 [font-family:'BDO_Grotesk-DemiBold',Helvetica] font-bold text-white text-lg tracking-[0] leading-[27px]">
              Services
            </h3>
            <ul className="inline-flex flex-col items-start gap-3 list-none p-0">
              {servicesLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="w-40 [font-family:'BDO_Grotesk-Regular',Helvetica] font-normal text-[#878787] text-base tracking-[0] leading-6 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="inline-flex flex-col items-start gap-4">
            <h3 className="w-40 [font-family:'BDO_Grotesk-Regular',Helvetica] font-normal text-white text-lg tracking-[0] leading-[27px]">
              Company
            </h3>
            <ul className="inline-flex flex-col items-start gap-3 list-none p-0">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="w-40 [font-family:'BDO_Grotesk-Regular',Helvetica] font-normal text-[#878787] text-base tracking-[0] leading-6 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="inline-flex flex-col items-start gap-4">
            <h3 className="w-40 [font-family:'BDO_Grotesk-DemiBold',Helvetica] font-bold text-white text-lg tracking-[0] leading-[27px]">
              Get In Touch
            </h3>
            <address className="inline-flex flex-col items-start gap-3 not-italic">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={index === 0 ? `mailto:${info}` : `tel:${info}`}
                  className="w-40 [font-family:'BDO_Grotesk-Regular',Helvetica] font-normal text-[#878787] text-base tracking-[0] leading-6 hover:text-white transition-colors"
                >
                  {info}
                </a>
              ))}
            </address>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row w-full items-start justify-between gap-4 px-0 py-8 border-t border-solid border-[#ffffff26]">
          <nav className="flex flex-wrap w-full lg:w-[592px] items-start justify-between gap-4">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href="#"
                className="[font-family:'BDO_Grotesk-Regular',Helvetica] font-normal text-neutral-60 text-lg tracking-[0] leading-[27px] whitespace-nowrap hover:text-white transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>

          <p className="[font-family:'BDO_Grotesk-Regular',Helvetica] font-normal text-neutral-60 text-lg tracking-[0] leading-[27px] whitespace-nowrap">
            MuteTaxes 2026. all Rights Reserved
          </p>
        </div>
      </footer>
    </section>
  );
};
