import React, { useEffect, useState } from "react";
import { HEXAGRAM_DATA } from "../hexagram-data";
import { type ThemeColors } from "../theme-config";

interface ReadingScreenProps {
  firstHexNumber: number;
  secondHexNumber: number;
  changingLines: number[];
  firstHexBinary: string;
  secondHexBinary: string;
  onRedo: () => void;
  onGuide: () => void;
  theme: "dark" | "light";
  setTheme: (theme: "dark" | "light") => void;
  themeColors: ThemeColors;
}

function HexagramSymbol({
  hexNumber,
  binary,
  themeColors,
}: {
  hexNumber: number;
  binary: string;
  themeColors: any;
}) {
  const hexData = HEXAGRAM_DATA[hexNumber];

  return (
    <div className="flex gap-[20px] items-center leading-[0] not-italic shrink-0 w-full">
      <div
        className="flex flex-col font-['Silkscreen',sans-serif] justify-end shrink-0 text-center"
        style={{
          color: themeColors.highlight,
          fontSize: "min(111px, 28vw)",
          height: "min(100px, 25vw)",
          width: "min(104px, 26vw)",
        }}
      >
        <p className="leading-none">{hexData.symbol}</p>
      </div>
      <div
        className="font-['Silkscreen',sans-serif] leading-[1.25] shrink-0 tracking-[1.8px] overflow-hidden"
        style={{ fontSize: "min(30px, 7.5vw)" }}
      >
        <p
          className="mb-0 whitespace-nowrap overflow-hidden text-ellipsis"
          style={{ color: themeColors.textSecondary }}
        >
          #{hexNumber.toString().padStart(2, "0")}
        </p>
        <p
          className="mb-0 whitespace-nowrap overflow-hidden text-ellipsis"
          style={{ color: themeColors.text }}
        >
          {hexData.name.toUpperCase()}
        </p>
        <p
          className="whitespace-nowrap overflow-hidden text-ellipsis"
          style={{ color: themeColors.textSecondary }}
        >
          {binary}
        </p>
      </div>
    </div>
  );
}

function ArrowDown() {
  return (
    <div
      style={
        {
          "--transform-inner-width": "27.515625",
          "--transform-inner-height": "35.984375",
        } as React.CSSProperties
      }
      className="flex h-[27px] items-center justify-center shrink-0 w-[36px]"
    >
      <div className="flex-none rotate-[90deg]">
        <div className="flex flex-col font-['Silkscreen',sans-serif] justify-center leading-[0] not-italic text-[#389e96] text-[36px] text-center text-nowrap tracking-[6.48px]">
          <p className="leading-none">{`>`}</p>
        </div>
      </div>
    </div>
  );
}

