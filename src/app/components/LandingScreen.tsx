import { useState, useEffect, useRef } from "react";

interface LandingScreenProps {
  onStart: () => void;
}

// Mouse or trackpad users click, touch users tap. Some Android phones claim to have
// a mouse, so phone-sized screens always say tap.
const hasMouse =
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  Math.min(window.screen.width, window.screen.height) >= 700;

export default function LandingScreen({
  onStart,
}: LandingScreenProps) {
  const [binaryDigits, setBinaryDigits] = useState<string[]>([]);
  const digitsRef = useRef<string[]>([]);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const DESIGN_W = 99, DESIGN_H = 260;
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
      const w = window.innerWidth || 300;
      const h = window.innerHeight || 600;
      const fontSize = Math.max(Math.min(w, h) * 0.09, 8);
      const charWidth = fontSize * 0.6;
      const lineHeight = fontSize;
      const charsPerLine = Math.ceil((w + 80) / charWidth);
      const numLines = Math.ceil((h + 80) / lineHeight) + 3;
      const totalChars = Math.min(charsPerLine * numLines, 10000);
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
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onStart()}
      role="button"
      tabIndex={0}
      aria-label="Start I Ching reading"
    >
      {/* Background binary pattern - full screen coverage with overflow */}
      <div aria-hidden="true" className="absolute -inset-[40px] pointer-events-none" style={{ animation: 'revealDown 1.8s ease-out forwards', WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 100%)', maskImage: 'linear-gradient(to top, transparent 0%, black 100%)' }}>
        <div className="font-['AncientComputerCode','Pixelify_Sans',monospace] font-normal opacity-[0.9] text-[9vmin] text-left text-white tracking-[0.09em] w-full h-full flex items-start justify-start">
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
        @media (prefers-reduced-motion: reduce) {
          [style*="revealDown"] { animation: none !important; clip-path: inset(0 0 0% 0) !important; }
        }
      `}</style>

      {/* === HERO === */}
      <div className="relative flex flex-col items-center justify-center" style={{ transform: `scale(${scale})`, transformOrigin: 'center center', width: 99, height: 260 }}>
        {/* comp2: Rounded rectangle with border */}
        <div className="absolute bg-[#389e96] h-[265px] rounded-[11px] w-[111px] top-1/2 -translate-y-1/2">
          <div
            aria-hidden="true"
            className="absolute border-[2px] border-[#e4e4e4] border-solid inset-[-0px] pointer-events-none rounded-[14px]"
          />
        </div>

        {/* comp3: Title */}
        <h1 className="relative font-['Silkscreen',monospace] leading-[normal] not-italic text-[12px] text-center text-white tracking-[0.72px] w-[99px] pt-[12px]">
          MERCURIO'S
        </h1>

        {/* comp4: Subtitle */}
        <h2 className="relative font-['Silkscreen',monospace] leading-[normal] not-italic text-[10px] text-center text-white tracking-[0.6px] w-[99px] mt-[5px]">{`>> I Ching <<`}</h2>

        {/* comp5: Hexagram symbol */}
        <div role="img" aria-label="Hexagram 1: The Creative" className="relative font-['Noto_Sans_Symbols2',monospace] font-normal leading-[normal] not-italic text-[93px] text-center text-white w-[103px] mt-[5px]">
          <p className="leading-[normal] m-0" aria-hidden="true">䷀</p>
        </div>

        {/* comp6: Bottom text */}
        <div className="relative flex flex-col font-['AncientComputerCode','Pixelify_Sans',monospace] font-normal leading-[1.2] text-[12px] text-center text-white tracking-[1.08px] w-[85px] mt-[5px] mb-[22px]">
          <p className="m-0">The</p>
          <p className="m-0">"Curious"</p>
          <p className="m-0">Book</p>
          <p className="m-0">of</p>
          <p className="m-0">Changes</p>
        </div>

      </div>

      {/* Hint text */}
      <p className="absolute bottom-8 font-['AncientComputerCode','Pixelify_Sans',monospace] font-normal text-[24px] md:text-[32px] lg:text-[40px] text-center text-white tracking-[1.08px] opacity-60 pointer-events-none select-none m-0">
        *{hasMouse ? "Click" : "Tap"} anywhere to begin*
      </p>
    </div>
  );
}