import Image from "next/image";
import { Avatar, AvatarImage } from "../../../../components/ui/avatar";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";

export const HeaderSection = (): JSX.Element => {
  const avatars = [
    { src: "/ellipse-3.png", alt: "Founder 1" },
    { src: "/ellipse-4.png", alt: "Founder 2" },
    { src: "/ellipse-5.png", alt: "Founder 3" },
  ];

  const features = [
    { text: "💳 Flexible Payment Options" },
    { text: "⚡ Fast Processing" },
  ];

  return (
    <section className="flex flex-col w-full max-w-[927px] items-center gap-[22px] mx-auto px-4">
      <div className="flex flex-col items-center gap-8 w-full">
        <Badge className="inline-flex items-center justify-center gap-2.5 pl-[9px] pr-[18px] py-1.5 bg-[#ffffff3b] rounded-[40px] border border-solid border-[#ffffff2b] hover:bg-[#ffffff3b]">
          <div className="inline-flex items-center">
            {avatars.map((avatar, index) => (
              <Avatar
                key={index}
                className={`w-[34px] h-[34px] border border-solid border-white ${
                  index > 0 ? "ml-[-21px]" : ""
                }`}
              >
                <AvatarImage
                  src={avatar.src}
                  alt={avatar.alt}
                  className="object-cover"
                />
              </Avatar>
            ))}
          </div>
          <span className="[font-family:'Poppins',Helvetica] font-semibold text-white text-base tracking-[0] leading-[normal]">
            5,000+ Founders Trust Us
          </span>
        </Badge>

        <div className="flex flex-col items-center gap-10 w-full">
          <div className="flex flex-col items-center gap-6 w-full">
            <div className="relative w-full max-w-[929.14px] h-[197.75px]">
              <h1 className="absolute top-0 left-1/2 -translate-x-1/2 w-[927px] [font-family:'Bricolage_Grotesque',Helvetica] font-normal text-transparent text-[69.2px] text-center tracking-[0] leading-[69.2px]">
                <span className="font-extrabold text-white leading-[67.0px]">
                  Focus on Your{" "}
                </span>
                <span className="font-extrabold text-[#54ffff] leading-[67.0px]">
                  Company&#39;s
                  <br />
                  Growth&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                </span>
                <span className="font-extrabold text-white leading-[67.0px]">
                  Leave UAE Tax
                  <br />
                  Compliance to the Experts
                </span>
              </h1>
              <Image
                className="absolute top-[63px] left-[286px]"
                alt="Decorative arrow"
                src="/group-691314585.png"
                width={120}
                height={82}
              />
            </div>

            <p className="w-full max-w-[746.68px] [font-family:'Poppins',Helvetica] font-medium text-[#ebf1ff] text-[22.8px] text-center tracking-[0] leading-[normal]">
              UAE&#39;s Premier Tax Compliance Service - Expert VAT, Corporate
              Tax filing, and strategic tax planning for businesses
            </p>
          </div>

          <div className="inline-flex items-center gap-4 flex-wrap justify-center">
            <Button className="inline-flex items-center justify-center gap-2.5 px-[11px] py-2 relative rounded-lg overflow-hidden border border-solid border-[#ffffff47] bg-[linear-gradient(148deg,rgba(151,183,255,1)_0%,rgba(22,53,255,1)_100%),linear-gradient(139deg,rgba(69,125,255,1)_0%,rgba(10,34,190,1)_100%)] hover:opacity-90">
              <div className="w-[40px] h-[40px] lg:w-[37px] lg:h-[37px] rounded-md md:rounded-lg overflow-hidden bg-lightgray ">
                <Image
                    src="/Calender_gif.gif"
                    alt="Calender"
                    width={37}
                    height={37}
                    className="w-full h-full object-cover"
                />
              </div>
              <span className="relative [font-family:'Poppins',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal]">
                Book a Meeting
              </span>
            </Button>

            <Button className="px-[11px] py-2 border border-solid border-[#ffffff47] bg-[linear-gradient(150deg,rgba(151,183,255,0.3)_0%,rgba(22,53,255,0.3)_100%)] inline-flex items-center justify-center gap-2.5 rounded-lg hover:opacity-90">
              <Image
                alt="Chat icon"
                src="/rectangle-5-1.png"
                width={37}
                height={37}
              />
              <span className="[font-family:'Poppins',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal]">
                Chat with Expert
              </span>
            </Button>
          </div>
        </div>
      </div>

      <div className="inline-flex flex-col items-center gap-2">
        <div className="inline-flex items-start gap-2 flex-wrap justify-center">
          {features.map((feature, index) => (
            <>
              <span
                key={index}
                className="mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#54ffff] text-[13px] text-center tracking-[0] leading-[15px] whitespace-nowrap"
              >
                {feature.text}
              </span>
              {index < features.length - 1 && (
                <div className="w-px h-4 bg-[#00bc7d] rounded-[30px]" />
              )}
            </>
          ))}
        </div>
        <p className="[font-family:'Inter',Helvetica] font-medium text-[#54ffff] text-[13px] text-center tracking-[0] leading-4 whitespace-nowrap">
          🔒 UAE&#39;s Most Trusted Tax Compliance Service
        </p>
      </div>
    </section>
  );
};
