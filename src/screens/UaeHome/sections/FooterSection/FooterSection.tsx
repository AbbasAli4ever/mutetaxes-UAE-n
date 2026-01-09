import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export const FooterSection = () =>{
    return(
        <section className="inline-flex flex-col items-start gap-[80px] pt-[80px] px-[112px] bg-black w-full " >
            <div className="flex flex-col  w-full max-w-[1032px] mx-auto px-8 py-14 items-start gap-[10px]  rounded-[24px] bg-[#1635FF] relative">
                <div className="absolute top-0 left-0 w-full h-full mix-blend-color-burn">
                    <Image
                        src="/turbine.svg"
                        alt="BackGround"
                        fill
                        style={{ objectFit: "cover", objectPosition: "top left" }}
                    />
                </div>
                
                <div className="flex flex-col">
                    <div>
                        <h1 className="text-white font-[Bricolage_Grotesque] text-[48px] font-bold leading-[50.88px]"> 
                            Don't Let Tax Complexity<br></br>
                            <span className="text-[#5FF]">Destroy Your Business</span>
                        </h1>
                        <p className="text-white font-[Poppins] text-[18px] font-normal leading-[27px] pt-[16px] pb-[32px]">
                            One partnership with MuteTaxes prevents all tax headaches.<br></br> Join 2,000+ successful UAE businesses who chose expertise.
                        </p>
                    </div>
                    <div className="flex flex-row gap-[16px]">
                        <Button className="px-[11px] py-[25px] shadow-[0px_7px_14px_#0000005e] bg-[linear-gradient(0deg,rgba(26,19,8,1)_0%,rgba(26,19,8,1)_100%)] rounded-lg relative overflow-hidden">
                            <div className="absolute top-[-62px] left-[-13px] w-[248px] h-[74px] bg-[#55FFFF] rounded-[124px/37px] blur-[17px]"/>
                            <div className="w-[40px] h-[40px] lg:w-[37px] lg:h-[37px] rounded-md md:rounded-lg overflow-hidden bg-lightgray ">
                            <Image
                                src="/Calender_gif.gif"
                                alt="Calender"
                                width={37}
                                height={37}
                                className="w-full h-full object-cover"
                            />
                            </div>
                            
                            <span className="[font-family:'Poppins',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal] relative z-10">
                            Book a Meeting
                            </span>
                        </Button>
                        <div className="z-10 flex items-center gap-2 p-2 md:px-4 md:py-2 rounded-[8px] border border-white/50 bg-black/10 shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] cursor-pointer w-max">
                            <div className="w-[37px] h-[37px] rounded-lg overflow-hidden bg-white">
                            <Image
                                src="/Chat_gif.gif"
                                alt="Chat icon"
                                width={37}
                                height={37}
                                className="w-full h-full object-cover"
                            />
                            </div>
                            <div className=" [font-family:'Poppins',Helvetica] font-semibold text-[#FFFFFF] text-xl tracking-[0] leading-[normal] relative z-10">Chat with Expert</div>
                        </div>
                    </div>
                    <div className="flex items-center mt-[16px] z-10">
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
                <div className="absolute top-[-32px] right-[10px] flex flex-col gap-[36px] z-20" >
                    <div className="relative w-[246px] h-[126px]">
                        <Image
                            src="/Frame 1000004561.png"
                            alt="Footer Frame"
                            fill
                            className=" object-contain"
                        />
                    </div>
                    <div className="relative w-[246px] h-[126px] right-[104px]">
                        <Image
                            src="/Frame 1000004562.png"
                            alt="Footer Frame"
                            fill
                            className=" object-contain"
                        />
                    </div>
                    <div className="relative w-[246px] h-[126px] right-[24px]">
                        <Image
                            src="/Frame 1000004563.png"
                            alt="Footer Frame"
                            fill
                            className=" object-contain"
                        />
                    </div>
                </div>
                
            </div>
            <div className="flex flex-col items-start gap-[56px] w-full max-w-[1032px] mx-auto">
                <div className="flex flex-row w-full justify-between items-start">
                    <div className="flex flex-col items-start gap-3">
                        <div className="flex items-center">
                            <Image
                                src="/Path10.png"
                                alt="Logo"
                                width={36.754}
                                height={29.431}
                            />
                            <div className="flex items-center px-1 text-[#FFFFFF] text-[16px] md:text-[20px] ">
                                <span className="font-light">Mute </span>
                                <span className="font-bold">Taxes</span>
                            </div>
                        </div>
                        <p className="text-[#878787] font-bdo text-[16px] font-normal leading-[150%]">Communities</p>
                    </div>
                    <div className="flex flex-col gap-[12px]">
                        <p className="font-bdo text-white text-[18px] font-semibold leading-[27px]">
                            Services
                        </p>
                        <p className="text-[#878787] font-bdo text-[16px] font-normal leading-[150%]">VAT Registration & Filing</p>
                        <p className="text-[#878787] font-bdo text-[16px] font-normal leading-[150%]">Corporate Tax Services</p>
                        <p className="text-[#878787] font-bdo text-[16px] font-normal leading-[150%]">FTA Audit Defense</p>
                        <p className="text-[#878787] font-bdo text-[16px] font-normal leading-[150%]">Tax Planning</p>
                    </div>
                    <div className="flex flex-col gap-[12px]">
                        <p className="font-bdo text-white text-[18px] font-semibold leading-[27px]">
                            Company
                        </p>
                        <p className="text-[#878787] font-bdo text-[16px] font-normal leading-[150%]">About Us</p>
                        <p className="text-[#878787] font-bdo text-[16px] font-normal leading-[150%]">Pricing</p>
                        <p className="text-[#878787] font-bdo text-[16px] font-normal leading-[150%]">Contact</p>
                        <p className="text-[#878787] font-bdo text-[16px] font-normal leading-[150%]">Partners</p>
                    </div>
                    <div className="flex flex-col gap-[12px]">
                        <p className="font-bdo text-white text-[18px] font-semibold leading-[27px]">
                           Get In Touch
                        </p>
                        <p className="text-[#878787] font-bdo text-[16px] font-normal leading-[150%]">hello@mutetaxes.ae</p>
                        <p className="text-[#878787] font-bdo text-[16px] font-normal leading-[150%]">+971 50 123 4567</p>
                    </div>
                </div>
                
                <div className="flex w-full max-w-[1216px] justify-between items-start mx-auto py-[32px] border-t border-[rgba(255,255,255,0.15)]">
                    <div className="flex w-full max-w-[592px] justify-between items-start shrink-0">
                        <p className="text-[#878787] font-bdo text-[18px] font-normal leading-[150%]">Instagram</p>
                        <p className="text-[#878787] font-bdo text-[18px] font-normal leading-[150%]">Pricing</p>
                        <p className="text-[#878787] font-bdo text-[18px] font-normal leading-[150%]">Contact</p>
                        <p className="text-[#878787] font-bdo text-[18px] font-normal leading-[150%]">Partners</p>
                    </div>
                    <p className="text-[#878787] font-bdo text-[18px] font-normal leading-[150%]">MuteTaxes 2026. all Rights Reserved</p>
                </div>
            </div>

        </section>
    );
}