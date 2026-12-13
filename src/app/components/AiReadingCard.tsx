import { useEffect, useRef, useState } from "react";
import { type ThemeColors } from "../theme-config";

interface AiReadingCardProps {
  question: string;
  questionHidden?: boolean;
  firstHexNumber: number;
  secondHexNumber: number;
  changingLines: number[];
  themeColors: ThemeColors;
  bodySize?: number;
}

type State =
  | { status: "loading" }
  | { status: "done"; text: string }
  | { status: "error"; message: string };

const pad = (n: number) => n.toString().padStart(2, "0");

// Readings shared across mounts: switching between the desktop and mobile layouts remounts this
// card, and must not ask the AI again. Requests are not aborted, so a reading in flight is reused.
const readings = new Map<string, Promise<string>>();
const settled = new WeakMap<Promise<string>, string>();

/** Forget readings when a new cast starts, so the same cast again gets a fresh reading. */
export const clearReadings = () => readings.clear();

function fetchReading(question: string, isPrivate: boolean, firstHex: number, secondHex: number, changingLines: number[]): Promise<string> {
  const p = fetch("/api/reading", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, private: isPrivate, firstHex, secondHex, changingLines }),
  }).then(async (res) => {
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.reading) throw new Error(data.error || "The oracle is silent");
    return data.reading as string;
  });
  p.then((text) => settled.set(p, text), () => {});
  return p;
}

export default function AiReadingCard({ question, questionHidden = false, firstHexNumber, secondHexNumber, changingLines, themeColors, bodySize = 18 }: AiReadingCardProps) {
  const [state, setState] = useState<State>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
  const linesKey = changingLines.join(".");
  // Read at fetch time: toggling privacy alone does not ask the AI again.
  const hiddenRef = useRef(questionHidden);
  hiddenRef.current = questionHidden;

  useEffect(() => {
    let active = true;
    const key = JSON.stringify([question, firstHexNumber, secondHexNumber, linesKey]);
    if (attempt > 0) readings.delete(key); // "try again" asks for a new reading
    let request = readings.get(key);
    if (!request) {
      request = fetchReading(question, hiddenRef.current, firstHexNumber, secondHexNumber, changingLines);
      readings.set(key, request);
      request.catch(() => readings.delete(key)); // failures are not kept
    }
    const cached = settled.get(request);
    setState(cached !== undefined ? { status: "done", text: cached } : { status: "loading" });
    request
      .then((text) => { if (active) setState({ status: "done", text }); })
      .catch((e) => { if (active) setState({ status: "error", message: e instanceof Error ? e.message : "The oracle is silent" }); });
    return () => { active = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question, firstHexNumber, secondHexNumber, linesKey, attempt]);

  const label = "font-['Silkscreen',monospace]";
  const hexes = changingLines.length > 0 ? `#${pad(firstHexNumber)} → #${pad(secondHexNumber)}` : `#${pad(firstHexNumber)}`;

  return (
    <section
      aria-label="Curious reading"
      aria-busy={state.status === "loading"}
      className="w-full box-border flex flex-col"
      style={{ border: `3px solid ${themeColors.text}`, borderRadius: "18px", padding: "20px", gap: "14px" }}
    >
      <style>{`@keyframes ai-blink{50%{opacity:0}}.ai-cursor{animation:ai-blink 1s steps(1) infinite}@media (prefers-reduced-motion: reduce){.ai-cursor{animation:none}}`}</style>
      <div className={`${label} flex justify-between`} style={{ fontSize: "13px", letterSpacing: "1.5px", color: themeColors.highlight }}>
        <span>✱ CURIOUS READING</span>
        <span>{hexes}</span>
      </div>

      <p
        role="status"
        aria-live="polite"
        className="m-0 font-['AncientComputerCode',monospace] font-medium text-justify leading-[1.5]"
        style={{ fontSize: `${bodySize}px`, color: themeColors.text }}
      >
        {state.status === "loading" && <span className="ai-cursor" aria-label="Reading the cast">▌</span>}
        {state.status === "done" && state.text}
        {state.status === "error" && (
          <>
            <span style={{ color: themeColors.textSecondary }}>{state.message}. </span>
            <button
              type="button"
              onClick={() => setAttempt((a) => a + 1)}
              className={`${label} cursor-pointer underline focus:outline-2 focus:outline-offset-2`}
              style={{ color: themeColors.highlight, minHeight: "44px" }}
            >
              (Retry)
            </button>
          </>
        )}
      </p>

      <div className={label} style={{ fontSize: "11px", letterSpacing: "1px", color: themeColors.text }}>
        AI READING BASED ON CURIOUS BOOK OF CHANGES
      </div>
    </section>
  );
}
