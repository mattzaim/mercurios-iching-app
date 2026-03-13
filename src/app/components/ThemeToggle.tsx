import { type ThemeColors } from "../theme-config";

interface ThemeToggleProps {
  theme: "dark" | "light";
  setTheme: (theme: "dark" | "light") => void;
  themeColors: ThemeColors;
}

export default function ThemeToggle({ theme, setTheme, themeColors }: ThemeToggleProps) {
  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className="fixed bottom-8 left-4 font-['Silkscreen',monospace] leading-[0.1] tracking-[5.94px] opacity-[0.7] cursor-pointer py-2 focus:outline-2 focus:outline-offset-4 focus:opacity-100"
      style={{ color: themeColors.themeToggle, fontSize: 'clamp(36px, 5vmin, 66px)' }}
    >
      {theme === "dark" ? "*" : "  ("}
    </button>
  );
}
