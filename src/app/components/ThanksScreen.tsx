import { useState, useEffect, useRef } from "react";
import { THEME_COLORS } from "../theme-config";
import { PrimaryButton, GhostButton } from "./Buttons";

interface ThanksScreenProps {
  scale: number;
  onSubmit: (code: string) => boolean;
  onGood: () => void;
}

export default function ThanksScreen({ scale, onSubmit, onGood }: ThanksScreenProps) {
  const tipTheme = "dark";
  const [binaryDigits, setBinaryDigits] = useState<string[]>([]);
  const digitsRef = useRef<string[]>([]);
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState(false);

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
    <style>{`.code-input-error::placeholder { color: #800000; }`}</style>
    <div
      className="h-dvh w-full flex flex-col items-center justify-start md:justify-center relative overflow-hidden"
      style={{ backgroundColor: THEME_COLORS[tipTheme].bg, paddingTop: 'max(2.5rem, env(safe-area-inset-top))', paddingBottom: 'env(safe-area-inset-bottom)', paddingLeft: 'env(safe-area-inset-left)', paddingRight: 'env(safe-area-inset-right)' }}
    >
      {/* Background binary pattern */}
      <div aria-hidden="true" className="absolute -inset-[40px] pointer-events-none" style={{ zIndex: 0, WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 100%)', maskImage: 'linear-gradient(to top, transparent 0%, black 100%)' }}>
        <div className="font-['Pixelify_Sans',monospace] font-normal opacity-[0.3] text-[9vmin] text-left tracking-[0.09em] w-full h-full flex items-start justify-start" style={{ color: THEME_COLORS[tipTheme].text }}>
          <p className="leading-none break-all whitespace-normal opacity-75">{binaryDigits.join("")}</p>
        </div>
      </div>
      <div
        className="flex flex-col items-center origin-center"
        style={{ gap: '48px', zoom: scale, height: '793px', position: 'relative', zIndex: 1 }}
      >
        <div style={{ position: 'absolute', inset: 0, backgroundColor: THEME_COLORS[tipTheme].bg, opacity: 0.7, borderRadius: '18px', zIndex: -1 }} />

        {/* === SEC1: top text === */}
        <div
          className="flex items-center justify-center text-center font-['Pixelify_Sans',monospace] tracking-[1.8px] leading-[1.4] w-[340px]"
          style={{ fontSize: '25px', color: THEME_COLORS[tipTheme].text, height: '335px' }}
        >
          <span>Thank you for<br />your support!</span>
        </div>

        {/* === SEC2: divider + cup + text + divider === */}
        <div className="shrink-0 flex flex-col items-center justify-center w-[340px]" style={{ gap: '35px' }}>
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
            <rect x="2" y="0" width="1" height="1" fill="currentColor"/>
            <rect x="4" y="0" width="1" height="1" fill="currentColor"/>
            <rect x="3" y="1" width="1" height="1" fill="currentColor"/>
            <rect x="5" y="1" width="1" height="1" fill="currentColor"/>
            <rect x="1" y="3" width="7" height="1" fill="currentColor"/>
            <rect x="0" y="4" width="1" height="3" fill="currentColor"/>
            <rect x="8" y="4" width="1" height="3" fill="currentColor"/>
            <rect x="9" y="4" width="1" height="1" fill="currentColor"/>
            <rect x="10" y="5" width="1" height="1" fill="currentColor"/>
            <rect x="9" y="6" width="1" height="1" fill="currentColor"/>
            <rect x="1" y="7" width="7" height="1" fill="currentColor"/>
            <rect x="0" y="9" width="9" height="1" fill="currentColor"/>
          </svg>

          <div
            className="text-center font-['Pixelify_Sans',monospace] tracking-[1.8px] leading-[1.5] w-full pl-[1.8px]"
            style={{ fontSize: '22px', color: THEME_COLORS[tipTheme].text }}
          >
            If you tipped,<br />a code is sent to<br />your e-mail address.
          </div>

          <div className="flex flex-col items-center" style={{ gap: '8px', width: '256px' }}>
            <input
              type="text"
              inputMode="text"
              autoComplete="one-time-code"
              value={codeError ? "" : code}
              onChange={e => { setCodeError(false); setCode(e.target.value); }}
              onKeyDown={e => { if (e.key === "Enter") { if (!codeError) { const ok = onSubmit(code); setCodeError(!ok); } } }}
              onClick={() => { if (codeError) { setCodeError(false); setCode(""); } }}
              placeholder={codeError ? "TRY AGAIN" : "ENTER CODE"}
              className={`w-full outline-none border-none${codeError ? " code-input-error" : ""}`}
              style={{
                backgroundColor: THEME_COLORS[tipTheme].buttonBg,
                color: THEME_COLORS[tipTheme].buttonText,
                fontFamily: "'Silkscreen', monospace",
                fontSize: '25px',
                letterSpacing: '1.8px',
                height: '62px',
                padding: '0 12px',
                borderRadius: '18px',
                textAlign: 'center',
              }}
            />
          </div>
 <div
            className="text-center font-['Pixelify_Sans',monospace] tracking-[1.8px] leading-[1.5] w-full pl-[1.8px]"
            style={{ fontSize: '22px', color: THEME_COLORS[tipTheme].text }}
          >
            It will remove this<br />screen forever.
          </div>
        </div>

        {/* === SEC3: SUBMIT + SKIP === */}
        <div
          className="shrink-0 flex flex-col items-center justify-between"
          style={{ width: '256px', height: '160px' }}
        >
          <div className="flex-1 flex items-center w-full">
            <PrimaryButton onClick={() => { if (codeError) { setCodeError(false); setCode(""); } else { const ok = onSubmit(code); setCodeError(!ok); } }} label="SUBMIT" themeColors={THEME_COLORS[tipTheme]} />
          </div>
          <GhostButton onClick={onGood} label="(Skip)" themeColors={THEME_COLORS[tipTheme]} />
        </div>
      </div>
    </div>
</>
  );
}