export default function ReadingScreen({
  firstHexNumber,
  secondHexNumber,
  changingLines,
  firstHexBinary,
  secondHexBinary,
  onRedo,
  onGuide,
  theme,
  setTheme,
  themeColors,
}: ReadingScreenProps) {
  const [showCopied, setShowCopied] = useState(false);

  useEffect(() => {
    // Reset scroll position to top
    window.scrollTo(0, 0);
  }, []);

  const firstHexData = HEXAGRAM_DATA[firstHexNumber];
  const secondHexData = HEXAGRAM_DATA[secondHexNumber];

  // Generate reference code: H10.4.5.6-H19
  const referenceCode =
    changingLines.length === 0
      ? `H${firstHexNumber}UC`
      : `H${firstHexNumber}.${changingLines.join(".")}-H${secondHexNumber}`;

  return (
    <div
      className="min-h-dvh flex items-start justify-center overflow-y-auto"
      style={{ 
        backgroundColor: themeColors.bg,
        paddingLeft: 'max(1rem, env(safe-area-inset-left))',
        paddingRight: 'max(1rem, env(safe-area-inset-right))',
        paddingTop: 'max(1rem, env(safe-area-inset-top))',
        paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
      }}
    >
      <div
        className="w-full max-w-[546px] flex flex-col gap-[36px] items-center pb-[57px] pt-[114px] relative px-4"
        style={{ 
          backgroundColor: themeColors.bg,
        }}
      >
        {/* Reference code at top */}
        <div
          className="absolute flex flex-col font-['Silkscreen',sans-serif] justify-end leading-[0] left-1/2 not-italic text-[24px] text-center top-[80px] tracking-[1.44px] translate-x-[-50%] translate-y-[-200%] w-[min(256px,90vw)]"
          style={{ color: themeColors.textSecondary }}
        >
          <p 
            className="leading-[1.25] cursor-pointer"
            onClick={() => {
              const textToCopy = changingLines.length === 0
                ? `H${firstHexNumber}UC`
                : referenceCode;
              
              // Fallback method that works when Clipboard API is blocked
              const textarea = document.createElement('textarea');
              textarea.value = textToCopy;
              textarea.style.position = 'fixed';
              textarea.style.opacity = '0';
              document.body.appendChild(textarea);
              textarea.select();
              try {
                document.execCommand('copy');
                setShowCopied(true);
                setTimeout(() => setShowCopied(false), 1500);
              } catch (err) {
                console.error('Failed to copy text:', err);
              }
              document.body.removeChild(textarea);
            }}
          >
            {showCopied 
              ? "CODE COPIED ✓"
              : (changingLines.length === 0
                  ? `H${firstHexNumber}UC`
                  : referenceCode)
            }
          </p>
        </div>

        {/* First Hexagram */}
        <div className="flex flex-col items-center justify-center shrink-0 w-full max-w-[374px]">
          <HexagramSymbol
            hexNumber={firstHexNumber}
            binary={firstHexBinary}
            themeColors={themeColors}
          />
        </div>

        {/* First Hexagram Judgment */}
        <div
          className="flex flex-col font-['Pixelify_Sans',sans-serif] font-medium justify-center leading-[0] shrink-0 text-[22px] text-justify tracking-[0.88px] w-full max-w-[374px]"
          style={{ color: themeColors.text }}
        >
          <p className="leading-[1.5]">
            {firstHexData.judgment}
          </p>
        </div>

        {/* Changing Lines */}
        {changingLines.length > 0 ? (
          changingLines.map((lineNum) => (
            <div
              key={lineNum}
              className="flex flex-col font-['Pixelify_Sans',sans-serif] font-medium justify-center leading-[0] shrink-0 text-[22px] text-justify tracking-[0.66px] w-full max-w-[374px]"
            >
              <p className="leading-[1.5]">
                <span
                  className="font-['Silkscreen',sans-serif] not-italic"
                  style={{ color: themeColors.highlight }}
                >
                  *LINE {lineNum}*{" "}
                </span>
                <span style={{ color: themeColors.text }}>
                  {
                    firstHexData.lines[
                      lineNum as keyof typeof firstHexData.lines
                    ]
                  }
                </span>
              </p>
            </div>
          ))
        ) : (
          <div
            className="flex flex-col font-['Pixelify_Sans',sans-serif] font-medium justify-center leading-[0] shrink-0 text-[22px] text-justify tracking-[0.66px] w-full max-w-[374px]"
            style={{ color: themeColors.text }}
          >
            <p className="leading-[1.5] italic">
              No changing lines. Meditate on the main Hexagram
              text above for guidance.
            </p>
          </div>
        )}

        {/* Only render second hexagram section if there are changing lines */}
        {changingLines.length > 0 && (
          <>
            {/* Second Hexagram */}
            <div className="flex flex-col items-center justify-center shrink-0 w-full max-w-[374px]">
              <HexagramSymbol
                hexNumber={secondHexNumber}
                binary={secondHexBinary}
                themeColors={themeColors}
              />
            </div>

            {/* Second Hexagram Judgment */}
            <div
              className="flex flex-col font-['Pixelify_Sans',sans-serif] font-medium justify-center leading-[0] shrink-0 text-[22px] text-justify tracking-[0.66px] w-full max-w-[374px]"
              style={{ color: themeColors.text }}
            >
              <p className="leading-[1.5]">
                {secondHexData.judgment}
              </p>
            </div>
          </>
        )}

        {/* Spacer */}
        <div className="h-[22px] shrink-0 w-[256px]" />

        {/* GUIDE Button */}
        <button
          onClick={onGuide}
          className="h-[62px] rounded-[18px] shrink-0 w-[251px] flex items-center justify-center cursor-pointer"
          style={{
            backgroundColor: themeColors.buttonBg,
            color: themeColors.buttonText,
          }}
        >
          <div className="flex flex-col font-['Press_Start_2P',sans-serif] justify-center leading-[0] not-italic text-[30px] text-center text-nowrap tracking-[4.5px]">
            <p className="leading-[100px]">GUIDE</p>
          </div>
        </button>

        {/* Redo Button */}
        <button
          onClick={onRedo}
          className="flex flex-col font-['Press_Start_2P',sans-serif] justify-center leading-[0] not-italic shrink-0 text-[24px] text-center text-nowrap tracking-[6.48px] opacity-30 cursor-pointer"
          style={{ color: themeColors.resetText }}
        >
          <p className="leading-[100%]">(Redo)</p>
        </button>

        {/* Theme toggle button */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="font-['Silkscreen',sans-serif] text-[44px] leading-[0.1] tracking-[5.94px] opacity-[0.22] cursor-pointer py-2"
          style={{ color: themeColors.themeToggle }}
        >
          {theme === "dark" ? "*" : "("}
        </button>
      </div>
    </div>
  );
}