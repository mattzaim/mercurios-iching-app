import { type ThemeColors } from "../theme-config";

interface FooterProps {
  themeColors: ThemeColors;
}

export default function Footer({ themeColors }: FooterProps) {
  return (
    <footer
      className="w-full text-center font-['AncientComputerCode','Pixelify_Sans',monospace] text-[14px] opacity-40 mt-4 pb-2"
      style={{ color: themeColors.text }}
    >
      mercurio's © {new Date().getFullYear()}
    </footer>
  );
}
