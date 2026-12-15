import { useEffect, useRef, useState } from "react";
import { HEXAGRAMS, HEXAGRAM_DATA, type Hexagram } from "../hexagram-data";
import { type ThemeColors } from "../theme-config";
import { PrimaryButton, GhostButton } from "./Buttons";
import QuestionInput, { maskQuestion } from "./QuestionInput";
import AiReadingCard from "./AiReadingCard";
import useEnterKey from "./useEnterKey";

// Desktop layout (design canvas "B2"): casting on the left, reading → guide on the right.
// Drawn on a fixed 1440×900 frame and scaled to fit the window.
export const FRAME_W = 1440;
export const FRAME_H = 900;

export interface Line {
  value: number;
  changing: boolean;
}

interface DesktopScreenProps {
  lines: (Line | null)[];
  setLines: (lines: (Line | null)[]) => void;
  firstHex: Hexagram | null;
  secondHex: Hexagram | null;
  changingLines: number[];
  onCastComplete: (first: Hexagram, second: Hexagram, changing: number[]) => void;
  stage: "cast" | "read" | "guide";
  onGuide: () => void;
  onReset: () => void;
  onRedo: () => void;
  onUserGuide: () => void;
  onRestart: () => void;
  question: string;
  setQuestion: (q: string) => void;
  questionHidden: boolean;
  setQuestionHidden: (h: boolean) => void;
  theme: "dark" | "light";
  setTheme: (t: "dark" | "light") => void;
  themeColors: ThemeColors;
  scale: number;
  textZoom: number;
}

const pad = (n: number) => n.toString().padStart(2, "0");
const BODY = "m-0 font-['AncientComputerCode',monospace] font-medium text-justify leading-[1.3] tracking-[0.66px]";

const getSecureRandom = () => {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return a[0] / 0xffffffff;
};
const yarrowStalkCast = () =>
  (getSecureRandom() < 0.75 ? 3 : 2) + (getSecureRandom() < 0.5 ? 3 : 2) + (getSecureRandom() < 0.5 ? 3 : 2);

function HexRow({ symbol, top, title, bottom, c, ghost = false }: { symbol: string; top: string; title: string; bottom: string; c: ThemeColors; ghost?: boolean }) {
  return (
    <div className="flex items-stretch w-full">
      <div
        className="flex items-center shrink-0 font-['Silkscreen',monospace]"
        style={{ fontSize: "100px", lineHeight: 1, width: "110px", paddingRight: "16px", color: ghost ? c.textSecondary : c.highlight }}
      >
        {symbol}
      </div>
      <div className="flex flex-col justify-center min-w-0 font-['Silkscreen',monospace] leading-[1.25] tracking-[1.8px]" style={{ fontSize: "25px" }}>
        <div style={{ color: c.textSecondary }}>{top}</div>
        <div style={{ color: ghost ? c.textSecondary : c.text }}>{title}</div>
        <div style={{ color: c.textSecondary }}>{bottom}</div>
      </div>
    </div>
  );
}

function SectionRule({ label, c }: { label: string; c: ThemeColors }) {
  return (
    <div className="flex items-center gap-[8px] font-['Silkscreen',monospace]" style={{ fontSize: "20px", color: c.highlight }}>
      <span>{label}</span>
      <span className="flex-1 border-t-[6px] border-dashed" style={{ borderColor: c.highlight }} />
    </div>
  );
}

