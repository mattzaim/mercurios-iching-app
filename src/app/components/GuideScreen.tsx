import React from "react";
import { HEXAGRAM_DATA } from "../hexagram-data";
import { type ThemeColors } from "../theme-config";
import ReadingLayout from "./ReadingLayout";
import { PrimaryButton } from "./Buttons";
import MobileQuestion from "./MobileQuestion";
import AiReadingCard from "./AiReadingCard";
import useEnterKey from "./useEnterKey";

interface GuideScreenProps {
  firstHexNumber: number;
  secondHexNumber: number;
  changingLines: number[];
  firstHexBinary: string;
  secondHexBinary: string;
  onRedo: () => void;
  onUserGuide: () => void;
  theme: "dark" | "light";
  setTheme: (theme: "dark" | "light") => void;
  themeColors: ThemeColors;
  scale?: number;
  question?: string;
  questionHidden?: boolean;
  setQuestion?: (q: string) => void;
  setQuestionHidden?: (h: boolean) => void;
  directoryMode?: boolean;
  onDirectoryBack?: () => void;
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
        className="flex flex-col font-['Silkscreen',monospace] items-center justify-center leading-[1.25] relative shrink-0 text-center tracking-[1.8px]"
        style={{ color: themeColors.text, fontSize: "calc(25px * var(--rt, 1))" }}
      >
        <p className="mb-0 whitespace-nowrap overflow-hidden text-ellipsis">
          #{hexNumber.toString().padStart(2, "0")}
        </p>
        <p className="whitespace-nowrap overflow-hidden text-ellipsis">
          {hexData.name.toUpperCase()}
        </p>
      </div>
      <div
        className="flex flex-col font-['Silkscreen','Noto_Sans_Symbols2',monospace] items-center justify-center relative shrink-0 text-center"
        style={{
          color: themeColors.highlight,
          fontSize: "110px",
        }}
      >
        <p className="leading-[100px]">{hexData.symbol}</p>
      </div>
      <div
        className="flex flex-col font-['Silkscreen',monospace] items-center justify-center relative shrink-0 text-center"
        style={{ color: themeColors.text, fontSize: "calc(25px * var(--rt, 1))" }}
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
      aria-hidden="true"
      className="flex h-[27px] items-center justify-center shrink-0 w-[30px]"
    >
      <div className="flex-none rotate-[90deg]">
        <div
          className="flex flex-col font-['Silkscreen',monospace] justify-center leading-[0] not-italic text-[30px] text-center text-nowrap tracking-[6.48px]"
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
      aria-hidden="true"
      className="flex h-[32px] items-center justify-center relative shrink-0 [22px]"
    >
      <div className="flex-none rotate-[90deg]">
        <div
          className="flex flex-col font-['Silkscreen',monospace] justify-center leading-[0] not-italic relative text-[30px] text-center text-nowrap tracking-[6.48px]"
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
  onUserGuide,
  theme,
  setTheme,
  themeColors,
  scale = 1,
  question = "",
  questionHidden = false,
  setQuestion,
  setQuestionHidden,
  directoryMode = false,
  onDirectoryBack,
}: GuideScreenProps) {
  useEnterKey(directoryMode && onDirectoryBack ? onDirectoryBack : onRedo);
  const firstHexData = HEXAGRAM_DATA[firstHexNumber];
  const secondHexData = HEXAGRAM_DATA[secondHexNumber];

  const referenceCode =
    changingLines.length === 0
      ? `H${firstHexNumber}UC`
      : `H${firstHexNumber}.${changingLines.join(".")}-H${secondHexNumber}`;

  return (
    <ReadingLayout
      theme={theme}
      setTheme={setTheme}
      themeColors={themeColors}
      referenceCode={referenceCode}
      gap="gap-[44px]"
      onUserGuide={onUserGuide}
    >
      {setQuestion && setQuestionHidden && (
        <MobileQuestion question={question} setQuestion={setQuestion} hidden={questionHidden} setHidden={setQuestionHidden} theme={theme} themeColors={themeColors} />
      )}
      {!directoryMode && question.trim() && (
        <>
          <AiReadingCard
            question={question.trim()}
            questionHidden={questionHidden}
            firstHexNumber={firstHexNumber}
            secondHexNumber={secondHexNumber}
            changingLines={changingLines}
            themeColors={themeColors}
          />
        </>
      )}

      {/* First Hexagram */}
      <div className="flex flex-col items-center justify-center shrink-0 w-full">
        <HexagramSymbol
          hexNumber={firstHexNumber}
          binary={firstHexBinary}
          themeColors={themeColors}
        />
      </div>

      {/* First Hexagram Judgment */}
      <div
        className="flex flex-col font-['AncientComputerCode',monospace] font-medium justify-center leading-[0] shrink-0 text-justify tracking-[0.66px] w-full"
        style={{ color: themeColors.text, fontSize: "calc(20px * var(--rt, 1))" }}
      >
        <p className="leading-[1.5]">
          "{firstHexData.judgment}"
        </p>
      </div>

      {/* First Hexagram Advice */}
      {firstHexData.advice && (
        <div
          className="flex flex-col font-['AncientComputerCode',monospace] font-medium justify-center leading-[0] shrink-0 text-justify tracking-[0.66px] w-full"
          style={{
            color: themeColors.highlight,
            fontSize: "calc(20px * var(--rt, 1))",
          }}
        >
          <p className="leading-[1.5]">{firstHexData.advice}</p>
        </div>
      )}

      {/* Changing Lines */}
      {directoryMode ? (
        [1, 2, 3, 4, 5, 6].map((lineNum) => (
          <div
            key={lineNum}
            className="flex flex-col gap-[44px] w-full"
          >
            <div
              className="flex flex-col font-['Silkscreen',monospace] justify-center leading-[0] not-italic shrink-0 tracking-[0.6px] w-full"
              style={{
                color: themeColors.highlight,
                fontSize: "calc(25px * var(--rt, 1))",
              }}
            >
              <div className="flex items-center gap-[8px] leading-[1.5]">
                <span>LINE {lineNum}</span>
                <span
                  className="flex-1 border-t-[6px] border-dashed"
                  style={{ borderColor: themeColors.highlight }}
                />
              </div>
            </div>
            <div
              className="flex flex-col font-['AncientComputerCode',monospace] font-medium justify-center leading-[0] shrink-0 text-justify tracking-[0.66px] w-full"
              style={{
                color: themeColors.text,
                fontSize: "calc(20px * var(--rt, 1))",
              }}
            >
              <p className="leading-[1.5]">
                "{firstHexData.lines[lineNum as keyof typeof firstHexData.lines]}"
              </p>
            </div>
            {firstHexData.lineAdvice?.[
              lineNum as keyof typeof firstHexData.lineAdvice
            ] && (
              <div
                className="flex flex-col font-['AncientComputerCode',monospace] font-medium justify-center leading-[0] shrink-0 text-justify tracking-[0.66px] w-full"
                style={{
                  color: themeColors.highlight,
                  fontSize: "calc(20px * var(--rt, 1))",
                }}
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
      ) : changingLines.length > 0 ? (
        changingLines.map((lineNum) => (
          <div
            key={lineNum}
            className="flex flex-col gap-[44px] w-full"
          >
            <div
              className="flex flex-col font-['Silkscreen',monospace] justify-center leading-[0] not-italic shrink-0 tracking-[0.6px] w-full"
              style={{
                color: themeColors.highlight,
                fontSize: "calc(25px * var(--rt, 1))",
              }}
            >
              <div className="flex items-center gap-[8px] leading-[1.5]">
                <span>LINE {lineNum}</span>
                <span
                  className="flex-1 border-t-[6px] border-dashed"
                  style={{ borderColor: themeColors.highlight }}
                />
              </div>
            </div>
            <div
              className="flex flex-col font-['AncientComputerCode',monospace] font-medium justify-center leading-[0] shrink-0 text-justify tracking-[0.66px] w-full"
              style={{
                color: themeColors.text,
                fontSize: "calc(20px * var(--rt, 1))",
              }}
            >
              <p className="leading-[1.5]">
                "
                {
                  firstHexData.lines[
                    lineNum as keyof typeof firstHexData.lines
                  ]
                }
                "
              </p>
            </div>
            {firstHexData.lineAdvice?.[
              lineNum as keyof typeof firstHexData.lineAdvice
            ] && (
              <div
                className="flex flex-col font-['AncientComputerCode',monospace] font-medium justify-center leading-[0] shrink-0 text-justify tracking-[0.66px] w-full"
                style={{
                  color: themeColors.highlight,
                  fontSize: "calc(20px * var(--rt, 1))",
                }}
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
            className="flex flex-col font-['Silkscreen',monospace] justify-center leading-[0] not-italic shrink-0 tracking-[0.6px] w-full"
            style={{
              color: themeColors.highlight,
              fontSize: "calc(25px * var(--rt, 1))",
            }}
          >
            <div className="flex items-center gap-[8px] leading-[1.5]">
              <span>UNCHANGING</span>
              <span
                className="flex-1 border-t-[6px] border-dashed"
                style={{ borderColor: themeColors.highlight }}
              />
            </div>
          </div>
          <div
            className="flex flex-col font-['AncientComputerCode',monospace] font-medium justify-center leading-[0] shrink-0 text-justify tracking-[0.66px] w-full"
            style={{
              color: themeColors.text,
              fontSize: "calc(20px * var(--rt, 1))",
            }}
          >
            <p className="leading-[1.5] italic">
              No changing lines. Meditate on the main Hexagram
              text while minding this advice:
            </p>
          </div>
          {firstHexData.unchangingAdvice && (
            <div
              className="flex flex-col font-['AncientComputerCode',monospace] font-medium justify-center leading-[0] shrink-0 text-justify tracking-[0.66px] w-full"
              style={{
                color: themeColors.highlight,
                fontSize: "calc(20px * var(--rt, 1))",
              }}
            >
              <p className="leading-[1.5]">
                {firstHexData.unchangingAdvice}
              </p>
            </div>
          )}
        </>
      )}

      {/* Second hexagram (only if changing lines) */}
      {!directoryMode && changingLines.length > 0 && (
        <>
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

          <div className="flex flex-col items-center justify-center shrink-0 w-full">
            <HexagramSymbol
              hexNumber={secondHexNumber}
              binary={secondHexBinary}
              themeColors={themeColors}
            />
          </div>

          <div
            className="flex flex-col font-['AncientComputerCode','Pixelify_Sans',monospace] font-medium justify-center leading-[0] shrink-0 text-justify tracking-[0.66px] w-full"
            style={{
              color: themeColors.text,
              fontSize: "calc(20px * var(--rt, 1))",
            }}
          >
            <p className="leading-[1.5]">
              "{secondHexData.judgment}"
            </p>
          </div>

          {secondHexData.advice && (
            <div
              className="flex flex-col font-['AncientComputerCode','Pixelify_Sans',monospace] font-medium justify-center leading-[0] shrink-0 text-justify tracking-[0.66px] w-full"
              style={{
                color: themeColors.highlight,
                fontSize: "calc(20px * var(--rt, 1))",
              }}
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

      <div className="flex-1" />
      <div style={{ width: `${256 * scale}px` }}>
        <div
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            width: "256px",
          }}
        >
          <PrimaryButton
            onClick={directoryMode && onDirectoryBack ? onDirectoryBack : onRedo}
            label={directoryMode ? "BACK" : "REDO"}
            themeColors={themeColors}
          />
        </div>
      </div>
    </ReadingLayout>
  );
}