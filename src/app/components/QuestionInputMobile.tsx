import { type ThemeColors } from "../theme-config";

interface QuestionInputProps {
  question: string;
  setQuestion: (q: string) => void;
  hidden: boolean;
  setHidden: (h: boolean) => void;
  theme: "dark" | "light";
  themeColors: ThemeColors;
  width?: string;
  autoFocus?: boolean;
  onSubmit?: () => void; // called on Enter or when focus leaves the field
}

export const maskQuestion = (q: string) => "?".repeat(q.length);

export default function QuestionInput({ question, setQuestion, hidden, setHidden, theme, themeColors, width = "256px", autoFocus, onSubmit }: QuestionInputProps) {
  const border = theme === "dark" ? "rgba(255,255,255,0.35)" : themeColors.lineEmpty;
  const masked = hidden && question.length > 0;

  // While hidden, the field shows one "?" per letter; map edits back to the real text.
  // Typing is assumed to happen at the end of the field.
  const handleChange = (value: string) => {
    if (!hidden) return setQuestion(value);
    if (value.length > question.length) setQuestion(question + value.slice(question.length));
    else setQuestion(question.slice(0, value.length));
  };

  return (
    <div
      className="relative shrink-0"
      style={{ width }}
      onBlur={(e) => {
        if (onSubmit && !e.currentTarget.contains(e.relatedTarget as Node | null)) onSubmit();
      }}
    >
      <style>{`.question-input::placeholder{color:${themeColors.textSecondary}}`}</style>
      <input
        className="question-input w-full font-['Silkscreen',monospace] text-center bg-transparent outline-none focus:outline-2 focus:outline-offset-2"
        aria-label="Question"
        placeholder="Ask I Ching..."
        value={masked ? maskQuestion(question) : question}
        autoFocus={autoFocus}
        onChange={(e) => handleChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.nativeEvent.isComposing) {
            e.preventDefault();
            e.currentTarget.blur();
          }
        }}
        autoComplete="on"
        autoCorrect="on"
        spellCheck={true}        style={{
          minHeight: "44px",
          border: `2px dashed ${border}`,
          borderRadius: "9px",
          color: themeColors.text,
          fontSize: "20px",
          letterSpacing: "1.44px",
          padding: "6px 40px 6px 12px",
          boxSizing: "border-box",
          textOverflow: "ellipsis",
        }}
      />
      <button
        type="button"
        onPointerDown={(e) => e.preventDefault()}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => setHidden(!hidden)}
        aria-label={hidden ? "Show question" : "Hide question"}
        aria-pressed={hidden}
        className="absolute top-0 right-[2px] flex items-center justify-center cursor-pointer opacity-70 focus:outline-2 focus:opacity-100"
        style={{ width: "36px", height: "44px", color: themeColors.themeToggle }}
      >
        <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
          {hidden && <path d="M3 3l18 18" />}
        </svg>
      </button>
    </div>
  );
}
