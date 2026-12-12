import { useEffect, useRef } from "react";

// Press Enter anywhere on the page to run the screen's main action.
// Skipped when focus is on a control (input, button, link…), which handles Enter itself.
export default function useEnterKey(action: () => void) {
  const ref = useRef(action);
  ref.current = action;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter" || e.repeat || e.isComposing || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const t = e.target as HTMLElement | null;
      if (t && t.closest("input, textarea, select, button, a, [contenteditable]")) return;
      e.preventDefault();
      ref.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}
