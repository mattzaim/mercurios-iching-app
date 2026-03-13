import { type ThemeColors } from "../theme-config";

interface ButtonProps {
  onClick: () => void;
  label: string;
  themeColors: ThemeColors;
}

export function PrimaryButton({ onClick, label, themeColors }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="w-full rounded-[18px] font-['Press_Start_2P',monospace] tracking-[8.1px] leading-[0] flex items-center justify-center cursor-pointer pl-[8.1px] focus:outline-2 focus:outline-offset-2"
      style={{
        height: "62px",
        fontSize: "25px",
        backgroundColor: themeColors.buttonBg,
        color: themeColors.buttonText,
      }}
    >
      {label}
    </button>
  );
}

export function GhostButton({ onClick, label, themeColors }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="w-full text-center font-['Press_Start_2P',monospace] leading-[1] opacity-30 py-2 cursor-pointer focus:outline-2 focus:outline-offset-2"
      style={{
        fontSize: "25px",
        color: themeColors.resetText,
        letterSpacing: "6.48px",
        textIndent: "6.48px",
      }}
    >
      {label}
    </button>
  );
}
