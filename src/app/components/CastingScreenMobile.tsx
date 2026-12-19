import { useState, useEffect } from "react";
import { HEXAGRAMS, type Hexagram } from "../hexagram-data";
import { THEME_COLORS } from "../theme-config";
import { PrimaryButton, GhostButton } from "./Buttons";
import ThemeToggle from "./ThemeToggle";
import ScaledScreenLayout from "./ScaledScreenLayout";
import QuestionInput from "./QuestionInputMobile";
import useEnterKey from "./useEnterKey";

interface Line {
  value: number;
  changing: boolean;
}

interface CastingScreenProps {
  theme: "dark" | "light";
  setTheme: (theme: "dark" | "light") => void;
  scale: number;
  onReading: (firstHex: Hexagram, secondHex: Hexagram, changingLines: number[]) => void;
  onUserGuide: () => void;
  question: string;
  setQuestion: (q: string) => void;
  questionHidden: boolean;
  setQuestionHidden: (h: boolean) => void;
}

export default function CastingScreen({ theme, setTheme, scale, onReading, onUserGuide, question, setQuestion, questionHidden, setQuestionHidden }: CastingScreenProps) {
  const [lines, setLines] = useState<(Line | null)[]>([null, null, null, null, null, null]);
  const [changingLines, setChangingLines] = useState<number[]>([]);
  const [castCount, setCastCount] = useState<number>(0);
  const [firstHex, setFirstHex] = useState<Hexagram | null>(null);
  const [secondHex, setSecondHex] = useState<Hexagram | null>(null);
  const [flipState, setFlipState] = useState<boolean>(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = setInterval(() => {
      setFlipState((prev) => !prev);
    }, 125);
    return () => clearInterval(interval);
  }, []);

  const getSecureRandom = (): number => {
    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    return array[0] / 0xFFFFFFFF;
  };

  const yarrowStalkCast = (): number => {
    const division1 = () => getSecureRandom() < 0.75 ? 3 : 2;
    const division2and3 = () => getSecureRandom() < 0.5 ? 3 : 2;
    return division1() + division2and3() + division2and3();
  };

  const castLine = () => {
    if (castCount >= 6) return;

    const sum = yarrowStalkCast();
    let lineValue: number, isChanging: boolean;
    if (sum === 6) { lineValue = 0; isChanging = true; }
    else if (sum === 7) { lineValue = 1; isChanging = false; }
    else if (sum === 8) { lineValue = 0; isChanging = false; }
    else { lineValue = 1; isChanging = true; }

    const newLines = [...lines];
    newLines[castCount] = { value: lineValue, changing: isChanging };

    const lineNumber = castCount + 1;
    const newChangingLines = isChanging ? [...changingLines, lineNumber] : changingLines;
    const newCastCount = castCount + 1;

    setLines(newLines);
    setChangingLines(newChangingLines);
    setCastCount(newCastCount);

    if (newCastCount === 6) {
      const hexString = newLines.map((l) => l?.value ?? 0).join("");
      const first = HEXAGRAMS[hexString];

      const transformedLines = newLines.map((l, i) =>
        l && newChangingLines.includes(i + 1) ? (l.value === 1 ? 0 : 1) : (l?.value ?? 0)
      );
      const second = HEXAGRAMS[transformedLines.join("")];

      setFirstHex(first);
      setSecondHex(second);
    }
  };

  const primaryAction = () => castCount >= 6 ? onReading(firstHex!, secondHex!, changingLines) : castLine();
  useEnterKey(primaryAction);

  const reset = () => {
    setLines([null, null, null, null, null, null]);
    setChangingLines([]);
    setCastCount(0);
    setFirstHex(null);
    setSecondHex(null);
    setQuestion("");
    setQuestionHidden(false);
  };

  const renderLine = (index: number) => {
    const line = lines[index];
    const lineHeight = '20px';

    if (!line) {
      return (
        <div
          className="w-full"
          style={{
            height: lineHeight,
            backgroundColor: theme === 'dark' ? 'transparent' : THEME_COLORS[theme].lineEmpty,
            border: theme === 'dark' ? `5px dashed ${THEME_COLORS[theme].lineEmpty}` : undefined,
            boxSizing: 'border-box',
          }}
        />
      );
    }

    const color = line.changing ? THEME_COLORS[theme].lineChanging : THEME_COLORS[theme].lineNormal;

    if (line.value === 1) {
      return <div className="w-full" style={{ height: lineHeight, backgroundColor: color }} />;
    }

    return (
      <div className="flex justify-center w-full" style={{ height: lineHeight }}>
        <div className="w-[38.67%] h-full" style={{ backgroundColor: color }} />
        <div className="flex-1" />
        <div className="w-[38.67%] h-full" style={{ backgroundColor: color }} />
      </div>
    );
  };

  const getChangingText = (): string => {
    if (changingLines.length === 0 && castCount === 6) return "stays";
    if (changingLines.length === 0) return "?";

    const display: string[] = [];
    for (let i = 1; i <= 6; i++) {
      if (changingLines.includes(i)) display.push(i.toString());
      else if (i <= castCount) continue;
      else display.push("?");
    }

    if (display.every((d) => d === "?")) return "?.?";
    const filtered = display.filter((d) => d !== "?");
    return filtered.length > 0 ? filtered.join(".") : "?.?";
  };

  return (
    <>
    <ScaledScreenLayout
      scale={scale}
      backgroundColor={THEME_COLORS[theme].bg}
      gap={40}
    >
      {/* === SEC0: question === */}
      <div>
        <QuestionInput
          question={question}
          setQuestion={setQuestion}
          hidden={questionHidden}
          setHidden={setQuestionHidden}
          theme={theme}
          themeColors={THEME_COLORS[theme]}
        />
      </div>

      {/* === SEC1: comp1 + comp2 === */}
      <div className="flex flex-col items-center" style={{ gap: '44px' }}>
        <div
          role="group"
          aria-label="Cast line values"
          className="grid font-['Silkscreen',monospace] leading-none tracking-[0]"
          style={{ fontSize: '36px', gridTemplateColumns: 'repeat(6, 24px)', gap: '23px' }}
        >
          {lines.map((line, i) => {
            if (line === null) {
              return (
                <div key={i} className="text-center" style={{ color: THEME_COLORS[theme].textInactive }}>
                  ?
                </div>
              );
            }
            const displayValue = line.changing
              ? flipState ? line.value.toString() : line.value === 1 ? "0" : "1"
              : line.value.toString();
            return (
              <div
                key={i}
                className="text-center"
                style={{ color: line.changing ? THEME_COLORS[theme].highlightChanging : THEME_COLORS[theme].lineNormal }}
              >
                {displayValue}
              </div>
            );
          })}
        </div>

        <div
          role="img"
          aria-label={`Hexagram lines: ${lines.map((l, i) => l ? `line ${i+1} ${l.value === 1 ? 'solid' : 'broken'}${l.changing ? ' changing' : ''}` : `line ${i+1} uncast`).join(', ')}`}
          className="flex flex-col-reverse"
          style={{ width: '256px', gap: '27px' }}
        >
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i}>{renderLine(i)}</div>
          ))}
        </div>
      </div>

      {/* === SEC2: comp3 + comp4 + comp5 === */}
      <div className="shrink-0 flex flex-col items-center justify-center w-[340px]" style={{ gap: '20px' }}>
        <div
          className="text-center font-['Silkscreen',monospace] tracking-[1.8px] leading-[1.25] w-full pl-[1.8px]"
          style={{ fontSize: '25px' }}
        >
          <div style={{ color: THEME_COLORS[theme].textSecondary }}>
            {firstHex ? `#${firstHex.number.toString().padStart(2, "0")}` : "1st"}
          </div>
          <div style={{ color: THEME_COLORS[theme].text }}>
            {firstHex ? firstHex.name.toUpperCase() : "hexagram"}
          </div>
        </div>

        <div
          className="text-center font-['Silkscreen',monospace] tracking-[1.8px] leading-[1.5] w-full pl-[1.8px]"
          style={{ fontSize: '25px' }}
        >
          <div className="text-nowrap" aria-label={`Changing lines: ${getChangingText()}`} style={{ color: THEME_COLORS[theme].textSecondary }}>
            {">>> "}
            {(() => {
              const text = getChangingText();
              if (text === "stays" || text === "?" || text === "?.?") return text;
              return text.split(".").map((part, i, arr) => (
                <span key={i}>
                  <span style={{ color: THEME_COLORS[theme].highlight }}>{part}</span>
                  {i < arr.length - 1 && "."}
                </span>
              ));
            })()}
            {" >>>"}
          </div>
        </div>

        <div
          className="text-center font-['Silkscreen',monospace] tracking-[1.8px] leading-[1.25] w-full pl-[1.8px]"
          style={{ fontSize: '25px' }}
        >
          <div style={{ color: THEME_COLORS[theme].textSecondary }}>
            {secondHex ? `#${secondHex.number.toString().padStart(2, "0")}` : "2nd"}
          </div>
          <div style={{ color: THEME_COLORS[theme].text }}>
            {secondHex ? secondHex.name.toUpperCase() : "hexagram"}
          </div>
        </div>
      </div>

      {/* === SEC3: CAST/READ + Reset === */}
      <div
        className="shrink-0 flex flex-col items-center justify-between"
        style={{ width: '256px', height: '160px' }}
      >
        <div className="flex-1 flex items-center w-full">
          <PrimaryButton
            onClick={primaryAction}
            label={castCount >= 6 ? "READ" : "CAST"}
            themeColors={THEME_COLORS[theme]}
          />
        </div>
        <GhostButton onClick={reset} label="(Reset)" themeColors={THEME_COLORS[theme]} />
      </div>
    </ScaledScreenLayout>

    <ThemeToggle theme={theme} setTheme={setTheme} themeColors={THEME_COLORS[theme]} />
    <button
      onClick={onUserGuide}
      aria-label="User Guide"
      className="fixed bottom-8 right-4 font-['pixelify',monospace] leading-[0.1] tracking-[5.94px] opacity-[0.7] py-2 cursor-pointer focus:outline-2 focus:outline-offset-4 focus:opacity-100"
      style={{ color: THEME_COLORS[theme].themeToggle, fontSize: 'clamp(30px, 5vmin, 60px)', fontWeight: '700'}}
    >
      i
    </button>
</>
  );
}
