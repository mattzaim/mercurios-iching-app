import React, { useState, useEffect, useRef } from "react";
import ReadingScreen from "./components/ReadingScreen";
import GuideScreen from "./components/GuideScreen";
import LandingScreen from "./components/LandingScreen";
import CastingScreen from "./components/CastingScreen";
import { HEXAGRAMS, type Hexagram } from "./hexagram-data";
import { THEME_COLORS } from "./theme-config";
import Footer from "./components/Footer";
import TipScreen from "./components/TipScreen";
import ThanksScreen from "./components/ThanksScreen";
import UserGuideScreen from "./components/UserGuideScreen";
import { clearReadings } from "./components/AiReadingCard";
import DesktopScreen, { FRAME_W, FRAME_H, type Line } from "./components/DesktopScreen";

// Wide landscape windows get the two-column desktop layout.
// Mouse/trackpad + landscape window. Browser zoom changes innerWidth, so a pixel cutoff
// would flip to the mobile layout when zooming in; pointer type and orientation do not.
const isDesktopViewport = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  window.innerWidth > window.innerHeight &&
  // Phones and small tablets never get the desktop frame: screen size ignores browser zoom.
  Math.min(window.screen.width, window.screen.height) >= 700 &&
  Math.max(window.screen.width, window.screen.height) >= 1024;
// iPhone Safari with "Request Desktop Website" lays the page out ~980px wide and shrinks it,
// which makes everything look zoomed out. Phones/tablets are touch + coarse pointer, so force
// the layout viewport back to the real screen width.
const fixDesktopSiteMode = () => {
  const touch = navigator.maxTouchPoints > 0 && window.matchMedia("(pointer: coarse)").matches;
  const meta = document.querySelector('meta[name="viewport"]');
  if (!touch || !meta) return;
  const portrait = window.matchMedia("(orientation: portrait)").matches;
  const sw = Math.min(window.screen.width, window.screen.height);
  const sh = Math.max(window.screen.width, window.screen.height);
  const deviceW = portrait ? sw : sh;
  // Only act when the layout is much wider than the screen (desktop-site mode).
  if (window.innerWidth > deviceW * 1.25) {
    meta.setAttribute("content", `width=${deviceW}, initial-scale=1.0`);
  }
};
const EMPTY_LINES: (Line | null)[] = [null, null, null, null, null, null];

