import React, { useEffect, useState } from "react";
import { THEME_COLORS, type ThemeColors } from "../theme-config";
import ThemeToggle from "./ThemeToggle";
import Footer from "./Footer";

interface ReadingLayoutProps {
  theme: "dark" | "light";
  setTheme: (theme: "dark" | "light") => void;
  themeColors: ThemeColors;
  referenceCode: string;
  gap?: string;
  /** Enlarges the content (not the fixed corner controls). */
  contentZoom?: number;
  onUserGuide?: () => void;
  children: React.ReactNode;
}

export default function ReadingLayout({
  theme,
  setTheme,
  themeColors,
  referenceCode,
  gap = "gap-[36px]",
  contentZoom = 1,
  onUserGuide,
  children,
}: ReadingLayoutProps) {
  const [showCopied, setShowCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCopy = () => {
    const textarea = document.createElement("textarea");
    textarea.value = referenceCode;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 1500);
    } catch (err) {
      console.error("Failed to copy text:", err);
    }
    document.body.removeChild(textarea);
  };

  return (
    <>
      <div
        className="min-h-dvh flex items-stretch justify-center overflow-y-auto overflow-x-hidden"
        style={{
          backgroundColor: themeColors.bg,
          paddingLeft: "max(1rem, env(safe-area-inset-left))",
          paddingRight: "max(1rem, env(safe-area-inset-right))",
          paddingTop: "max(2.5rem, env(safe-area-inset-top))",
          paddingBottom: "max(1rem, env(safe-area-inset-bottom))",
        }}
      >
        <div
          className={`w-[90vw] md:w-[70vw] lg:w-[50vw] flex flex-col items-center pb-[33px] pt-[45px] relative ${contentZoom > 1 ? "px-1" : "px-4"} min-h-full min-w-0 max-w-full`}
        >
          {/* Reference code — fixed top center */}
          <button
            onClick={handleCopy}
            aria-label="Copy reference code"
            className="fixed z-10 font-['Silkscreen',monospace] leading-[1.25] left-1/2 not-italic text-[20px] text-center top-[env(safe-area-inset-top)] pt-2 pb-3 tracking-[1.44px] -translate-x-1/2 w-[min(256px,90vw)] cursor-pointer focus:outline-2 focus:outline-offset-2"
            style={{ color: themeColors.textSecondary }}
          >
            <span role="status" aria-live="polite" style={{ backgroundColor: themeColors.bg, padding: '4px 4px', borderRadius: '9px' }}>
              {showCopied ? "CODE COPIED ✓" : referenceCode}
            </span>
          </button>

          <div className={`w-full flex-1 flex flex-col ${gap} items-center min-w-0`} style={{ zoom: contentZoom }}>
            {children}
          </div>
        </div>
      </div>

      <Footer themeColors={themeColors} />
      <ThemeToggle theme={theme} setTheme={setTheme} themeColors={themeColors} />
      {onUserGuide && (
        <button
          onClick={onUserGuide}
          aria-label="User guide"
          className="fixed bottom-8 right-4 font-['pixelify',monospace] leading-[0.1] tracking-[5.94px] opacity-[0.7] py-2 cursor-pointer focus:outline-2 focus:outline-offset-4 focus:opacity-100"
          style={{ color: THEME_COLORS[theme].themeToggle, fontSize: 'clamp(30px, 5vmin, 60px)', fontWeight: '700'}}
        >
          i
        </button>
      )}
    </>
  );
}

