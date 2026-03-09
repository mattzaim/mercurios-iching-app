import React, { useState, useEffect } from "react";
import ReadingScreen from "./components/ReadingScreen";
import GuideScreen from "./components/GuideScreen";
import LandingScreen from "./components/LandingScreen";
import { HEXAGRAMS, type Hexagram } from "./hexagram-data";
import { THEME_COLORS } from "./theme-config";

// Type definitions
interface Line {
  value: number;
  changing: boolean;
}

function App() {
  const [currentScreen, setCurrentScreen] = useState<
    "landing" | "casting" | "reading" | "guide"
  >("landing");
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    // Initialize theme based on system preference
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-color-scheme: dark)")
        .matches
        ? "dark"
        : "light";
    }
    return "light";
  });
  const [lines, setLines] = useState<(Line | null)[]>([
    null,
    null,
    null,
    null,
    null,
    null,
  ]);
  const [changingLines, setChangingLines] = useState<number[]>(
    [],
  );
  const [castCount, setCastCount] = useState<number>(0);
  const [firstHex, setFirstHex] = useState<Hexagram | null>(
    null,
  );
  const [secondHex, setSecondHex] = useState<Hexagram | null>(
    null,
  );
  const [flipState, setFlipState] = useState<boolean>(false);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const DESIGN_W = 340, DESIGN_H = 890;
    const update = () => {
      const s = Math.min(window.innerWidth / DESIGN_W, window.innerHeight / DESIGN_H);
      setScale(s);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // Set viewport meta tag for iOS Safari safe-area support
  useEffect(() => {
    // Check if viewport meta tag exists
    let viewportMeta = document.querySelector('meta[name="viewport"]');
    
    if (!viewportMeta) {
      // Create if it doesn't exist
      viewportMeta = document.createElement('meta');
      viewportMeta.setAttribute('name', 'viewport');
      document.head.appendChild(viewportMeta);
    }
    
    // Set the content to include viewport-fit=cover for safe-area support
    viewportMeta.setAttribute('content', 'width=device-width, initial-scale=1, viewport-fit=cover');
  }, []);

  // Load Google Fonts for Safari 18 compatibility
  useEffect(() => {
    // Check if fonts are already loaded
    if (document.querySelector('link[data-font-loader="google-fonts"]')) {
      return;
    }

    // Add preconnect for faster font loading (must be added FIRST)
    const preconnect1 = document.createElement('link');
    preconnect1.rel = 'preconnect';
    preconnect1.href = 'https://fonts.googleapis.com';
    document.head.insertBefore(preconnect1, document.head.firstChild);

    const preconnect2 = document.createElement('link');
    preconnect2.rel = 'preconnect';
    preconnect2.href = 'https://fonts.gstatic.com';
    preconnect2.crossOrigin = 'anonymous';
    document.head.insertBefore(preconnect2, document.head.firstChild);

    // Add font stylesheet with proper attributes for Safari 18
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Silkscreen:wght@400;700&family=Pixelify+Sans:wght@400;700&display=swap';
    fontLink.setAttribute('data-font-loader', 'google-fonts');
    fontLink.setAttribute('crossorigin', 'anonymous');
    
    // Insert at the beginning of head for Safari 18
    document.head.insertBefore(fontLink, document.head.firstChild);

    // Use Font Loading API to ensure fonts are loaded (Safari 18 support)
    if ('fonts' in document) {
      Promise.all([
        document.fonts.load('16px "Press Start 2P"'),
        document.fonts.load('16px "Silkscreen"'),
        document.fonts.load('700 16px "Silkscreen"'),
        document.fonts.load('16px "Pixelify Sans"'),
        document.fonts.load('700 16px "Pixelify Sans"'),
      ]).then(() => {
        console.log('All fonts loaded successfully');
      }).catch((err) => {
        console.warn('Font loading warning:', err);
      });
    }
  }, []);

  // Reset scroll position whenever screen changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentScreen]);

  // Sync theme with system preference
  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      const mediaQuery = window.matchMedia(
        "(prefers-color-scheme: dark)",
      );

      const handleChange = (e: MediaQueryListEvent) => {
        setTheme(e.matches ? "dark" : "light");
      };

      // Modern browsers
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener("change", handleChange);
        return () =>
          mediaQuery.removeEventListener(
            "change",
            handleChange,
          );
      } else {
        // Fallback for older browsers
        mediaQuery.addListener(handleChange);
        return () => mediaQuery.removeListener(handleChange);
      }
    }
  }, []);

  // Apply background color to document body
  useEffect(() => {
    document.body.style.backgroundColor =
      THEME_COLORS[theme].bg;
    return () => {
      document.body.style.backgroundColor = "";
    };
  }, [theme]);

  // Toggle flip state every 125ms for changing lines animation
  useEffect(() => {
    const interval = setInterval(() => {
      setFlipState((prev) => !prev);
    }, 125);
    return () => clearInterval(interval);
  }, []);

  // Cryptographically secure random number generator
  const getSecureRandom = (): number => {
    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    return array[0] / 0xFFFFFFFF; // Convert to 0-1 range
  };

  const yarrowStalkCast = (): number => {
    // Simulate the yarrow stalk method with crypto random
    // Three divisions of stalks determine one line
    const division1 = () => {
      // First division: 49 stalks split randomly
      // Results in 5 (3/4 chance) or 9 (1/4 chance)
      // 5 gets value 3, 9 gets value 2
      return getSecureRandom() < 0.75 ? 3 : 2;
    };

    const division2and3 = () => {
      // Second and third divisions: equal probability
      // Results in 4 or 8, each 50% chance
      // 4 gets value 3, 8 gets value 2
      return getSecureRandom() < 0.5 ? 3 : 2;
    };

    const sum = division1() + division2and3() + division2and3();
    return sum;
  };

  const castLine = () => {
    if (castCount >= 6) return;

    const sum = yarrowStalkCast();

    let lineValue: number, isChanging: boolean;
    if (sum === 6) {
      lineValue = 0;
      isChanging = true;
    } else if (sum === 7) {
      lineValue = 1;
      isChanging = false;
    } else if (sum === 8) {
      lineValue = 0;
      isChanging = false;
    } else {
      // sum === 9
      lineValue = 1;
      isChanging = true;
    }

    const newLines = [...lines];
    newLines[castCount] = {
      value: lineValue,
      changing: isChanging,
    };

    // Keep simple: castCount 0 → line 1 (bottom), castCount 5 → line 6 (top)
    const lineNumber = castCount + 1;
    const newChangingLines = isChanging
      ? [...changingLines, lineNumber]
      : changingLines;

    const newCastCount = castCount + 1;

    setLines(newLines);
    setChangingLines(newChangingLines);
    setCastCount(newCastCount);

    // If this is the 6th cast, calculate hexagrams
    if (newCastCount === 6) {
      // Build string from index 0 to 5 (bottom to top for traditional I Ching)
      const hexString = newLines
        .map((l) => l?.value ?? 0)
        .join("");
      const first = HEXAGRAMS[hexString];

      // Calculate second hexagram by flipping changing lines
      const transformedLines = newLines.map((l, i) =>
        l && newChangingLines.includes(i + 1)
          ? l.value === 1
            ? 0
            : 1
          : (l?.value ?? 0),
      );
      const transformedString = transformedLines.join("");
      const second = HEXAGRAMS[transformedString];

      setFirstHex(first);
      setSecondHex(second);
    }
  };

  const reset = () => {
    setLines([null, null, null, null, null, null]);
    setChangingLines([]);
    setCastCount(0);
    setFirstHex(null);
    setSecondHex(null);
    setCurrentScreen("casting");
  };

  const renderLine = (index: number) => {
    const line = lines[index];
    const lineHeight = '20px';
    
    if (!line) {
      return (
        <div
          className="w-full"
          style={{
            height: lineHeight,
            backgroundColor: THEME_COLORS[theme].lineEmpty,
          }}
        />
      );
    }

    const color = line.changing
      ? THEME_COLORS[theme].lineChanging
      : THEME_COLORS[theme].lineNormal;

    if (line.value === 1) {
      // SOLID line (yang) - can be white/black or teal
      return (
        <div
          className="w-full"
          style={{ 
            height: lineHeight,
            backgroundColor: color 
          }}
        />
      );
    }

    // BROKEN line (yin) - can be white/black or teal
    return (
      <div 
        className="flex justify-center w-full"
        style={{ height: lineHeight }}
      >
        <div
          className="w-[38.67%] h-full"
          style={{ backgroundColor: color }}
        />
        <div className="flex-1" />
        <div
          className="w-[38.67%] h-full"
          style={{ backgroundColor: color }}
        />
      </div>
    );
  };

  const getChangingText = (): string => {
    if (changingLines.length === 0 && castCount === 6)
      return "stays";
    if (changingLines.length === 0) return "?";

    // Build the display progressively
    const display: string[] = [];
    for (let i = 1; i <= 6; i++) {
      if (changingLines.includes(i)) {
        display.push(i.toString());
      } else if (i <= castCount) {
        // Line has been cast but is not changing
        continue;
      } else {
        // Line hasn't been cast yet
        display.push("?");
      }
    }

    // If only question marks remain, show ?.?
    if (display.every((d) => d === "?")) {
      return "?.?";
    }

    // Filter out question marks and join
    const filtered = display.filter((d) => d !== "?");
    return filtered.length > 0 ? filtered.join(".") : "?.?";
  };

  // Calculate binary strings for hexagrams
  const getHexBinary = (hex: Hexagram | null): string => {
    if (!hex) return "";
    const entry = Object.entries(HEXAGRAMS).find(
      ([_, h]) => h.number === hex.number,
    );
    return entry ? entry[0] : "";
  };

  // Show Screen 4 if guide mode
  if (currentScreen === "guide" && firstHex && secondHex) {
    return (
      <GuideScreen
        firstHexNumber={firstHex.number}
        secondHexNumber={secondHex.number}
        changingLines={changingLines}
        firstHexBinary={getHexBinary(firstHex)}
        secondHexBinary={getHexBinary(secondHex)}
        onRedo={reset}
        theme={theme}
        setTheme={setTheme}
        themeColors={THEME_COLORS[theme]}
      />
    );
  }

  // Show Screen 3 if reading mode and hexagrams are ready
  if (currentScreen === "reading" && firstHex && secondHex) {
    return (
      <ReadingScreen
        firstHexNumber={firstHex.number}
        secondHexNumber={secondHex.number}
        changingLines={changingLines}
        firstHexBinary={getHexBinary(firstHex)}
        secondHexBinary={getHexBinary(secondHex)}
        onRedo={reset}
        onGuide={() => setCurrentScreen("guide")}
        theme={theme}
        setTheme={setTheme}
        themeColors={THEME_COLORS[theme]}
      />
    );
  }

  // Show Landing Screen if in landing mode
  if (currentScreen === "landing") {
    return (
      <LandingScreen
        onStart={() => setCurrentScreen("casting")}
      />
    );
  }

  return (
    <>
    <div
      className="h-dvh w-full flex flex-col items-center justify-center"
      style={{ backgroundColor: THEME_COLORS[theme].bg }}
    >
      {/* === LAYOUT GROUP === */}
      <div
          className="flex flex-col items-center origin-center"
          style={{
            gap: '48px',
            zoom: scale,
          }}
        >
        {/* === SEC1: comp1 + comp2 === */}
        <div className="flex flex-col items-center" style={{ gap: '44px' }}>
          {/* === COMPONENT 1: Numbers Display === */}
          <div
            className="grid font-['Silkscreen',sans-serif] leading-none tracking-[0]"
            style={{ fontSize: '36px', gridTemplateColumns: 'repeat(6, 24px)', gap: '23px' }}
          >
            {lines.map((line, i) => {
              if (line === null) {
                return (
                  <div
                    key={i}
                    className="text-center"
                    style={{ color: THEME_COLORS[theme].textInactive }}
                  >
                    ?
                  </div>
                );
              }

              // For changing lines, alternate between original and transformed value
              const displayValue = line.changing
                ? flipState
                  ? line.value.toString()
                  : line.value === 1
                    ? "0"
                    : "1"
                : line.value.toString();

              return (
                <div
                  key={i}
                  className="text-center"
                  style={{
                    color: line.changing
                      ? THEME_COLORS[theme].highlightChanging
                      : THEME_COLORS[theme].lineNormal,
                  }}
                >
                  {displayValue}
                </div>
              );
            })}
          </div>

          {/* === COMPONENT 2: Hexagram Lines === */}
          <div
            className="flex flex-col-reverse"
            style={{ width: '256px', gap: '27px' }}
          >
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i}>{renderLine(i)}</div>
            ))}
          </div>
        </div>

        {/* === SEC2: comp3 (1st hex) + comp4 (changing) + comp5 (2nd hex) === */}
        <div
          className="shrink-0 flex flex-col items-center justify-center w-[340px]"
          style={{ gap: '20px' }}
        >
          {/* === COMPONENT 3: First Hexagram === */}
          <div
            className="text-center font-['Silkscreen',sans-serif] tracking-[1.8px] leading-[1.25] w-full pl-[1.8px]"
            style={{ fontSize: '30px' }}
          >
            <div style={{ color: THEME_COLORS[theme].textSecondary }}>
              {firstHex
                ? `#${firstHex.number.toString().padStart(2, "0")}`
                : "1st"}
            </div>
            <div style={{ color: THEME_COLORS[theme].text }}>
              {firstHex ? firstHex.name.toUpperCase() : "hexagram"}
            </div>
          </div>

          {/* === COMPONENT 4: Changing Lines === */}
          <div
            className="text-center font-['Silkscreen',sans-serif] tracking-[1.8px] leading-[1.5] w-full pl-[1.8px]"
            style={{ fontSize: '30px' }}
          >
            <div className="text-nowrap" style={{ color: THEME_COLORS[theme].textSecondary }}>
              {">>> " + getChangingText() + " >>>"}
            </div>
          </div>

          {/* === COMPONENT 5: Second Hexagram === */}
          <div
            className="text-center font-['Silkscreen',sans-serif] tracking-[1.8px] leading-[1.25] w-full pl-[1.8px]"
            style={{ fontSize: '30px' }}
          >
            <div style={{ color: THEME_COLORS[theme].textSecondary }}>
              {secondHex
                ? `#${secondHex.number.toString().padStart(2, "0")}`
                : "2nd"}
            </div>
            <div style={{ color: THEME_COLORS[theme].text }}>
              {secondHex ? secondHex.name.toUpperCase() : "hexagram"}
            </div>
          </div>
        </div>

        {/* === SEC3: comp6 (CAST/READ) + comp7 (Reset) + comp8 (Theme) === */}
        <div
          className="shrink-0 flex flex-col items-center justify-between"
          style={{ width: '256px', height: '160px' }}
        >
          {/* === COMPONENT 6: CAST / READ Button === */}
          <div className="flex-1 flex items-center w-full">
          <button
            onClick={() => {
              if (castCount >= 6) {
                setCurrentScreen("reading");
              } else {
                castLine();
              }
            }}
            className="w-full rounded-[18px] font-['Press_Start_2P',sans-serif] tracking-[8.1px] leading-[0] flex items-center justify-center cursor-pointer pl-[8.1px]"
            style={{
              height: '62px',
              fontSize: '30px',
              backgroundColor: THEME_COLORS[theme].buttonBg,
              color: THEME_COLORS[theme].buttonText,
            }}
          >
            {castCount >= 6 ? "READ" : "CAST"}
          </button>
          </div>

          {/* === COMPONENT 7: Reset Button === */}
          <button
            onClick={reset}
            className="w-full text-center font-['Press_Start_2P',sans-serif] tracking-[6.48px] leading-[1] opacity-30 py-2 cursor-pointer pl-[6.48px]"
            style={{
              fontSize: '24px',
              color: THEME_COLORS[theme].resetText,
            }}
          >
            (Reset)
          </button>

        </div>
        </div>
    </div>

      {/* === COMPONENT 8: Theme Toggle === */}
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="fixed bottom-8 right-4 font-['Silkscreen',sans-serif] leading-[0.1] tracking-[5.94px] opacity-[0.22] cursor-pointer py-2"
        style={{
          fontSize: `${36 * scale}px`,
          color: THEME_COLORS[theme].themeToggle,
        }}
      >
        {theme === "dark" ? "*" : "( "}
      </button>
    </>
  );
}

export default App;