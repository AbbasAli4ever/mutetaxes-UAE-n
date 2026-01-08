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

export const TrustedBySection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-[42px] py-12">
      <header className="flex flex-col items-center gap-6 w-full max-w-[1152px]">
        <Badge
          variant="outline"
          className="bg-[#1635ff33] border-[#1635ff] text-[#1635ff] px-5 py-2 rounded-full [font-family:'Poppins',Helvetica] font-medium text-sm"
        >
          WHAT YOU&#39;RE GETTING
        </Badge>

        <h2 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#100d3c] text-5xl text-center tracking-[0] leading-9">
          Why Choose MuteTaxes UAE?
        </h2>
      </header>

      <div className="flex items-start gap-[15px] w-full max-w-[1152px]">
        <div className="flex flex-col w-[305px] gap-3">
          {featureCardsLeft.map((card, index) => (
            <Card
              key={`left-card-${index}`}
              className="bg-[#ffffff99] border-[#6e6eff33] rounded-2xl"
            >
              <CardContent className="flex flex-col gap-4 pt-[25px] pb-px px-[25px]">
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
        />

        <div className="flex flex-col w-[306px] gap-3">
          {featureCardsRight.map((card, index) => (
            <Card
              key={`right-card-${index}`}
              className="bg-[#ffffff99] border-[#6e6eff33] rounded-2xl"
            >
              <CardContent className="flex flex-col gap-4 pt-[25px] pb-px px-[25px]">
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

      {/* <div className="flex items-center gap-4">
        <Button className="relative overflow-hidden rounded-lg border border-[#ffffff47] bg-[linear-gradient(148deg,rgba(151,183,255,1)_0%,rgba(22,53,255,1)_100%),linear-gradient(139deg,rgba(69,125,255,1)_0%,rgba(10,34,190,1)_100%)] px-[11px] py-2 gap-2.5">
          <div className="absolute top-[-62px] left-[-13px] w-[248px] h-[74px] bg-[#e8ebff] rounded-[124px/37px] blur-[17px]" />
          <Image
            className="relative"
            alt="Book meeting icon"
            src="/rectangle-5-7.png"
            width={37}
            height={37}
          />
          <span className="relative [font-family:'Poppins',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal]">
            Book a Meeting
          </span>
        </Button>

        <Button
          variant="outline"
          className="border-[#1635ff] bg-[linear-gradient(150deg,rgba(151,183,255,0.3)_0%,rgba(22,53,255,0.3)_100%)] px-[11px] py-2 gap-2.5 rounded-lg"
        >
          <Image
            alt="Chat icon"
            src="/rectangle-5-8.png"
            width={37}
            height={37}
          />
          <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#1635ff] text-xl tracking-[0] leading-[normal]">
            Chat with Expert
          </span>
        </Button>
      </div> */}
      <div className="flex flex-col md:flex-row items-center gap-4  w-full md:w-auto">
        <Button className="px-[11px] py-[25px] shadow-[0px_7px_14px_#0000005e] rounded-[8px] border border-[rgba(255,255,255,0.28)] bg-[linear-gradient(142deg,#97B7FF_5.14%,#1635FF_100.3%),linear-gradient(130deg,#457DFF_6.47%,#0A22BE_100%)] relative overflow-hidden hover:opacity-90">
        <div className="absolute top-[-62px] left-[-13px] w-[248px] h-[74px] bg-[#e8ebff] rounded-[124px/37px] blur-[17px]"/>
          <Image
          className="relative z-10"
          alt="Meeting icon"
          src="/rectangle-5-2.png"
          width={37}
          height={37}
        />
        <span className="[font-family:'Poppins',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal] relative z-10">
          Book a Meeting
        </span>
        </Button>
        <div className="z-10 flex items-center gap-2 p-2 md:px-4 md:py-2 rounded-lg border border-[#1635FF] bg-[linear-gradient(148deg,#97B7FF4D_4.55%,#1635FF4D_136.08%)] cursor-pointer w-max">
          <div className="w-[37px] h-[37px] rounded-lg overflow-hidden bg-white">
            <Image
                src="/Chat_gif.gif"
                alt="Chat icon"
                width={37}
                height={37}
                className="w-full h-full object-cover"
            />
          </div>
          <div className=" [font-family:'Poppins',Helvetica] font-semibold text-[#1635FF] text-xl tracking-[0] leading-[normal] relative z-10">Chat with Expert</div>
        </div>
      </div>
    </section>
  );
};
