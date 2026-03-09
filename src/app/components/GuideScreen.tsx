import React, { useEffect, useState } from "react";
import { HEXAGRAM_DATA } from "../hexagram-data";
import { type ThemeColors } from "../theme-config";

interface GuideScreenProps {
  firstHexNumber: number;
  secondHexNumber: number;
  changingLines: number[];
  firstHexBinary: string;
  secondHexBinary: string;
  onRedo: () => void;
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
    <div className="content-stretch flex flex-col gap-[18px] items-center leading-[0] not-italic relative shrink-0 text-center w-full max-w-[256px]">
      <div
        className="flex flex-col font-['Silkscreen',sans-serif] items-center justify-center leading-[1.25] relative shrink-0 text-center tracking-[1.8px]"
        style={{
          color: themeColors.text,
          fontSize: "min(30px, 7.5vw)",
        }}
      >
        <p className="mb-0 whitespace-nowrap overflow-hidden text-ellipsis">
          #{hexNumber.toString().padStart(2, "0")}
        </p>
        <p className="whitespace-nowrap overflow-hidden text-ellipsis">
          {hexData.name.toUpperCase()}
        </p>
      </div>
      <div
        className="flex flex-col font-['Silkscreen','Noto_Sans_Symbols2',sans-serif] items-center justify-center relative shrink-0 text-center"
        style={{
          color: themeColors.highlight,
          fontSize: "min(99px, 25vw)",
        }}
      >
        <p className="leading-[100px]">{hexData.symbol}</p>
      </div>
      <div
        className="flex flex-col font-['Silkscreen',sans-serif] items-center justify-center relative shrink-0 text-center"
        style={{
          color: themeColors.text,
          fontSize: "min(30px, 7.5vw)",
        }}
      >
        <p
          className="leading-none whitespace-nowrap overflow-hidden text-ellipsis"
          style={{
            letterSpacing: "0.9em",
            marginRight: "-0.9em",
          }}
        >
          {binary}
        </p>
      </div>
    </div>
  );
}

function ArrowDown({ themeColors }: { themeColors: any }) {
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
        <div
          className="flex flex-col font-['Silkscreen',sans-serif] justify-center leading-[0] not-italic text-[36px] text-center text-nowrap tracking-[6.48px]"
          style={{ color: themeColors.highlight }}
        >
          <p className="leading-none">{`>`}</p>
        </div>
      </div>
    </div>
  );
}

function Asterisk({ themeColors }: { themeColors: any }) {
  return (
    <div
      style={
        {
          "--transform-inner-width": "20.5",
          "--transform-inner-height": "35.984375",
        } as React.CSSProperties
      }
      className="flex h-[32px] items-center justify-center relative shrink-0 w-[36px]"
    >
      <div className="flex-none rotate-[90deg]">
        <div
          className="flex flex-col font-['Silkscreen',sans-serif] justify-center leading-[0] not-italic relative text-[36px] text-center text-nowrap tracking-[6.48px]"
          style={{ color: themeColors.highlight }}
        >
          <p className="leading-none">*</p>
        </div>
      </div>
    </div>
  );
}

