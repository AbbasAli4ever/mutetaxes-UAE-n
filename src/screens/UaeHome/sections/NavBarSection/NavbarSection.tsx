import Image from "next/image";

export const NavBarSection = () => {
    return(
        <nav className="fixed h-[56px] lg:h-[65px]
        rounded-[7px] border border-[#457DFF36] 
        flex items-center justify-between 
        shadow-[0_16px_44px_0_#00000017] backdrop-blur-2xl 
        top-[16px] lg:top-[29px] 
        left-[12px] right-[12px] lg:left-[44.5px] lg:right-[44.5px]
        z-20 
        pt-[8px] px-[12px] lg:pl-[20px] lg:pr-[10px] pb-[8px]
        bg-[linear-gradient(to_right,#FFFFFFCC_0%,#457DFF36_13%,#457DFF36_90%,#FFFFFFCC_100%)]">

            <div className="flex items-center w-auto lg:w-[162.046px] h-[29.431px]">
                <Image
                    src="/Path10.png"
                    alt="Logo"
                    width={36.754}
                    height={29.431}
                />
                <div className="flex items-center px-1 text-[#1E1E1E] text-[16px] md:text-[20px] ">
                    <span className="font-light">Mute </span>
                    <span className="font-bold">Taxes</span>
                </div>
            </div>

            <div className="flex items-center gap-1 md:gap-2 p-[0px] lg:px-[16px] lg:py-[8px] rounded-lg md:bg-gradient-to-r md:from-[#457DFF] md:via-[#457DFF] md:to-[#1635FF] bg-transparent cursor-pointer">
                <div className="w-[40px] h-[40px] lg:w-[37px] lg:h-[37px] rounded-md md:rounded-lg overflow-hidden bg-lightgray ">
                    <Image
                        src="/Calender_gif.gif"
                        alt="Calender"
                        width={37}
                        height={37}
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="text-white font-semibold text-[20px] leading-normal font-poppins hidden md:block">Book a Meeting</div>
            </div>
        </nav>
    );
}