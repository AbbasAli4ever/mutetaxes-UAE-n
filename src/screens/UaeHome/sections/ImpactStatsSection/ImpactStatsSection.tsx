import Image from "next/image";
import { Badge } from "../../../../components/ui/badge";

export const ImpactStatsSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-[18px] relative lg:mt-[120px]">
      <div className="flex flex-col w-[338px] items-center gap-[9px] relative">
        <Badge
          variant="outline"
          className="inline-flex items-center justify-center gap-2.5 px-4 py-[10px] rounded-[40px] border border-solid border-[#1635ff52] bg-[linear-gradient(0deg,rgba(22,53,255,0.1)_0%,rgba(22,53,255,0.1)_100%)] hover:bg-[linear-gradient(0deg,rgba(22,53,255,0.1)_0%,rgba(22,53,255,0.1)_100%)]">
          <span className="[font-family:'Poppins',Helvetica] font-medium text-[#1635ff] text-xs tracking-[0] leading-[10.3px] whitespace-nowrap">
            BUILT WITH ❤ IN THE UAE
          </span>
        </Badge>

        <h2 className="[font-family:'Bricolage_Grotesque',Helvetica] font-bold text-[#1a1308] text-[44px] text-center tracking-[0] leading-[39px]">
          Trusted By
        </h2>
      </div>

      <div className="relative w-full max-w-[1170px] h-[65px]">
        <Image
          className="object-contain"
          alt="Group"
          src="/group-691314580.png"
          fill
        />
      </div>
    </section>
  );
};
