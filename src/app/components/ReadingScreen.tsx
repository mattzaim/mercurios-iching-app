import { HEXAGRAM_DATA } from "../hexagram-data";
import { type ThemeColors } from "../theme-config";
import ReadingLayout from "./ReadingLayout";
import { PrimaryButton, GhostButton } from "./Buttons";
import MobileQuestion from "./MobileQuestion";
import useEnterKey from "./useEnterKey";

interface ReadingScreenProps {
  firstHexNumber: number;
  secondHexNumber: number;
  changingLines: number[];
  firstHexBinary: string;
  secondHexBinary: string;
  onRedo: () => void;
  onGuide: () => void;
  onUserGuide: () => void;
  theme: "dark" | "light";
  setTheme: (theme: "dark" | "light") => void;
  themeColors: ThemeColors;
  scale?: number;
  question?: string;
  questionHidden?: boolean;
  setQuestion?: (q: string) => void;
  setQuestionHidden?: (h: boolean) => void;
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
    <div className="flex items-stretch leading-[0] not-italic shrink-0 w-full">
      <div
        className="flex flex-col font-['Silkscreen',monospace] justify-center items-center shrink-0"
        style={{
          color: themeColors.highlight,
          fontSize: "110px",
          lineHeight: "1",
          width: "110px",
          paddingRight: "16px",
        }}
      >
        <p className="leading-none">{hexData.symbol}</p>
      </div>
      <div
        className="font-['Silkscreen',monospace] leading-[1.25] flex-1 min-w-0 tracking-[1.8px] overflow-hidden flex flex-col justify-center"
        style={{ fontSize: "calc(25px * var(--rt, 1))" }}
      >
        <p
          className="mb-0 whitespace-nowrap overflow-hidden text-ellipsis"
          style={{ color: themeColors.textSecondary }}
        >
          #{hexNumber.toString().padStart(2, "0")}
        </p>
        <p
          className="mb-0 break-words"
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

export default function ReadingScreen({
  firstHexNumber,
  secondHexNumber,
  changingLines,
  firstHexBinary,
  secondHexBinary,
  onRedo,
  onGuide,
  onUserGuide,
  theme,
  setTheme,
  themeColors,
  scale = 1,
  question = "",
  questionHidden = false,
  setQuestion,
  setQuestionHidden,
}: ReadingScreenProps) {
  useEnterKey(onGuide);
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
      gap="gap-[36px]"
      onUserGuide={onUserGuide}
    >
      {setQuestion && setQuestionHidden && (
        <MobileQuestion question={question} setQuestion={setQuestion} hidden={questionHidden} setHidden={setQuestionHidden} theme={theme} themeColors={themeColors} />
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
        className="flex flex-col font-['AncientComputerCode',monospace] font-medium justify-center leading-[0] shrink-0 text-justify tracking-[.66px] w-full"
        style={{ color: themeColors.text, fontSize: "calc(20px * var(--rt, 1))" }}
      >
        <p className="leading-[1.5]">"{firstHexData.judgment}"</p>
      </div>

      {/* Changing Lines */}
      {changingLines.length > 0 ? (
        changingLines.map((lineNum) => (
          <div
            key={lineNum}
            className="flex flex-col font-['AncientComputerCode',monospace] font-medium justify-center leading-[0] shrink-0 text-justify tracking-[0.88px] w-full"
            style={{ fontSize: "calc(20px * var(--rt, 1))" }}
          >
            <p className="leading-[1.5]">
              <span
                className="font-['Silkscreen',monospace] not-italic"
                style={{ color: themeColors.highlight }}
              >
                *LINE {lineNum}*{" "}
              </span>
              <span style={{ color: themeColors.text }}>
                "{firstHexData.lines[lineNum as keyof typeof firstHexData.lines]}"
              </span>
            </p>
          </div>
        ))
      ) : (
        <div
          className="flex flex-col font-['AncientComputerCode',monospace] font-medium justify-center leading-[0] shrink-0 text-justify tracking-[0.88px] w-full"
          style={{ color: themeColors.text, fontSize: "calc(20px * var(--rt, 1))" }}
        >
          <p className="leading-[1.5] italic">
            No changing lines. Meditate on the main Hexagram text for
            guidance.
          </p>
        </div>
      )}

      {/* Second Hexagram (only if changing lines) */}
      {changingLines.length > 0 && (
        <>
          <div className="flex flex-col items-center justify-center shrink-0 w-full">
            <HexagramSymbol
              hexNumber={secondHexNumber}
              binary={secondHexBinary}
              themeColors={themeColors}
            />
          </div>

          <div
            className="flex flex-col font-['AncientComputerCode',monospace] font-medium justify-center leading-[0] shrink-0 text-justify tracking-[0.88px] w-full"
            style={{ color: themeColors.text, fontSize: "calc(20px * var(--rt, 1))" }}
          >
            <p className="leading-[1.5]">"{secondHexData.judgment}"</p>
          </div>
        </>
      )}

      <div className="flex-1" />
      <div style={{ width: `${256 * scale}px` }}><div style={{ transform: `scale(${scale})`, transformOrigin: 'top left', width: '256px' }} className="flex flex-col gap-[25px]">
        <PrimaryButton onClick={onGuide} label="GUIDE" themeColors={themeColors} />
        <GhostButton onClick={onRedo} label="(Redo)" themeColors={themeColors} />
      </div></div>
    </ReadingLayout>
  );
}