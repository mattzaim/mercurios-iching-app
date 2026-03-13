import { useState, useEffect, useRef } from "react";
import { THEME_COLORS } from "../theme-config";
import { PrimaryButton, GhostButton } from "./Buttons";

interface TipScreenProps {
  scale: number;
  onTip: () => void;
  onLater: () => void;
}

export default function TipScreen({ scale, onTip, onLater }: TipScreenProps) {
  const tipTheme = "dark";
  const [binaryDigits, setBinaryDigits] = useState<string[]>([]);
  const digitsRef = useRef<string[]>([]);

  useEffect(() => {
    document.body.style.backgroundColor = THEME_COLORS[tipTheme].bg;
    return () => { document.body.style.backgroundColor = ""; };
  }, []);

  useEffect(() => {
    const generateBinaryDigits = () => {
      const fontSize = Math.min(window.innerWidth, window.innerHeight) * 0.09;
      const charWidth = fontSize * 0.6;
      const lineHeight = fontSize;
      const charsPerLine = Math.ceil((window.innerWidth + 80) / charWidth);
      const numLines = Math.ceil((window.innerHeight + 80) / lineHeight) + 3;
      const arr = Array.from({ length: charsPerLine * numLines }, () => Math.random() > 0.5 ? "1" : "0");
      digitsRef.current = arr;
      setBinaryDigits([...arr]);
    };
    generateBinaryDigits();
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
    let timer: ReturnType<typeof setTimeout>;
    const handleResize = () => { clearTimeout(timer); timer = setTimeout(generateBinaryDigits, 150); };
    window.addEventListener("resize", handleResize);
    return () => { clearTimeout(timer); clearInterval(flipInterval); window.removeEventListener("resize", handleResize); };
  }, []);

  return (
    <>
    <div
      className="h-dvh w-full flex flex-col items-center justify-start md:justify-center pt-[max(2.5rem,env(safe-area-inset-top))] md:pt-0 relative overflow-hidden"
      style={{ backgroundColor: THEME_COLORS[tipTheme].bg }}
    >
      {/* Background binary pattern */}
      <div aria-hidden="true" className="absolute -inset-[40px] pointer-events-none" style={{ zIndex: 0, WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 100%)', maskImage: 'linear-gradient(to top, transparent 0%, black 100%)' }}>
        <div className="font-['Pixelify_Sans',monospace] font-normal opacity-[0.3] text-[9vmin] text-left tracking-[0.09em] w-full h-full flex items-start justify-start" style={{ color: THEME_COLORS[tipTheme].text }}>
          <p className="leading-none break-all whitespace-normal opacity-75">{binaryDigits.join("")}</p>
        </div>
      </div>
      <div
        className="flex flex-col items-center origin-center"
        style={{ gap: '30px', zoom: scale, height: '793px', position: 'relative', zIndex: 1 }}
      >
        <div style={{ position: 'absolute', inset: 0, backgroundColor: THEME_COLORS[tipTheme].bg, opacity: 0.7, borderRadius: '18px', zIndex: -1 }} />
        {/* === SEC1: top text === */}
        <div
          className="flex items-center justify-center text-center font-['Pixelify_Sans',monospace] tracking-[1.8px] leading-[1.4] w-[340px]"
          style={{ fontSize: '25px', color: THEME_COLORS[tipTheme].text, height: '335px' }}
        >
          <span>If this reading<br />served you...</span>
        </div>

        {/* === SEC2: divider + cup + text + divider === */}
        <div className="shrink-0 flex flex-col items-center justify-center w-[340px]" style={{ gap: '40px' }}>
          <div
            className="text-center font-['Silkscreen',monospace] tracking-[8px] leading-none"
            style={{ fontSize: '20px', color: THEME_COLORS[tipTheme].textSecondary }}
          >* * *</div>

          <svg
            role="img"
            aria-label="hot beverage"
            width="80"
            height="80"
            viewBox="0 0 11 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ color: THEME_COLORS[tipTheme].text, marginLeft: '16px' }}
          >
            {/* steam dots */}
            <rect x="2" y="0" width="1" height="1" fill="currentColor"/>
            <rect x="4" y="0" width="1" height="1" fill="currentColor"/>
            <rect x="3" y="1" width="1" height="1" fill="currentColor"/>
            <rect x="5" y="1" width="1" height="1" fill="currentColor"/>
            {/* cup body */}
            <rect x="1" y="3" width="7" height="1" fill="currentColor"/>
            <rect x="0" y="4" width="1" height="3" fill="currentColor"/>
            <rect x="8" y="4" width="1" height="3" fill="currentColor"/>
            {/* handle */}
            <rect x="9" y="4" width="1" height="1" fill="currentColor"/>
            <rect x="10" y="5" width="1" height="1" fill="currentColor"/>
            <rect x="9" y="6" width="1" height="1" fill="currentColor"/>
            {/* bottom */}
            <rect x="1" y="7" width="7" height="1" fill="currentColor"/>
            {/* saucer */}
            <rect x="0" y="9" width="9" height="1" fill="currentColor"/>
          </svg>

          <div
            className="text-center font-['Silkscreen',monospace] tracking-[1.8px] leading-[1.25] w-full pl-[1.8px]"
            style={{ fontSize: '25px', color: THEME_COLORS[tipTheme].text }}
          >
            Support<br />the<br />oracle!
          </div>

          <div
            className="text-center font-['Silkscreen',monospace] tracking-[8px] leading-none"
            style={{ fontSize: '20px', color: THEME_COLORS[tipTheme].textSecondary }}
          >* * *</div>

          <div
            className="text-center font-['Pixelify_Sans',monospace] tracking-[1.8px] leading-[1.25]"
            style={{ fontSize: '22px', color: THEME_COLORS[tipTheme].textSecondary, paddingTop: '16px' }}
          >
            You won't be asked<br />for a tip again.
          </div>
        </div>

        {/* === SEC3: TIP + Later === */}
        <div
          className="shrink-0 flex flex-col items-center justify-between"
          style={{ width: '256px', height: '160px' }}
        >
          <div className="flex-1 flex items-center w-full">
            <PrimaryButton onClick={onTip} label="TIP" themeColors={THEME_COLORS[tipTheme]} />
          </div>
          <GhostButton onClick={onLater} label="(Later)" themeColors={THEME_COLORS[tipTheme]} />
        </div>
      </div>
    </div>

</>
  );
}
