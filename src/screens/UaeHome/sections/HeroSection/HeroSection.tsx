import Image from 'next/image';
import { NavBarSection} from '../NavBarSection/NavbarSection';
import { Button } from '@/components/ui/button';

export const HeroSection = () => {
    return (
        <section className="relative flex items-center justify-center w-full min-h-screen bg-[#014FFF] overflow-hidden lg:pt-24 pt-0">
            <img
                className="absolute top-0 left-0 w-full h-full object-cover"
                alt="Background"
                src="/Bg.svg"
            />
            <img
                className="absolute bottom-0 object-cover hidden md:block"
                alt="Hong Kong Skyline"
                src="/skyline.png"
            />
            <div className="absolute h-full w-full max-w-[1440px] hidden lg:block">
                <Image
                    className="absolute bottom-[60px] z-10 right-[131px]"
                    src="/card3.svg"
                    alt="card3"
                    width={283.76}
                    height={221.16}
                />
                <Image
                    className="absolute bottom-[119px] z-0 right-[322px]"
                    src="/card4.svg"
                    alt="card4"
                    width={183.76}
                    height={221.16}
                />
                <Image
                    className="absolute bottom-[124px] z-0 left-[328px]"
                    src="/card2.svg"
                    alt="card2"
                    width={183.76}
                    height={221.16}
                />
                <Image
                    className="absolute bottom-[68px] z-10 left-[130px]"
                    src="/card1.svg"
                    alt="card1"
                    width={283.76}
                    height={221.16}
                />
            </div>

          
            {/* <NavBarSection/> */}

            {/* Hero Content */}
            <div  className="relative z-10 flex flex-col items-center lg:pt-36 pt-0 px-4 pb-30 lg:pb-72 ">
                <div className="flex flex-wrap justify-center items-center px-3 py-[4px] lg:py-[8px] pb-[4px] gap-2 rounded-[40px] border border-[#FFFFFF2B] bg-[#FFFFFF3B]">
                    <div className="w-[20px] h-[20px] lg:w-10 lg:h-10 rounded-full border border-white overflow-hidden bg-gray-200 relative ">
                        <Image
                        src="/Ellipse 3.svg"
                        alt="Avatar"
                        fill
                        style={{ objectFit: 'cover', objectPosition: 'center' }}
                        />
                    </div>
                    <div className="w-[20px] h-[20px] lg:w-10 lg:h-10 rounded-full border border-white overflow-hidden bg-gray-200 relative -ml-[22px]">
                        <Image
                        src="/Ellipse 4.svg"
                        alt="Avatar"
                        fill
                        style={{ objectFit: 'cover', objectPosition: 'center' }}
                        />
                    </div>
                    <div className="w-[20px] h-[20px] lg:w-10 lg:h-10 rounded-full border border-white overflow-hidden bg-gray-200 relative -ml-[22px]">
                        <Image
                        src="/Ellipse 5.svg"
                        alt="Avatar"
                        fill
                        style={{ objectFit: 'cover', objectPosition: 'center' }}
                        />
                    </div>
                    <div className="text-white font-poppins text-[14px] sm:text-[16px] font-semibold leading-snug mt-0">5,000+ Founders Trust Us</div>
                </div>
                <div className="lg:mt-[32px] mt-[10px]">
                    <h1 className="text-center  [font-family:'Bricolage_Grotesque',Helvetica] text-4xl lg:text-6xl  font-extrabold font-bricolag">
                        <span className="text-[#FFFFFF]">Focus on Your </span>
                        <span className="text-[#5FF]">Company&apos;s<br className="hidden sm:block" /> Growth</span>
                        <span className="inline-block align-middle mx-2">
                            <Image
                                src="/Group 691314585.png"
                                alt="Icon and Flag"
                                width= {108.745}
                                height={61.469}
                                className="lg:w-[108.745px] lg:h-[61.469px] lg:block hidden"
                            />
                        </span>
                        <span className="text-[#FFFFFF]">Leave UAE Tax<br className="hidden sm:block" /> Compliance to the Experts</span>
                    </h1>
                    <p className="text-[#EBF2FF] text-center font-poppins text-[16px] sm:text-[20px] md:text-[22.77px] font-medium leading-snug sm:leading-normal mt-4 sm:mt-6">
                        UAE&apos;s Premier Tax Compliance Service - Expert VAT, Corporate<br className="hidden sm:block" /> Tax filing, and strategic tax planning for businesses
                    </p>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-4 mt-6 sm:mt-10 w-full md:w-auto">
                    <Button className="px-[11px] py-[25px] shadow-[0px_7px_14px_#0000005e] rounded-[8px] border border-[rgba(255,255,255,0.28)] bg-[linear-gradient(142deg,#97B7FF_5.14%,#1635FF_100.3%),linear-gradient(130deg,#457DFF_6.47%,#0A22BE_100%)] relative overflow-hidden hover:opacity-90">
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
                    <div className="flex items-center gap-2 p-2 md:px-4 md:py-2 rounded-lg  bg-[linear-gradient(148deg,rgba(151,183,255,0.30)_4.55%,rgba(22,53,255,0.30)_136.08%)] cursor-pointer w-max">
                        <div className="w-[37px] h-[37px] rounded-lg overflow-hidden bg-lightgray">
                            <Image
                                src="/Chat_gif.gif"
                                alt="Chat icon"
                                width={37}
                                height={37}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className=" [font-family:'Poppins',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal] relative z-10">Chat with Expert</div>
                    </div>
                </div>
                <div className="mt-[22px]">
                    <div className="mt-4 sm:mt-6 text-center text-[#5FF] font-inter text-[12px] sm:text-[13px] font-medium leading-[14px] sm:leading-[15px]">
                        <span>💳 Flexible Payment Options</span>
                        <span>⚡ Fast Processing</span><br className="hidden sm:block"/>
                        <span className="block mt-1 sm:mt-2">🔒 UAE&apos;s Most Trusted Tax Compliance Service</span>
                    </div>
                </div>
            </div>

            {/* <div className="absolute bottom-0 left-0 w-full flex justify-center">
                <Image
                    src="/Group 691314579.png"
                    alt="Floating cards with services information"
                    width={1440}
                    height={635}
                     className="object-contain sm:w-[1440px] sm:h-[635px]"
                    priority
                />
            </div> */}

        </section>
    );
}