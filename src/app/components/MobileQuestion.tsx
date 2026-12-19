import { useEffect, useState } from "react";
import { type ThemeColors } from "../theme-config";
import QuestionInput, { maskQuestion } from "./QuestionInput";

interface MobileQuestionProps {
  question: string;
  setQuestion: (q: string) => void;
  hidden: boolean;
  setHidden: (h: boolean) => void;
  theme: "dark" | "light";
  themeColors: ThemeColors;
}

// The question on the mobile reading and guide screens, as on desktop: an input while there is
// no question, otherwise the question as text that turns back into the input when tapped.
export default function MobileQuestion({ question, setQuestion, hidden, setHidden, theme, themeColors }: MobileQuestionProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(question);
  useEffect(() => { if (!editing) setDraft(question); }, [question, editing]);
  const commit = () => {
    setEditing(false);
    const next = draft.trim();
    if (next !== question.trim()) setQuestion(next);
  };

  // No question: render nothing, so the screen keeps its original layout.
  if (!question.trim() && !editing) return null;
  if (editing) {
    return (
      <div className="w-full -mt-[16px]">
        <QuestionInput
          question={draft}
          setQuestion={(q) => { setDraft(q); if (!editing) setEditing(true); }}
          hidden={hidden}
          setHidden={setHidden}
          theme={theme}
          themeColors={themeColors}
          width="100%"
          autoFocus={editing}
          onSubmit={commit}
        />
      </div>
    );
  }
  // A paragraph, not a <button>: mobile Safari does not wrap long text inside buttons,
  // which widened the page and made the browser zoom out.
  return (
    <p
      role="button"
      tabIndex={0}
      onClick={() => setEditing(true)}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setEditing(true); } }}
      aria-label="Edit question"
      className="w-full min-w-0 font-['Silkscreen',monospace] font-medium text-justify tracking-[1.44px] leading-[1.25] -mt-[16px] break-words [overflow-wrap:anywhere] cursor-pointer focus:outline-2 focus:outline-offset-2"
      style={{ color: themeColors.text, fontSize: "calc(20px * var(--rt, 1))" }}
    >
      &gt; "{hidden ? maskQuestion(question) : question.trim()}"
    </p>
  );
}
