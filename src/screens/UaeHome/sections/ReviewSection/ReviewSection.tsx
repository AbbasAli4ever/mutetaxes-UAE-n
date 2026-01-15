"use client";
import { useState } from "react";
import Image from "next/image";
import { useEffect } from "react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

const testimonials = [
  {
    name: "Ahmed Al-Mazrouei",
    title: "CEO, TechVenture UAE",
    quote:
      '"MuteTaxes saved us from a potential FTA audit disaster. \nTheir VAT expertise and responsiveness were exceptional!"',
  },
  {
    name: "Sarah Al-Hashimi",
    title: "Founder, RetailPlus Dubai",
    quote:
      '"Their tax planning strategies saved us AED 120K last year. \nBest investment we made for our business!',
  },
  {
    name: "Mohammed Rashid",
    title: "Director, Global Trade LLC",
    quote:
      '"Professional, knowledgeable, and always available. \nThey make UAE tax compliance stress-free!"',
  },
  {
    name: "Ahmed Al-Mazrouei",
    title: "CEO, TechVenture UAE",
    quote:
      '"MuteTaxes saved us from a potential FTA audit disaster. \nTheir VAT expertise and responsiveness were exceptional!"',
  },
  {
    name: "Sarah Al-Hashimi",
    title: "Founder, RetailPlus Dubai",
    quote:
      '"Their tax planning strategies saved us AED 120K last year. \nBest investment we made for our business!',
  },
  {
    name: "Mohammed Rashid",
    title: "Director, Global Trade LLC",
    quote:
      '"Professional, knowledgeable, and always available. \nThey make UAE tax compliance stress-free!"',
  },
  
];

export const ReviewSection = ()=> {

  const [visibleCards, setVisibleCards] = useState(4);

  useEffect(() => {
    const update = () => {
      setVisibleCards(window.innerWidth < 1024 ? 1 : 4);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = testimonials.length - visibleCards;
  
  const [index, setIndex] = useState(0);
  const next = () => {
    setIndex((current) => (current >= maxIndex ? 0 : current + 1));
  };

  const prev = () => {
    setIndex((current) => (current <= 0 ? maxIndex : current - 1));
  };


  return (
    <section className="w-full flex items-center justify-center py-10">
      <div className="flex flex-col items-center justify-center gap-16 w-full ">
        <header className="relative w-full flex flex-col lg:flex-row gap-6 lg:px-20 px-[30px] max-w-[1347px]">
          <div className="flex flex-col lg:items-start items-center gap-6 lg:mt-[91.5px]">
            <Badge
              variant="outline"
              className="bg-[#1635ff33] border-[#1635ff] text-[#1635ff] rounded-[50px] px-4 py-2 h-[38px] w-[137px] flex items-center justify-center">
              <span className="[font-family:'Poppins',Helvetica] font-medium text-[12px] lg:text-sm">
                WALL OF LOVE
              </span>
            </Badge>

            <h2 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#100d3c] text-4xl lg:text-5xl lg:leading-[55.7px]">
              Our Clients Come<br className="lg:block hidden"></br> First, Always
            </h2>
          </div>

          <p className="lg:ml-auto lg:w-[359px] lg:mt-[120px] [font-family:'Poppins',Helvetica] font-normal text-[#100d3c] text-[16px] lg:text-lg lg:leading-[27px]">
              We take pride when our clients become<br className="lg:block hidden"></br> our friends
          </p>
        </header>
        <div className="w-full overflow-hidden px-0">
        <div className="flex flex-row lg:gap-8 transition-transform duration-500 ease-out" style={{transform: `translateX(-${index * (100 / visibleCards)}%)`,}}>
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="min-w-full lg:min-w-[calc(100%/4)] bg-white rounded-[20px] border border-[#edeef7]"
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
          <div className="flex items-center gap-8 justify-center pt-[64px]">
            {/* LEFT */}
            <button
              onClick={prev}
              className="flex w-12 h-12 p-1 items-center justify-center rounded-full border-4 border-[#F8F7FC]
              bg-[linear-gradient(142deg,#97B7FF_5.14%,#1635FF_100.3%)]"
            >
              <Image src="/ArrowLeft.png" alt="prev" width={24} height={24} />
            </button>

            {/* DOTS */}
            <div className="flex items-center gap-3">
              {testimonials.map((_, i) =>
                i === index ? (
                  <div key={i} className="w-8 h-2 rounded-[99px] bg-[#1635FF]" />
                ) : (
                  <div key={i} className="w-[6px] h-[6px] rounded-full bg-[#EDEEF7]" />
                )
              )}
            </div>

            {/* RIGHT */}
            <button
              onClick={next}
              className="flex w-12 h-12 p-1 items-center justify-center rounded-full border-4 border-[#F8F7FC]
              bg-[linear-gradient(142deg,#97B7FF_5.14%,#1635FF_100.3%)]"
            >
              <Image src="/ArrowRight.png" alt="next" width={24} height={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
