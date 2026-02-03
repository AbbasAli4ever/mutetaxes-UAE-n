"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { CalendlyPopup } from "@/components/ui/CalendlyPopup";
import { ChevronDown, Menu, X } from "lucide-react";

const regions = [
  {
    code: "HK",
    name: "Hong Kong",
    flag: "/flags/hk.svg",
    href: "https://mutetaxes.com/",
  },
  {
    code: "UK",
    name: "United Kingdom",
    flag: "/flags/uk.svg",
    href: "https://uk.mutetaxes.com/",
  },
  {
    code: "US",
    name: "United States",
    flag: "/flags/us.svg",
    href: "https://us.mutetaxes.com/",
  },
  {
    code: "UAE",
    name: "UAE",
    flag: "/flags/uae.svg",
    href: "https://uae.mutetaxes.com/",
  },
];

export const NavBarSection = () => {
  const pathname =
    typeof window !== "undefined" ? window.location.pathname : "/";
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isRegionDropdownOpen, setIsRegionDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Get current region based on pathname
  const getCurrentRegion = () => {
    if (pathname.startsWith("/uk")) return regions.find((r) => r.code === "UK");
    if (pathname.startsWith("/us")) return regions.find((r) => r.code === "US");
    if (pathname.startsWith("/uae"))
      return regions.find((r) => r.code === "UAE");
    return regions.find((r) => r.code === "UAE"); // Default to UAE for this landing page
  };

  const currentRegion = getCurrentRegion() || regions[3]; // Default to UAE

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsRegionDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header
        className="fixed 
            rounded-[7px] border border-[#457DFF36] 
            flex items-center justify-between 
            shadow-[0_16px_44px_0_#00000017] backdrop-blur-2xl 
            top-4 md:top-7.25 
            lg:max-w-[1152px] mx-auto
            left-3 right-3 md:left-[44.5px] md:right-[44.5px]
            z-10 
            pt-2 px-3 md:pl-5 md:pr-2.5 pb-2 
            bg-[linear-gradient(to_right,#FFFFFFCC_0%,#457DFF36_13%,#457DFF36_90%,#FFFFFFCC_100%)]"
      >
        <div className="flex items-center w-auto md:w-[162.046px] h-[29.431px]">
          <Image src="/Path10.png" alt="Logo" width={36.754} height={29.431} />
          <div className="flex items-center px-1 text-[#1E1E1E] text-[16px] lg:text-[20px] [font-family:'Poppins',Helvetica]">
            <span className="font-light">Mute </span>
            <span className="font-bold">Taxes</span>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          {/* Desktop: Book a Meeting Button */}
          <div
            onClick={() => setIsOpen(true)}
            className="hidden md:flex items-center gap-1 md:gap-2 p-0 md:px-4 md:py-2 rounded-lg bg-[linear-gradient(142deg,#97B7FF_5.14%,#1635FF_100.3%),linear-gradient(130deg,#457DFF_6.47%,#0A22BE_100%)] bg-transparent cursor-pointer"
          >
            <div className="w-10 h-10 md:w-9.25 md:h-9.25 rounded-md md:rounded-lg overflow-hidden bg-lightgray ">
              <Image
                src="/Calender_gif.gif"
                alt="Calender"
                width={37}
                height={37}
                className="w-full h-full object-cover"
                unoptimized
              />
            </div>

            <div className="text-white font-semibold text-[20px] leading-normal font-poppins hidden md:block">
              Book a Meeting
            </div>
          </div>

          {/* Desktop: Region Dropdown */}
          <div className="relative hidden md:block" ref={dropdownRef}>
            <button
              onClick={() => setIsRegionDropdownOpen(!isRegionDropdownOpen)}
              className="h-auto px-2 py-1.5 md:px-3 md:py-3.5 rounded-lg bg-[linear-gradient(142deg,#97B7FF_5.14%,#1635FF_100.3%),linear-gradient(130deg,#457DFF_6.47%,#0A22BE_100%)] hover:opacity-90 flex items-center gap-1.5 md:gap-2 cursor-pointer"
            >
              <Image
                src={currentRegion.flag}
                alt={`${currentRegion.name} flag`}
                width={20}
                height={15}
                className="rounded-sm object-cover"
              />
              <span className="font-poppins font-medium text-white text-xs md:text-sm leading-6">
                {currentRegion.code}
              </span>
              <ChevronDown
                size={16}
                className={`text-white transition-transform duration-200 ${isRegionDropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isRegionDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                {regions.map((region) => (
                  <a
                    key={region.code}
                    href={region.href}
                    onClick={() => setIsRegionDropdownOpen(false)}
                    className={`flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors ${
                      currentRegion.code === region.code ? "bg-blue-50" : ""
                    }`}
                  >
                    <Image
                      src={region.flag}
                      alt={`${region.name} flag`}
                      width={24}
                      height={18}
                      className="rounded-sm object-cover"
                    />
                    <div className="flex flex-col">
                      <span className="font-poppins font-medium text-[#212833] text-sm">
                        {region.code}
                      </span>
                      <span className="font-poppins text-xs text-gray-500">
                        {region.name}
                      </span>
                    </div>
                    {currentRegion.code === region.code && (
                      <span className="ml-auto text-[#004eff]">✓</span>
                    )}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Mobile: Hamburger Menu Toggle */}
          <button
            className="flex items-center justify-center w-10 h-10 transition rounded-md md:hidden hover:bg-white/20"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X size={26} className="text-[#1E1E1E]" />
            ) : (
              <Menu size={26} className="text-[#1E1E1E]" />
            )}
          </button>
        </div>
      </header>

      {/* ===== Mobile Dropdown Menu ===== */}
      {isMenuOpen && (
        <div className="fixed left-3 right-3 top-[72px] flex flex-col gap-4 px-4 py-4 shadow-lg bg-white/90 backdrop-blur-xl md:hidden rounded-xl z-50 border border-[#457DFF36]">
          {/* Book a Meeting Button */}
          <div
            onClick={() => {
              setIsOpen(true);
              setIsMenuOpen(false);
            }}
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[linear-gradient(142deg,#97B7FF_5.14%,#1635FF_100.3%),linear-gradient(130deg,#457DFF_6.47%,#0A22BE_100%)] cursor-pointer"
          >
            <div className="w-8 h-8 rounded-md overflow-hidden bg-lightgray">
              <Image
                src="/Calender_gif.gif"
                alt="Calender"
                width={32}
                height={32}
                className="w-full h-full object-cover"
                unoptimized
              />
            </div>
            <span className="text-white font-semibold text-[16px] leading-normal font-poppins">
              Book a Meeting
            </span>
          </div>

          {/* Mobile Region Selector */}
          <div className="pt-3 border-t border-gray-200">
            <p className="font-poppins text-xs text-gray-500 text-center mb-2">
              Select Region
            </p>
            <div className="grid grid-cols-2 gap-2">
              {regions.map((region) => (
                <a
                  key={region.code}
                  href={region.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl transition-colors ${
                    currentRegion.code === region.code
                      ? "bg-[#004eff] text-white shadow-md"
                      : "bg-gray-100 text-[#212833] hover:bg-gray-200"
                  }`}
                >
                  <Image
                    src={region.flag}
                    alt={`${region.name} flag`}
                    width={24}
                    height={18}
                    className="rounded-sm object-cover"
                  />
                  <div className="flex flex-col">
                    <span className="font-poppins font-medium text-sm">
                      {region.code}
                    </span>
                  </div>
                  {currentRegion.code === region.code && (
                    <span className="ml-auto text-white text-sm">✓</span>
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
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
};
