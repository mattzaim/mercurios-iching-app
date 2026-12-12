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
  const [question, setQuestion] = useState("");
  const [questionHidden, setQuestionHidden] = useState(false);
  const [hasTipped, setHasTipped] = useState(() => localStorage.getItem("hasTipped") === "1");
  const redoCount = useRef(0);

  useEffect(() => {
    const DESIGN_W = 340, DESIGN_H = 890;
    const update = () => {
      const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
      const h = window.visualViewport ? window.visualViewport.height : window.innerHeight;
      const w = window.visualViewport ? window.visualViewport.width : window.innerWidth;
      const s = Math.min(w / DESIGN_W, h / DESIGN_H) * (isIOS ? 0.95 : 1);
      setScale(s);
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
    setFirstHex(null);
    setSecondHex(null);
    setChangingLines([]);
    setQuestion("");
    setQuestionHidden(false);
    tipReturnScreen.current = "casting";
    redoCount.current += 1;
    const showTip = !hasTipped && redoCount.current >= 3;
    setCurrentScreen(showTip ? "tip" : "casting");
  };

  const resetFromGuide = () => {
    setFirstHex(null);
    setSecondHex(null);
    setChangingLines([]);
    setQuestion("");
    setQuestionHidden(false);
    tipReturnScreen.current = "casting";
    setCurrentScreen(!hasTipped ? "tip" : "casting");
  };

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
      <LandingScreen onStart={() => setCurrentScreen("casting")} />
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
    />
  );
}

export default App;