function App() {
  const [currentScreen, setCurrentScreen] = useState<
    "landing" | "casting" | "reading" | "guide" | "tip" | "thanks" | "userguide"
  >("landing");
  const userOverrodeTheme = useRef(false);
  const tipReturnScreen = useRef<"casting" | "guide">("casting");
  const userGuideReturnScreen = useRef<"casting" | "reading" | "guide">("casting");
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return "light";
  });
  const setThemeByUser = (t: "dark" | "light") => {
    userOverrodeTheme.current = true;
    setTheme(t);
  };

  const [firstHex, setFirstHex] = useState<Hexagram | null>(null);
  const [secondHex, setSecondHex] = useState<Hexagram | null>(null);
  const [changingLines, setChangingLines] = useState<number[]>([]);
  const [scale, setScale] = useState(1);
  const [desktop, setDesktop] = useState(isDesktopViewport);
  const [desktopScale, setDesktopScale] = useState(1);
  const [browserZoom, setBrowserZoom] = useState(1);
  const [lines, setLines] = useState<(Line | null)[]>(EMPTY_LINES);
  const [question, setQuestion] = useState("");
  const [questionHidden, setQuestionHidden] = useState(false);
  const [hasTipped, setHasTipped] = useState(() => localStorage.getItem("hasTipped") === "1");
  const redoCount = useRef(0);

  useEffect(() => {
    const DESIGN_W = 340, DESIGN_H = 890;
    let lastDpr = 0;
    const update = () => {
      fixDesktopSiteMode();
      const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
      const h = window.visualViewport ? window.visualViewport.height : window.innerHeight;
      const w = window.visualViewport ? window.visualViewport.width : window.innerWidth;
      const s = Math.min(w / DESIGN_W, h / DESIGN_H) * (isIOS ? 0.95 : 1);
      setScale(s);
      setDesktop(isDesktopViewport());
      setDesktopScale(Math.min(window.innerWidth / FRAME_W, window.innerHeight / FRAME_H));
      // Resizing must not change the text size, only browser zoom may. Zoom changes
      // devicePixelRatio, resizing doesn't (except Safari, where it never changes).
      const isSafari = /^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent);
      if (isSafari || window.devicePixelRatio !== lastDpr) {
        lastDpr = window.devicePixelRatio;
        // outerWidth is not affected by zoom, innerWidth is. Snap to 5% steps.
        const z = Math.round((window.outerWidth / window.innerWidth) * 20) / 20;
        // A docked side panel or an embedded frame also narrows innerWidth; that isn't zoom.
        const isZoom = window.self === window.top && window.innerHeight * z <= window.outerHeight * 1.03;
        setBrowserZoom(isZoom ? Math.min(3, Math.max(0.5, z)) : 1);
      }
    };
    update();
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', () => setTimeout(update, 100));
    return () => { window.removeEventListener('resize', update); window.removeEventListener('orientationchange', update); };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentScreen]);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const handleChange = (e: MediaQueryListEvent) => {
        if (!userOverrodeTheme.current) setTheme(e.matches ? "dark" : "light");
      };
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
      } else {
        mediaQuery.addListener(handleChange);
        return () => mediaQuery.removeListener(handleChange);
      }
    }
  }, []);

  useEffect(() => {
    const bg = (currentScreen === "tip" || currentScreen === "thanks") ? THEME_COLORS["dark"].bg : THEME_COLORS[theme].bg;
    document.body.style.backgroundColor = bg;
    document.documentElement.style.backgroundColor = bg;
  }, [theme, currentScreen]);

  const getHexBinary = (hex: Hexagram | null): string => {
    if (!hex) return "";
    const entry = Object.entries(HEXAGRAMS).find(([_, h]) => h.number === hex.number);
    return entry ? entry[0] : "";
  };

  const handleReading = (first: Hexagram, second: Hexagram, lines: number[]) => {
    setFirstHex(first);
    setSecondHex(second);
    setChangingLines(lines);
    setCurrentScreen("reading");
  };

  const reset = () => {
    clearReadings();
    setFirstHex(null);
    setSecondHex(null);
    setChangingLines([]);
    setLines(EMPTY_LINES);
    setQuestion("");
    setQuestionHidden(false);
    tipReturnScreen.current = "casting";
    redoCount.current += 1;
    const showTip = !hasTipped && redoCount.current >= 3;
    setCurrentScreen(showTip ? "tip" : "casting");
  };

  const restart = () => {
    clearReadings();
    setFirstHex(null);
    setSecondHex(null);
    setChangingLines([]);
    setLines(EMPTY_LINES);
    setQuestion("");
    setQuestionHidden(false);
    tipReturnScreen.current = "casting";
    redoCount.current = 0;
    setCurrentScreen("landing");
  };

  const resetFromGuide = () => {
    clearReadings();
    setFirstHex(null);
    setSecondHex(null);
    setChangingLines([]);
    setLines(EMPTY_LINES);
    setQuestion("");
    setQuestionHidden(false);
    tipReturnScreen.current = "casting";
    setCurrentScreen(!hasTipped ? "tip" : "casting");
  };

  if (desktop && (currentScreen === "casting" || currentScreen === "reading" || currentScreen === "guide")) {
    return (
      <DesktopScreen
        onRestart={restart}
        lines={lines}
        setLines={setLines}
        firstHex={firstHex}
        secondHex={secondHex}
        changingLines={changingLines}
        onCastComplete={(first, second, changing) => { setFirstHex(first); setSecondHex(second); setChangingLines(changing); setCurrentScreen("reading"); }}
        stage={currentScreen === "guide" && firstHex ? "guide" : firstHex ? "read" : "cast"}
        onGuide={() => { tipReturnScreen.current = "guide"; setCurrentScreen("guide"); }}
        onReset={reset}
        onRedo={resetFromGuide}
        onUserGuide={() => { userGuideReturnScreen.current = currentScreen as "casting" | "reading" | "guide"; setCurrentScreen("userguide"); }}
        question={question}
        setQuestion={setQuestion}
        questionHidden={questionHidden}
        setQuestionHidden={setQuestionHidden}
        theme={theme}
        setTheme={setThemeByUser}
        themeColors={THEME_COLORS[theme]}
        scale={desktopScale}
        textZoom={browserZoom}
      />
    );
  }

  if (currentScreen === "guide" && firstHex && secondHex) {
    return (
      <GuideScreen
        firstHexNumber={firstHex.number}
        secondHexNumber={secondHex.number}
        changingLines={changingLines}
        firstHexBinary={getHexBinary(firstHex)}
        secondHexBinary={getHexBinary(secondHex)}
        onRedo={resetFromGuide}
        onUserGuide={() => { userGuideReturnScreen.current = "guide"; setCurrentScreen("userguide"); }}
        question={question}
        setQuestion={setQuestion}
        setQuestionHidden={setQuestionHidden}
        questionHidden={questionHidden}
        theme={theme}
        setTheme={setThemeByUser}
        themeColors={THEME_COLORS[theme]}
        scale={scale}
      />
    );
  }

  if (currentScreen === "reading" && firstHex && secondHex) {
    return (
      <ReadingScreen
        firstHexNumber={firstHex.number}
        secondHexNumber={secondHex.number}
        changingLines={changingLines}
        firstHexBinary={getHexBinary(firstHex)}
        secondHexBinary={getHexBinary(secondHex)}
        onRedo={reset}
        onGuide={() => { tipReturnScreen.current = "guide"; setCurrentScreen("guide"); }}
        onUserGuide={() => { userGuideReturnScreen.current = "reading"; setCurrentScreen("userguide"); }}
        question={question}
        questionHidden={questionHidden}
        setQuestion={setQuestion}
        setQuestionHidden={setQuestionHidden}
        theme={theme}
        setTheme={setThemeByUser}
        themeColors={THEME_COLORS[theme]}
        scale={scale}
      />
    );
  }

  if (currentScreen === "tip") {
    return (
      <TipScreen
        scale={scale}
        onTip={() => { window.open("https://www.lemonsqueezy.com/profile", "_blank"); setCurrentScreen("thanks"); }}
        onLater={() => setCurrentScreen(tipReturnScreen.current)}
      />
    );
  }

  if (currentScreen === "thanks") {
    return (
      <ThanksScreen
        scale={scale}
        onSubmit={(code) => { if (code.trim().toUpperCase() === "TORTOISE") { localStorage.setItem("hasTipped", "1"); setHasTipped(true); setCurrentScreen(tipReturnScreen.current); return true; } return false; }}
        onGood={() => setCurrentScreen(tipReturnScreen.current)}
      />
    );
  }

  if (currentScreen === "landing") {
    return (
      <LandingScreen desktop={desktop} onStart={() => setCurrentScreen("casting")} />
    );
  }

  if (currentScreen === "userguide") {
    return (
      <UserGuideScreen
        onClose={() => setCurrentScreen(userGuideReturnScreen.current)}
        theme={theme}
        setTheme={setThemeByUser}
        themeColors={THEME_COLORS[theme]}
        scale={scale}
      />
    );
  }

  return (
    <CastingScreen
      theme={theme}
      setTheme={setThemeByUser}
      scale={scale}
      onReading={handleReading}
      onUserGuide={() => { userGuideReturnScreen.current = "casting"; setCurrentScreen("userguide"); }}
      question={question}
      setQuestion={setQuestion}
      questionHidden={questionHidden}
      setQuestionHidden={setQuestionHidden}
      lines={lines}
      setLines={setLines}
      onCastComplete={(first, second, changing) => { setFirstHex(first); setSecondHex(second); setChangingLines(changing); }}
      onClear={() => { clearReadings(); setLines(EMPTY_LINES); setFirstHex(null); setSecondHex(null); setChangingLines([]); }}
    />
  );
}

export default App;
