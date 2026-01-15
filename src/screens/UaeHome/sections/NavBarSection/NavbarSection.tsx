"use client";
import { useState } from "react";
import Image from "next/image";
import { CalendlyPopup } from "@/components/ui/CalendlyPopup";

export const NavBarSection = () => {

    const [isOpen, setIsOpen] = useState(false);

    return(
        <>
            <header className="fixed 
            rounded-[7px] border border-[#457DFF36] 
            flex items-center justify-between 
            shadow-[0_16px_44px_0_#00000017] backdrop-blur-2xl 
            top-4 md:top-7.25 
            lg:max-w-[1152px] mx-auto
            left-3 right-3 md:left-[44.5px] md:right-[44.5px]
            z-10 
            pt-2 px-3 md:pl-5 md:pr-2.5 pb-2 
            bg-[linear-gradient(to_right,#FFFFFFCC_0%,#457DFF36_13%,#457DFF36_90%,#FFFFFFCC_100%)]">

                <div className="flex items-center w-auto md:w-[162.046px] h-[29.431px]">
                    <Image
                        src="/Path10.png"
                        alt="Logo"
                        width={36.754}
                        height={29.431}
                    />
                    <div className="flex items-center px-1 text-[#1E1E1E] text-[16px] lg:text-[20px] [font-family:'Poppins',Helvetica]">
                        <span className="font-light">Mute </span>
                        <span className="font-bold">Taxes</span>
                    </div>
                </div>
                
                <div onClick={() => setIsOpen(true)} className="flex items-center gap-1 md:gap-2 p-0 md:px-4 md:py-2 rounded-lg bg-[linear-gradient(142deg,#97B7FF_5.14%,#1635FF_100.3%),linear-gradient(130deg,#457DFF_6.47%,#0A22BE_100%)] bg-transparent cursor-pointer">
                    <div  className="w-10 h-10 md:w-9.25 md:h-9.25 rounded-md md:rounded-lg overflow-hidden bg-lightgray ">
                        <Image
                            src="/Calender_gif.gif"
                            alt="Calender"
                            width={37}
                            height={37}
                            className="w-full h-full object-cover"
                            unoptimized
                        />
                    </div>
                    
                    <div className="text-white font-semibold text-[20px] leading-normal font-poppins hidden md:block">Book a Meeting</div>
                </div>
            </header>
            {/* Calendly Popup */}
                    <CalendlyPopup
                        url="https://calendly.com/alihamid-swiftnine/mutetaxes-discovery-call"
                        isOpen={isOpen}
                        onClose={() => setIsOpen(false)}
                        primaryColor="004eff"
                        textColor="1a1a1a"
                        backgroundColor="ffffff"
                />
        </>
    );
}