export default function DesktopScreen(p: DesktopScreenProps) {
  const { lines, changingLines, firstHex, secondHex, stage, question, questionHidden, themeColors: c, theme } = p;
  const castCount = lines.filter(Boolean).length;
  const done = castCount === 6 && !!firstHex && !!secondHex;

  // Changing-line digits flicker, as on mobile.
  const [flip, setFlip] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setFlip((f) => !f), 125);
    return () => clearInterval(id);
  }, []);

  const castLine = () => {
    if (castCount >= 6) return;
    const sum = yarrowStalkCast();
    const value = sum === 7 || sum === 9 ? 1 : 0;
    const changing = sum === 6 || sum === 9;
    const next = [...lines];
    next[castCount] = { value, changing };
    p.setLines(next);
    if (castCount + 1 === 6) {
      const all = next as Line[];
      const changingNums = all.map((l, i) => (l.changing ? i + 1 : 0)).filter(Boolean);
      const first = HEXAGRAMS[all.map((l) => l.value).join("")];
      const second = HEXAGRAMS[all.map((l) => (l.changing ? 1 - l.value : l.value)).join("")];
      p.onCastComplete(first, second, changingNums);
    }
  };

  // Reader text size, on top of browser zoom. Saved between visits.
  const [textScale, setTextScale] = useState(() => {
    const v = parseFloat(localStorage.getItem("desktopTextScale") ?? "");
    return v >= 0.7 && v <= 1.6 ? v : 1;
  });
  const changeTextScale = (d: number) =>
    setTextScale((v) => {
      const n = d === 0 ? 1 : Math.round(Math.min(1.6, Math.max(0.7, v + d)) * 10) / 10;
      localStorage.setItem("desktopTextScale", String(n));
      return n;
    });
  const primaryLabel = !done ? "CAST" : stage === "guide" ? "REDO" : "GUIDE";
  const primaryAction = () => (!done ? castLine() : stage === "guide" ? p.onRedo() : p.onGuide());
  useEnterKey(primaryAction);

  // Question line: shows the question; click to edit. With no question it stays an input.
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(question);
  useEffect(() => { if (!editing) setDraft(question); }, [question, editing]);
  const commit = () => {
    setEditing(false);
    const next = draft.trim();
    if (next !== question.trim()) p.setQuestion(next);
  };
  const showInput = editing || !question.trim();

  // Back to the top whenever the right column changes state.
  const rcol = useRef<HTMLDivElement>(null);
  useEffect(() => { if (rcol.current) rcol.current.scrollTop = 0; }, [stage]);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  };

  const changeText = changingLines.length ? changingLines.join(".") : done ? "stays" : castCount ? "?.?" : "?";
  const refCode = done
    ? changingLines.length ? `H${firstHex!.number}.${changingLines.join(".")}-H${secondHex!.number}` : `H${firstHex!.number}UC`
    : "H?.?-H?";
  const [copied, setCopied] = useState(false);
  const copyCode = () => {
    const done_ = () => { setCopied(true); setTimeout(() => setCopied(false), 1500); };
    (navigator.clipboard ? navigator.clipboard.writeText(refCode) : Promise.reject()).then(done_, () => {
      // Fallback for browsers without the async clipboard (same as mobile).
      const t = document.createElement("textarea");
      t.value = refCode; t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { if (document.execCommand("copy")) done_(); } finally { document.body.removeChild(t); }
    });
  };
  const binOf = (hex: Hexagram) => Object.entries(HEXAGRAMS).find(([, h]) => h.number === hex.number)?.[0] ?? "";

  const renderLine = (line: Line | null) => {
    if (!line)
      return (
        <div style={{ height: 20, boxSizing: "border-box", backgroundColor: theme === "dark" ? "transparent" : c.lineEmpty, border: theme === "dark" ? `5px dashed ${c.lineEmpty}` : undefined }} />
      );
    const color = line.changing ? c.lineChanging : c.lineNormal;
    if (line.value === 1) return <div style={{ height: 20, backgroundColor: color }} />;
    return (
      <div className="flex justify-between" style={{ height: 20 }}>
        <div className="w-[38.67%] h-full" style={{ backgroundColor: color }} />
        <div className="w-[38.67%] h-full" style={{ backgroundColor: color }} />
      </div>
    );
  };

  const questionBlock = showInput ? (
    <QuestionInput
      question={draft}
      setQuestion={setDraft}
      hidden={questionHidden}
      setHidden={p.setQuestionHidden}
      theme={theme}
      themeColors={c}
      width="100%"
      autoFocus={editing}
      placeholder="ASK AI: TYPE YOUR QUESTION HERE..."
      desktop={stage === "cast" ? "strong" : "soft"}
      onSubmit={commit}
    />
  ) : (
    <button
      type="button"
      onClick={() => setEditing(true)}
      aria-label="Edit question"
      className="w-full text-left font-['Silkscreen',monospace] leading-[1.25] tracking-[1.44px] break-words cursor-text focus:outline-2 focus:outline-offset-2"
      style={{ fontSize: "20px", minHeight: "44px", color: c.textSecondary }}
    >
      &gt; "{questionHidden ? maskQuestion(question.trim()) : question.trim()}"
    </button>
  );

  const h1 = firstHex ? HEXAGRAM_DATA[firstHex.number] : null;
  const h2 = secondHex ? HEXAGRAM_DATA[secondHex.number] : null;
  const hasChange = changingLines.length > 0;

  return (
    <div className="w-full flex items-center justify-center overflow-hidden" style={{ height: "100dvh", backgroundColor: c.bg }}>
      <div style={{ width: FRAME_W * p.scale, height: FRAME_H * p.scale, position: "relative" }}>
        <div
          className="absolute top-0 left-0"
          style={{ width: FRAME_W, height: FRAME_H, transform: `scale(${p.scale})`, transformOrigin: "top left", color: c.text }}
        >
          {/* Left column: casting */}
          <div className="absolute flex flex-col items-center" style={{ left: 45, top: 48, width: 390, height: 804 }}>
            <div className="flex flex-col items-center" style={{ gap: 44 }}>
              <div role="group" aria-label="Cast line values" className="grid font-['Silkscreen',monospace] leading-none" style={{ fontSize: 36, gridTemplateColumns: "repeat(6, 24px)", gap: 23 }}>
                {lines.map((l, i) => (
                  <div key={i} className="text-center" style={{ color: !l ? c.textInactive : l.changing ? c.highlightChanging : c.lineNormal }}>
                    {!l ? "?" : l.changing ? (flip ? l.value : 1 - l.value) : l.value}
                  </div>
                ))}
              </div>
              <div role="img" aria-label="Hexagram lines" className="flex flex-col-reverse" style={{ width: 256, gap: 27 }}>
                {lines.map((l, i) => <div key={i}>{renderLine(l)}</div>)}
              </div>
            </div>

            <div className="flex flex-col text-center font-['Silkscreen',monospace] leading-[1.25] tracking-[1.8px]" style={{ marginTop: 60, width: 340, gap: 22, fontSize: 25 }}>
              <div>
                <div style={{ color: c.textSecondary }}>{firstHex ? `#${pad(firstHex.number)}` : "1st"}</div>
                <div>{firstHex ? firstHex.name.toUpperCase() : "hexagram"}</div>
              </div>
              <div className="whitespace-nowrap leading-[1.5]" style={{ color: c.textSecondary }}>
                {">>> "}<span style={{ color: c.highlight }}>{changeText}</span>{" >>>"}
              </div>
              <div>
                <div style={{ color: c.textSecondary }}>{secondHex ? `#${pad(secondHex.number)}` : "2nd"}</div>
                <div>{secondHex ? secondHex.name.toUpperCase() : "hexagram"}</div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-end" style={{ marginTop: "auto", width: 256, gap: 26 }}>
              <PrimaryButton onClick={primaryAction} label={primaryLabel} themeColors={c} />
              <GhostButton onClick={p.onReset} label="(Reset)" themeColors={c} />
            </div>
          </div>

          {/* Divider */}
          <div aria-hidden="true" className="absolute" style={{ left: 480, top: 48, height: 804, borderLeft: `5px dashed ${c.lineEmpty}` }} />

          {/* Right column: how-to → reading → guide */}
          <style>{`
            .rcol-scroll { scrollbar-width: thin; scrollbar-color: var(--sb-thumb) transparent; }
            .rcol-scroll::-webkit-scrollbar { width: 10px; }
            .rcol-scroll::-webkit-scrollbar-track { background: transparent; }
            .rcol-scroll::-webkit-scrollbar-thumb { background: var(--sb-thumb); border-radius: 0; }
            .rcol-scroll::-webkit-scrollbar-thumb:hover { background: var(--sb-hover); }
            .rcol-scroll::-webkit-scrollbar-button { display: none; }
          `}</style>
          <div ref={rcol} className="rcol-scroll absolute overflow-y-auto overflow-x-hidden" style={{ left: 485, top: 48, width: 930, height: 796, ["--sb-thumb" as string]: c.lineEmpty, ["--sb-hover" as string]: c.textSecondary }}>
            <div className="box-border flex flex-col mx-auto" style={{ maxWidth: 872 / (p.textZoom * textScale), padding: `0 ${56 / (p.textZoom * textScale)}px 44px`, gap: 30, zoom: p.textZoom * textScale }}>
              {questionBlock}

              {stage === "cast" && (
                <>
                  <HexRow symbol="䷀" top="#??" title="1st HExagram" bottom="??????" c={c} ghost />
                  <p className={BODY} style={{ fontSize: 24, color: c.textSecondary }}>
                    The I Ching is a 3,000-year-old oracle. Ask your question, then press CAST six times. It will form your first hexagram: where things stand now.
                  </p>
                  <p className={BODY} style={{ fontSize: 24, color: c.textSecondary }}>
                    <span className="font-['Silkscreen',monospace]">*LINE ?*</span> Each changing line gives you an advice to reflect on the step you are in.
                  </p>
                  <HexRow symbol="䷁" top="#??" title="2nd HExagram" bottom="??????" c={c} ghost />
                  <p className={BODY} style={{ fontSize: 24, color: c.textSecondary }}>
                    Changing lines transform into a new hexagram, and it tells you where things are heading.
                  </p>
                  <p className={BODY} style={{ fontSize: 24, color: c.textSecondary }}>
                    Press GUIDE for related manuscripts from the Curious Book of Changes & an AI-generated interpretation tailored to your question.
                  </p>
                </>
              )}

              {stage === "read" && h1 && h2 && (
                <>
                  <HexRow symbol={h1.symbol} top={`#${pad(firstHex!.number)}`} title={h1.name.toUpperCase()} bottom={binOf(firstHex!)} c={c} />
                  <p className={BODY} style={{ fontSize: 24 }}>"{h1.judgment}"</p>
                  {hasChange ? (
                    changingLines.map((n) => (
                      <p key={n} className={BODY} style={{ fontSize: 24 }}>
                        <span className="font-['Silkscreen',monospace]" style={{ color: c.highlight }}>*LINE {n}*</span>{" "}
                        "{h1.lines[n as keyof typeof h1.lines]}"
                      </p>
                    ))
                  ) : (
                    <p className={`${BODY} italic`} style={{ fontSize: 24 }}>No changing lines. Meditate on the main Hexagram text for guidance.</p>
                  )}
                  {hasChange && (
                    <>
                      <HexRow symbol={h2.symbol} top={`#${pad(secondHex!.number)}`} title={h2.name.toUpperCase()} bottom={binOf(secondHex!)} c={c} />
                      <p className={BODY} style={{ fontSize: 24 }}>"{h2.judgment}"</p>
                    </>
                  )}
                </>
              )}

              {stage === "guide" && h1 && h2 && (
                <>
                  {question.trim() && (
                    <AiReadingCard
                      bodySize={24}
                      question={question.trim()}
                      questionHidden={questionHidden}
                      firstHexNumber={firstHex!.number}
                      secondHexNumber={secondHex!.number}
                      changingLines={changingLines}
                      themeColors={c}
                    />
                  )}
                  <HexRow symbol={h1.symbol} top={`#${pad(firstHex!.number)}`} title={h1.name.toUpperCase()} bottom={binOf(firstHex!)} c={c} />
                  <p className={BODY} style={{ fontSize: 24 }}>"{h1.judgment}"</p>
                  {h1.advice && <p className={BODY} style={{ fontSize: 24, color: c.highlight }}>{h1.advice}</p>}
                  {hasChange ? (
                    changingLines.map((n) => (
                      <div key={n} className="flex flex-col" style={{ gap: 28 }}>
                        <SectionRule label={`LINE ${n}`} c={c} />
                        <p className={BODY} style={{ fontSize: 24 }}>"{h1.lines[n as keyof typeof h1.lines]}"</p>
                        {h1.lineAdvice?.[n as keyof typeof h1.lineAdvice] && (
                          <p className={BODY} style={{ fontSize: 24, color: c.highlight }}>{h1.lineAdvice[n as keyof typeof h1.lineAdvice]}</p>
                        )}
                      </div>
                    ))
                  ) : (
                    <>
                      <SectionRule label="UNCHANGING" c={c} />
                      <p className={`${BODY} italic`} style={{ fontSize: 24 }}>No changing lines. Meditate on the main Hexagram text while minding this advice:</p>
                      {h1.unchangingAdvice && <p className={BODY} style={{ fontSize: 24, color: c.highlight }}>{h1.unchangingAdvice}</p>}
                    </>
                  )}
                  {hasChange && (
                    <>
                      <HexRow symbol={h2.symbol} top={`#${pad(secondHex!.number)}`} title={h2.name.toUpperCase()} bottom={binOf(secondHex!)} c={c} />
                      <p className={BODY} style={{ fontSize: 24 }}>"{h2.judgment}"</p>
                      {h2.advice && <p className={BODY} style={{ fontSize: 24, color: c.highlight }}>{h2.advice}</p>}
                    </>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Reading code, centred under the right column */}
          {/* Reading code: click to copy, like on mobile. Only once cast. */}
          <button
            onClick={copyCode}
            disabled={!done}
            aria-label="Copy reference code"
            className="absolute flex items-center justify-center font-['Silkscreen',monospace] cursor-pointer disabled:cursor-default focus-visible:outline-2"
            style={{ left: 526, bottom: 31, width: 870, height: 17, fontSize: 20, letterSpacing: "1.44px", color: c.textSecondary }}
          >
            <span role="status" aria-live="polite">{copied ? "CODE COPIED ✓" : refCode}</span>
          </button>

      </div>
      {/* Text size, vertical: up larger, Aa reset, down smaller. Same effect as browser zoom, on the right column only. */}
      <div role="group" aria-label="Text size" className="fixed flex flex-col-reverse items-center" style={{ zIndex: 10, zoom: 1 / p.textZoom, right: 2, top: "50%", transform: "translateY(-50%)", gap: 6, color: c.themeToggle }}>
        <button
          onClick={() => changeTextScale(-0.1)}
          aria-label="Smaller text"
          disabled={textScale <= 0.7}
          className="flex items-center justify-center cursor-pointer opacity-70 disabled:opacity-25 disabled:cursor-default focus-visible:outline-2 focus-visible:opacity-100"
          style={{ width: 28, height: 44 }}
        >
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square"><path d="M5 9l7 7 7-7" /></svg>
        </button>
        <button
          onClick={() => changeTextScale(0)}
          aria-label="Reset text size"
          className="flex items-center justify-center cursor-pointer opacity-70 disabled:opacity-25 disabled:cursor-default focus-visible:outline-2 focus-visible:opacity-100"
          style={{ width: 44, height: 44 }}
        >
          <span className="font-['pixelify',monospace] leading-none" style={{ fontSize: 22, fontWeight: 700 }}>Aa</span>
        </button>
        <button
          onClick={() => changeTextScale(0.1)}
          aria-label="Larger text"
          disabled={textScale >= 1.6}
          className="flex items-center justify-center cursor-pointer opacity-70 disabled:opacity-25 disabled:cursor-default focus-visible:outline-2 focus-visible:opacity-100"
          style={{ width: 28, height: 44 }}
        >
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square"><path d="M5 15l7-7 7 7" /></svg>
        </button>
      </div>
      {/* Restart: back to the landing screen without a reload, so full screen is kept */}
      <button
        onClick={p.onRestart}
        aria-label="Restart app"
        className="fixed z-10 flex items-center justify-center cursor-pointer opacity-70 focus-visible:outline-2 focus-visible:opacity-100"
        style={{ zoom: 1 / p.textZoom, bottom: 0, right: 12, width: 28, height: 44, color: c.themeToggle }}
      >
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square">
          <path d="M20 12a8 8 0 1 1-2.34-5.66" />
          <path d="M20 3v5h-5" />
        </svg>
      </button>
      {/* Corner buttons, pinned to the browser window outside the scaled frame: theme top-right, full screen top-left, info bottom-left */}
      <div className="contents">
        <button
          onClick={() => p.setTheme(theme === "dark" ? "light" : "dark")}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          className="flex items-center justify-center cursor-pointer opacity-70 focus-visible:outline-2 focus-visible:opacity-100"
          style={{ position: "fixed", zIndex: 10, zoom: 1 / p.textZoom, top: 0, right: 12, width: 28, height: 44, color: c.themeToggle }}
        >
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square">
            {theme === "dark" ? (
              <><circle cx="12" cy="12" r="4.5" fill="currentColor" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" /></>
            ) : (
              <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="currentColor" />
            )}
          </svg>
        </button>
        <button
          onClick={p.onUserGuide}
          aria-label="User Guide"
          className="flex items-center justify-center cursor-pointer opacity-70 focus-visible:outline-2 focus-visible:opacity-100"
          style={{ position: "fixed", zIndex: 10, zoom: 1 / p.textZoom, bottom: 0, left: 12, width: 28, height: 44, color: c.themeToggle }}
        >
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square">
            <circle cx="12" cy="12" r="10.5" fill="currentColor" stroke="none" /><path d="M12 11v6M12 6.5v1.5" stroke={c.bg} />
          </svg>
        </button>
        <button
          onClick={toggleFullscreen}
          aria-label="Full screen"
          className="flex items-center justify-center cursor-pointer opacity-70 focus-visible:outline-2 focus-visible:opacity-100"
          style={{ position: "fixed", zIndex: 10, zoom: 1 / p.textZoom, top: 0, left: 12, width: 28, height: 44, color: c.themeToggle }}
        >
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square">
            <path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6" />
          </svg>
        </button>
      </div>
    </div>
    </div>
  );
}
