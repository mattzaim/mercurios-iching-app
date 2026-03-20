import { useState } from "react";
import { THEME_COLORS } from "../theme-config";
import { PrimaryButton, GhostButton } from "./Buttons";
import ScaledScreenLayout from "./ScaledScreenLayout";

interface ThanksScreenProps {
  scale: number;
  onSubmit: (code: string) => boolean;
  onGood: () => void;
}

export default function ThanksScreen({ scale, onSubmit, onGood }: ThanksScreenProps) {
  const tipTheme = "dark";
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState(false);

  return (
    <>
    <style>{`.code-input-error::placeholder { color: #800000; }`}</style>
    <ScaledScreenLayout
      scale={scale}
      backgroundColor={THEME_COLORS[tipTheme].bg}
      showBinaryBackground
      binaryColor={THEME_COLORS[tipTheme].text}
      showOverlay
      overlayColor={THEME_COLORS[tipTheme].bg}
      gap={48}
    >
      <div className="flex flex-col items-center w-[340px]" style={{ height: '890px', gap: '20px' }}>
      {/* === SEC1: top text === */}
      <div
        className="flex-1 flex items-center justify-center text-center font-['AncientComputerCode','Pixelify_Sans',monospace] tracking-[1.8px] leading-[1.4] w-[340px]"
        style={{ fontSize: '25px', color: THEME_COLORS[tipTheme].text }}
      >
        <span>Thank you for<br />your support!</span>
      </div>

      {/* === SEC2: divider + cup + text + divider === */}
      <div className="shrink-0 flex flex-col items-center justify-center w-[340px]" style={{ gap: '20px' }}>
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
          className="text-center font-['AncientComputerCode','Pixelify_Sans',monospace] tracking-[1.8px] leading-[1.5] w-full pl-[1.8px]"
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
          className="text-center font-['AncientComputerCode','Pixelify_Sans',monospace] tracking-[1.8px] leading-[1.5] w-full pl-[1.8px]"
          style={{ fontSize: '22px', color: THEME_COLORS[tipTheme].text }}
        >
          It will remove<br />pop-ups forever.
        </div>
      </div>

      {/* === SEC3: SUBMIT + SKIP === */}
      <div
        className="flex-1 flex flex-col items-center justify-center"
        style={{ width: '256px', gap: '16px' }}
      >
        <div className="flex items-center w-full">
          <PrimaryButton onClick={() => { if (codeError) { setCodeError(false); setCode(""); } else { const ok = onSubmit(code); setCodeError(!ok); } }} label="SUBMIT" themeColors={THEME_COLORS[tipTheme]} />
        </div>
        <div style={{ position: 'relative', top: '10px' }}>
        <GhostButton onClick={onGood} label="(Skip)" themeColors={THEME_COLORS[tipTheme]} />
      </div>
      </div>
      </div>
    </ScaledScreenLayout>
    </>
  );
}