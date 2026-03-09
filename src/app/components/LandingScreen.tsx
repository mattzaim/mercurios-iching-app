import React, { useState, useEffect } from "react";

interface LandingScreenProps {
  onStart: () => void;
}

export default function LandingScreen({
  onStart,
}: LandingScreenProps) {
  const [binaryDigits, setBinaryDigits] = useState("");

  useEffect(() => {
    // Reset scroll position to top
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const generateBinaryDigits = () => {
      const screenWidth = window.innerWidth;
      const charsPerLine = Math.ceil(screenWidth / 70);
      const numLines = Math.ceil(window.innerHeight / 88);
      const totalChars = charsPerLine * numLines * 1.5;

      let binary = "";
      for (let i = 0; i < totalChars; i++) {
        binary += Math.random() > 0.5 ? "1" : "0";
      }
      setBinaryDigits(binary);
    };

    generateBinaryDigits();

    // Debounced resize handler
    let timer: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(timer);
      timer = setTimeout(generateBinaryDigits, 150);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      className="bg-[#389e96] fixed inset-0 flex items-center justify-center cursor-pointer overflow-hidden"
      onClick={onStart}
    >
      {/* Background binary pattern - full screen coverage with overflow */}
      <div className="absolute -inset-[20px] flex items-center justify-center pointer-events-none">
        <div className="font-['Pixelify_Sans',sans-serif] font-normal opacity-[0.42] text-[88px] text-center text-white tracking-[7.92px] w-full h-full flex items-center justify-center">
          <p className="leading-none break-all whitespace-normal opacity-75">
            {binaryDigits}
          </p>
        </div>
      </div>

      <div className="relative w-full max-w-[440px] h-[950px] origin-center scale-[max(0.45,min(1,calc((100vw-32px)/440),calc(100dvh/950)))]">
        {/* Main rounded rectangle with border */}
        <div className="absolute bg-[#389e96] h-[771px] left-1/2 rounded-[33px] top-[calc(55%-35.3px)] translate-x-[-50%] translate-y-[-50%] w-[296px]">
          <div
            aria-hidden="true"
            className="absolute border-[3px] border-[rgba(255,255,255,0.66)] border-solid inset-[-3px] pointer-events-none rounded-[36px]"
          />
        </div>

        {/* Title */}
        <p className="absolute font-['Silkscreen',sans-serif] leading-[normal] left-1/2 not-italic text-[36px] text-center text-white top-[calc(10%+66.4px)] tracking-[2.16px] translate-x-[-50%] w-[296px]">
          MERCURIO'S
        </p>

        {/* Subtitle */}
        <p className="absolute font-['Silkscreen',sans-serif] leading-[normal] left-1/2 not-italic text-[30px] text-center text-white top-[calc(20%+51.8px)] tracking-[1.8px] translate-x-[-50%] w-[296px]">{`>> I Ching <<`}</p>

        {/* Hexagram symbol */}
        <div className="absolute flex flex-col font-['Inter','Noto_Sans_Symbols2',sans-serif] font-normal h-[681px] justify-center leading-[0] left-1/2 not-italic text-[278px] text-center text-white top-[450px] translate-x-[-50%] translate-y-[-50%] w-[308px]">
          <p className="leading-[normal]">䷀</p>
        </div>

        {/* Bottom text container */}
        <div className="absolute flex flex-col justify-center font-['Pixelify_Sans',sans-serif] font-normal leading-[normal] left-[calc(50%+0.5px)] text-[36px] text-center text-white top-[calc(60%+149.9px)] tracking-[3.24px] translate-x-[-50%] translate-y-[-50%] w-[255px]">
            <p className="mb-0">The</p>
            <p className="mb-0">"Curious"</p>
            <p className="mb-0">Book</p>
            <p className="mb-0">of</p>
            <p>Changes</p>
          </div>
      </div>
    </div>
  );
}