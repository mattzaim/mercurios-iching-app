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
      className="fixed bottom-8 left-4 font-['Silkscreen',sans-serif] text-[44px] md:text-[55px] lg:text-[66px] leading-[0.1] tracking-[5.94px] opacity-[0.22] cursor-pointer py-2"
      style={{ color: themeColors.themeToggle }}
    >
      {theme === "dark" ? "*" : "  ("}
    </button>
  );
}