export default function GuideScreen({
  firstHexNumber,
  secondHexNumber,
  changingLines,
  firstHexBinary,
  secondHexBinary,
  onRedo,
  theme,
  setTheme,
  themeColors,
}: GuideScreenProps) {
  const [showCopied, setShowCopied] = useState(false);

  useEffect(() => {
    // Reset scroll position to top
    window.scrollTo(0, 0);
  }, []);

  const firstHexData = HEXAGRAM_DATA[firstHexNumber];
  const secondHexData = HEXAGRAM_DATA[secondHexNumber];

  // Format reference code: H1.1.4-H57
  const referenceCode = `H${firstHexNumber}.${changingLines.join(".")}-H${secondHexNumber}`;

  return (
    <div
      className="min-h-dvh flex items-start justify-center overflow-y-auto"
      style={{
        backgroundColor: themeColors.bg,
        paddingLeft: "max(1rem, env(safe-area-inset-left))",
        paddingRight: "max(1rem, env(safe-area-inset-right))",
        paddingTop: "max(1rem, env(safe-area-inset-top))",
        paddingBottom: "max(1rem, env(safe-area-inset-bottom))",
      }}
    >
      <div
        className="w-full max-w-[546px] flex flex-col gap-[44px] items-center pb-[57px] pt-[114px] relative px-4"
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

        {/* First Hexagram Advice */}
        {firstHexData.advice && (
          <div
            className="flex flex-col font-['Pixelify_Sans',sans-serif] font-medium justify-center leading-[0] shrink-0 text-[22px] text-justify tracking-[0.88px] w-full max-w-[374px]"
            style={{ color: themeColors.highlight }}
          >
            <p className="leading-[1.5]">
              {firstHexData.advice}
            </p>
          </div>
        )}

        {/* Changing Lines */}
        {changingLines.length > 0 ? (
          changingLines.map((lineNum) => (
            <div
              key={lineNum}
              className="flex flex-col gap-[44px] w-full max-w-[374px]"
            >
              <div
                className="flex flex-col font-['Silkscreen',sans-serif] justify-center leading-[0] not-italic shrink-0 text-[30px] tracking-[0.6px] w-full"
                style={{ color: themeColors.highlight }}
              >
                <p className="leading-[1.5]">
                  LINE {lineNum}————————
                </p>
              </div>
              <div
                className="flex flex-col font-['Pixelify_Sans',sans-serif] font-medium justify-center leading-[0] shrink-0 text-[22px] text-justify tracking-[0.88px] w-full"
                style={{ color: themeColors.text }}
              >
                <p className="leading-[1.5]">
                  {
                    firstHexData.lines[
                      lineNum as keyof typeof firstHexData.lines
                    ]
                  }
                </p>
              </div>
              {firstHexData.lineAdvice?.[
                lineNum as keyof typeof firstHexData.lineAdvice
              ] && (
                <div
                  className="flex flex-col font-['Pixelify_Sans',sans-serif] font-medium justify-center leading-[0] shrink-0 text-[22px] text-justify tracking-[0.88px] w-full"
                  style={{ color: themeColors.highlight }}
                >
                  <p className="leading-[1.5]">
                    {
                      firstHexData.lineAdvice[
                        lineNum as keyof typeof firstHexData.lineAdvice
                      ]
                    }
                  </p>
                </div>
              )}
            </div>
          ))
        ) : (
          <>
            <div
              className="flex flex-col font-['Silkscreen',sans-serif] justify-center leading-[0] not-italic shrink-0 text-[30px] tracking-[0.6px] w-full max-w-[374px]"
              style={{ color: themeColors.highlight }}
            >
              <p className="leading-[1.5]">Unchanging————</p>
            </div>
            <div
              className="flex flex-col font-['Pixelify_Sans',sans-serif] font-medium justify-center leading-[0] shrink-0 text-[22px] text-justify tracking-[0.88px] w-full max-w-[374px]"
              style={{ color: themeColors.text }}
            >
              <p className="leading-[1.5] italic">
                No changing lines. Meditate on the main Hexagram
                text above while minding this advice:
              </p>
            </div>
            {firstHexData.unchangingAdvice && (
              <div
                className="flex flex-col font-['Pixelify_Sans',sans-serif] font-medium justify-center leading-[0] shrink-0 text-[22px] text-justify tracking-[0.88px] w-full max-w-[374px]"
                style={{ color: themeColors.highlight }}
              >
                <p className="leading-[1.5]">
                  {firstHexData.unchangingAdvice}
                </p>
              </div>
            )}
          </>
        )}

        {/* Only render second hexagram section if there are changing lines */}
        {changingLines.length > 0 && (
          <>
            {/* Arrow Separators */}
            <div className="flex gap-[33px] items-start shrink-0">
              <ArrowDown themeColors={themeColors} />
              <ArrowDown themeColors={themeColors} />
              <ArrowDown themeColors={themeColors} />
              <ArrowDown themeColors={themeColors} />
              <ArrowDown themeColors={themeColors} />
            </div>
            <div className="flex gap-[33px] items-start shrink-0 -mt-[20px]">
              <ArrowDown themeColors={themeColors} />
              <ArrowDown themeColors={themeColors} />
              <ArrowDown themeColors={themeColors} />
            </div>
            <div className="flex gap-[33px] items-start shrink-0 -mt-[20px]">
              <ArrowDown themeColors={themeColors} />
            </div>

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
              className="flex flex-col font-['Pixelify_Sans',sans-serif] font-medium justify-center leading-[0] shrink-0 text-[22px] text-justify tracking-[0.88px] w-full max-w-[374px]"
              style={{ color: themeColors.text }}
            >
              <p className="leading-[1.5]">
                {secondHexData.judgment}
              </p>
            </div>

            {/* Second Hexagram Advice */}
            {secondHexData.advice && (
              <div
                className="flex flex-col font-['Pixelify_Sans',sans-serif] font-medium justify-center leading-[0] shrink-0 text-[22px] text-justify tracking-[0.88px] w-full max-w-[374px]"
                style={{ color: themeColors.highlight }}
              >
                <p className="leading-[1.5]">
                  {secondHexData.advice}
                </p>
              </div>
            )}
          </>
        )}

        {/* Three Asterisks */}
        <div className="flex gap-[33px] items-start pb-[34px] pt-[40px] shrink-0">
          <Asterisk themeColors={themeColors} />
          <Asterisk themeColors={themeColors} />
          <Asterisk themeColors={themeColors} />
        </div>

        {/* REDO Button */}
        <button
          onClick={onRedo}
          className="h-[62px] rounded-[18px] shrink-0 w-[251px] flex items-center justify-center cursor-pointer"
          style={{ backgroundColor: themeColors.buttonBg }}
        >
          <div
            className="flex flex-col font-['Press_Start_2P',sans-serif] justify-center leading-[0] not-italic text-[30px] text-center tracking-[8.1px]"
            style={{ color: themeColors.buttonText }}
          >
            <p className="leading-[100px]">REDO</p>
          </div>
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