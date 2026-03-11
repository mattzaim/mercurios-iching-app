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
      className="w-full rounded-[18px] font-['Press_Start_2P',sans-serif] tracking-[8.1px] leading-[0] flex items-center justify-center cursor-pointer pl-[8.1px]"
      style={{
        height: "62px",
        fontSize: "30px",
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
      className="w-full text-center font-['Press_Start_2P',sans-serif] tracking-[6.48px] leading-[1] opacity-30 py-2 cursor-pointer pl-[6.48px]"
      style={{
        fontSize: "25px",
        color: themeColors.resetText,
      }}
    >
      {label}
    </button>
  );
}
