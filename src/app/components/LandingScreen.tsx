import { useState, useEffect, useRef } from "react";

interface LandingScreenProps {
  onStart: () => void;
}

export default function LandingScreen({
  onStart,
}: LandingScreenProps) {
  const [binaryDigits, setBinaryDigits] = useState<string[]>([]);
  const digitsRef = useRef<string[]>([]);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const DESIGN_W = 99, DESIGN_H = 239;
    const update = () => {
      setScale(Math.min((window.innerWidth * 0.6) / DESIGN_W, (window.innerHeight * 0.6) / DESIGN_H));
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const generateBinaryDigits = () => {
      const fontSize = Math.min(window.innerWidth, window.innerHeight) * 0.09;
      const charWidth = fontSize * 0.6;
      const lineHeight = fontSize;
      const charsPerLine = Math.ceil((window.innerWidth + 80) / charWidth);
      const numLines = Math.ceil((window.innerHeight + 80) / lineHeight) + 3;
      const totalChars = charsPerLine * numLines;
      const arr = Array.from({ length: totalChars }, () => Math.random() > 0.5 ? "1" : "0");
      digitsRef.current = arr;
      setBinaryDigits([...arr]);
    };

    generateBinaryDigits();

    // Randomly flip digits
    const flipInterval = setInterval(() => {
      const arr = digitsRef.current;
      if (!arr.length) return;
      const count = Math.floor(arr.length * 0.09);
      for (let i = 0; i < count; i++) {
        const idx = Math.floor(Math.random() * arr.length);
        arr[idx] = arr[idx] === "1" ? "0" : "1";
      }
      setBinaryDigits([...arr]);
    }, 120);

    // Debounced resize handler
    let timer: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(timer);
      timer = setTimeout(generateBinaryDigits, 150);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      clearTimeout(timer);
      clearInterval(flipInterval);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      className="bg-[#389e96] fixed inset-0 h-dvh w-full flex items-center justify-center cursor-pointer overflow-hidden"
      onClick={onStart}
    >
      {/* Background binary pattern - full screen coverage with overflow */}
      <div className="absolute -inset-[40px] pointer-events-none" style={{ animation: 'revealDown 1.8s ease-out forwards', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 100%)', maskImage: 'linear-gradient(to bottom, transparent 0%, black 100%)' }}>
        <div className="font-['Pixelify_Sans',sans-serif] font-normal opacity-[0.9] text-[9vmin] text-left text-white tracking-[0.09em] w-full h-full flex items-start justify-start">
          <p className="leading-none break-all whitespace-normal opacity-75">
            {binaryDigits.join("")}
          </p>
        </div>
      </div>
      <style>{`
        @keyframes revealDown {
          0%   { clip-path: inset(0 0 100% 0); }
          100% { clip-path: inset(0 0 0% 0); }
        }
      `}</style>

      {/* === HERO === */}
      <div className="relative flex flex-col items-center" style={{ transform: `scale(${scale})`, transformOrigin: 'center center', width: 99, height: 239 }}>
        {/* comp2: Rounded rectangle with border */}
        <div className="absolute bg-[#389e96] h-[265px] rounded-[11px] w-[111px] top-1/2 -translate-y-1/2">
          <div
            aria-hidden="true"
            className="absolute border-[2px] border-[#e4e4e4] border-solid inset-[-0px] pointer-events-none rounded-[14px]"
          />
        </div>

        {/* comp3: Title */}
        <p className="relative font-['Silkscreen',sans-serif] leading-[normal] not-italic text-[12px] text-center text-white tracking-[0.72px] w-[99px] mt-[22px]">
          MERCURIO'S
        </p>

        {/* comp4: Subtitle */}
        <p className="relative font-['Silkscreen',sans-serif] leading-[normal] not-italic text-[10px] text-center text-white tracking-[0.6px] w-[99px] mt-[5px]">{`>> I Ching <<`}</p>

        {/* comp5: Hexagram symbol */}
        <div className="relative font-['Inter','Noto_Sans_Symbols2',sans-serif] font-normal leading-[normal] not-italic text-[93px] text-center text-white w-[103px] mt-[5px]">
          <p className="leading-[normal] m-0">䷀</p>
        </div>

        {/* comp6: Bottom text */}
        <div className="relative flex flex-col font-['Pixelify_Sans',sans-serif] font-normal leading-[normal] text-[12px] text-center text-white tracking-[1.08px] w-[85px] mt-[5px] mb-[22px]">
          <p className="m-0">The</p>
          <p className="m-0">"Curious"</p>
          <p className="m-0">Book</p>
          <p className="m-0">of</p>
          <p className="m-0">Changes</p>
        </div>
      </div>
    </div>
  );
}
