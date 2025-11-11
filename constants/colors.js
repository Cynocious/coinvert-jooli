// constants/colors.js
const lightTheme = {
  primary: "#111111", 
  secondary: "#F5F5F5",
  background: "#FFFFFF", 
  card: "#FAFAFA", 
  border: "#E6E6E6", 
  text: "#1A1A1A", 
  textSecondary: "#7A7A7A", 
  accent: "#4C8BF5", 
  accentSoft: "#A0C4FF", 
  shadow: "rgba(0, 0, 0, 0.05)", 
  white: "#FFFFFF",
  expense: "#a81e1eff",
  income: "#388E3C",
  textLight: "#ffadadff",
};

const darkTheme = {
  primary: "#F5F5F5", // soft white text
  secondary: "#1C1C1E", // near-black UI background (Apple dark mode)
  background: "#121212", // main background
  card: "#1E1E1E", // elevated surfaces
  border: "#494949ff", // faint border line
  text: "#EAEAEA", // main readable text
  textSecondary: "#A0A0A0", // muted gray for subtitles
  accent: "#4C8BF5", // same elegant blue accent
  accentSoft: "#6EA8FE", // soft highlight for icons / states
  shadow: "rgba(0, 0, 0, 0.5)", // soft depth shadow
  amount: "#b6b6b6ff",
  white: "#0a0a0aff",
  bright: "#2468b6ff",
  dark: "#00336f",
  gray: "#94a1b7",
  red: "#8b2626ff",
  textLight: "#8ec3ffff",
};

const purpleTheme = {
  primary: "#6A1B9A",
  background: "#F3E5F5",
  text: "#4A148C",
  border: "#D1C4E9",
  white: "#FFFFFF",
  textLight: "#BA68C8",
  expense: "#D32F2F",
  income: "#388E3C",
  card: "#FFFFFF",
  shadow: "#000000",
};

const oceanTheme = {
  primary: "#0277BD",
  background: "#E1F5FE",
  text: "#01579B",
  border: "#B3E5FC",
  white: "#FFFFFF",
  textLight: "#4FC3F7",
  expense: "#EF5350",
  income: "#26A69A",
  card: "#FFFFFF",
  shadow: "#000000",
};

export const THEMES = {
  light: lightTheme,
  dark: darkTheme,
  purple: purpleTheme,
  ocean: oceanTheme,
};

// 👇 change this to switch theme
export const COLORS = THEMES.dark;