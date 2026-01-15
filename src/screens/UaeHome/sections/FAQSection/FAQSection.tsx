import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../components/ui/accordion";

const faqData = [
  {
    id: "item-1",
    question: "What services does MuteTaxes UAE provide?",
    answer:
      "We offer comprehensive UAE tax compliance services including VAT registration and filing, Corporate Tax services, FTA audit defense, tax planning strategies, and financial statement preparation. We specialize in helping businesses maintain 100% compliance with UAE Federal Tax Authority regulations.",
  },
  {
    id: "item-2",
    question: "How long does VAT registration take?",
    answer: "VAT registration in the UAE typically takes 5 to 20 working days, depending on the accuracy of documents submitted and FTA approval timelines. Delays can occur if additional information is requested by the authority.",
  },
  {
    id: "item-3",
    question: "What's included in monthly VAT filing?",
    answer: "Our monthly VAT filing service includes, Review of sales and purchase records, VAT calculation (output & input tax), Preparation and submission of VAT returns, Error checking and compliance review and Guidance on VAT payments and deadlines",
  },
  {
    id: "item-4",
    question: "When did Corporate Tax start in the UAE?",
    answer: "UAE Corporate Tax became effective for financial years starting on or after 1 June 2023, with a standard rate of 9% applicable to taxable profits exceeding AED 375,000.",
  },
  {
    id: "item-5",
    question: "How often do I need to file Corporate Tax returns?",
    answer: "Corporate Tax returns must be filed annually. Businesses are required to submit the return within 9 months from the end of the relevant financial year.",
  },
  {
    id: "item-6",
    question: "Do you provide audit support for past years?",
    answer: "Yes, we provide FTA audit support for past years, including documentation review, reconciliation, response preparation, and representation during audits to help resolve issues efficiently and minimize penalties.",
  },
];

export const FAQSection = ()=> {
  return (
    <section className="flex flex-col w-full items-center gap-2 lg:p-[72px] px-[24px] lg:mb-0 mb-[50px]">
      <div className="flex flex-col w-full max-w-[1032px] items-center gap-8">
        <header className="inline-flex flex-col items-center">
          <div className="inline-flex flex-col items-center gap-5">
            <h2 className="w-fit mt-[-1.00px] [font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#0c0e12] text-4xl lg:text-5xl text-center tracking-[-1.44px] lg:leading-[52.8px] leading-[38.4px] lg:whitespace-nowrap">
              Frequently Asked Questions
            </h2>

            <p className="w-fit opacity-[0.64] [font-family:'Poppins',Helvetica] font-normal text-[#0c0e12] text-[14px] lg:text-[16px] text-center tracking-[-0.16px] leading-[22.4px] lg:whitespace-nowrap">
              If you have questions or need help, just ask! We're here for you.
            </p>
          </div>
        </header>

        <div className="flex items-start gap-8 w-full">
          <div className="flex flex-col items-start gap-5 flex-1">
            <Accordion
              type="single"
              collapsible
              defaultValue="item-1"
              className="w-full space-y-5"
            >
              {faqData.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="border-0 bg-[#FFFFFF] rounded-2xl data-[state=open]:bg-[#1635ff]"
                >
                  <AccordionTrigger className="[&[data-state=open]_svg]:text-white flex items-center justify-between p-5 hover:no-underline [&[data-state=open]]:text-white [&[data-state=closed]]:text-[#0c0e12]">
                    <span className="[font-family:'Poppins',Helvetica] font-normal text-[14px] lg:text-xl tracking-[-0.20px] lg:leading-[24.0px] leading-[22.0px] text-left">
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  {faq.answer && (
                    <AccordionContent className="px-5 pb-5 pt-0 ">
                      <p className="opacity-[0.84] [font-family:'Poppins',Helvetica] font-normal text-white text-[12px] lg:text-[16px] tracking-[0] lg:leading-6 leading-5">
                        {faq.answer}
                      </p>
                    </AccordionContent>
                  )}
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};
