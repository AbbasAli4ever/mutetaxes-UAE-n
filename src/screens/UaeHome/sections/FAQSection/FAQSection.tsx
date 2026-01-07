import Image from "next/image";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

const testimonials = [
  {
    name: "Mikaela Anasya",
    title: "Founder MarketSavy",
    quote:
      '"At Lume Studio, we craft innovative design solutions that elevate brands. \nWith a passion for creativity and a focus on excellence."',
  },
  {
    name: "Nicholas Jono",
    title: "Founder TeamTalk",
    quote:
      '"At Lume Studio, we craft innovative design solutions that elevate brands. \nWith a passion for creativity and a focus on excellence."',
  },
  {
    name: "Niana Joana",
    title: "Founder Selfast",
    quote:
      '"At Lume Studio, we craft innovative design solutions that elevate brands. \nWith a passion for creativity and a focus on excellence."',
  },
];

export const FAQSection = (): JSX.Element => {
  return (
    <section className="w-full flex items-center justify-center py-20">
      <div className="flex flex-col items-center justify-center gap-16 w-full max-w-[1280px] px-20">
        <header className="relative w-full flex flex-col gap-6">
          <div className="flex flex-col items-start gap-6 w-[448px]">
            <Badge
              variant="outline"
              className="bg-[#1635ff33] border-[#1635ff] text-[#1635ff] rounded-[50px] px-4 py-2 h-[38px] w-[137px] flex items-center justify-center"
            >
              <span className="[font-family:'Poppins',Helvetica] font-medium text-sm">
                WALL OF LOVE
              </span>
            </Badge>

            <h2 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#100d3c] text-5xl leading-[55.7px]">
              Our Clients Come First, Always
            </h2>
          </div>

          <p className="absolute top-[98px] right-0 w-[359px] [font-family:'Poppins',Helvetica] font-normal text-[#100d3c] text-lg leading-[27px]">
            We take pride when our clients become our friends
          </p>
        </header>

        <div className="flex gap-8 w-full">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="flex-1 bg-white rounded-[20px] border border-[#edeef7]"
            >
              <CardContent className="flex flex-col items-start justify-center gap-6 p-8">
                <div className="flex flex-col gap-4 w-full">
                  <div className="flex-[0_0_auto]">
                    <Image
                      alt="Star icon"
                      src="/star-icon.svg"
                      width={100}
                      height={20}
                    />
                  </div>

                  <p className="[font-family:'Poppins',Helvetica] font-light text-[#100d3c] text-xl leading-[30px] whitespace-pre-line">
                    {testimonial.quote}
                  </p>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="[font-family:'Poppins',Helvetica] font-normal text-[#100d3c] text-[21px] leading-[25.2px]">
                    {testimonial.name}
                  </div>

                  <div className="[font-family:'Poppins',Helvetica] font-normal text-[#100d3c99] text-sm leading-[21px]">
                    {testimonial.title}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex gap-4">
          <Image className="flex-[0_0_auto]" alt="Arrow" src="/arrow.svg" width={48} height={48} />
        </div>
      </div>
    </section>
  );
};
