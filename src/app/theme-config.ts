// Centralized theme configuration for the I Ching app
export interface ThemeColors {
  bg: string;
  text: string;
  textSecondary: string;
  textInactive: string;
  highlight: string;
  highlightChanging: string;
  lineNormal: string;
  lineChanging: string;
  lineEmpty: string;
  buttonBg: string;
  buttonText: string;
  resetText: string;
  themeToggle: string;
}

export const THEME_COLORS: Record<"light" | "dark", ThemeColors> = {
  light: {
    bg: "#f2f2f2",
    text: "#363636",
    textSecondary: "rgba(54,54,54,0.66)",
    textInactive: "rgba(54,54,54,0.18)",
    highlight: "#389e96",
    highlightChanging: "#389e96",
    lineNormal: "#363636",
    lineChanging: "#389e96",
    lineEmpty: "rgba(54,54,54,0.18)",
    buttonBg: "#389e96",
    buttonText: "white",
    resetText: "rgba(54,54,54,0.63)",
    themeToggle: "#389e96",
  },
  dark: {
    bg: "#389e96",
    text: "#f2f2f2",
    textSecondary: "rgba(242,242,242,0.5)",
    textInactive: "rgba(255,255,255,0.18)",
    highlight: "#ffffff",
    highlightChanging: "#ffffff",
    lineNormal: "rgba(255,255,255,0.75)",
    lineChanging: "#ffffff",
    lineEmpty: "rgba(255,255,255,0.18)",
    buttonBg: "#f2f2f2",
    buttonText: "#389e96",
    resetText: "rgba(242,242,242,0.63)",
    themeToggle: "#f2f2f2",
  },
};
