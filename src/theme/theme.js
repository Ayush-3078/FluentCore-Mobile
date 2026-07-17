export const lightColors = {
  primary: "#3157D5",
  primaryDark: "#223FA5",
  primarySoft: "#E9EEFF",
  accent: "#7562E8",
  accentSoft: "#F3F1FF",
  background: "#F6F7FB",
  backgroundSoft: "#EEF2FF",
  surface: "#FFFFFF",
  surfaceSoft: "#F3F5FC",
  surfaceElevated: "#FBFCFF",
  text: "#172033",
  textMuted: "#69738A",
  textSubtle: "#A0ABC0",
  border: "#E2E6F0",
  borderLight: "#F0F2F8",
  success: "#138A6A",
  successSoft: "#E3F6F0",
  danger: "#D83B61",
  dangerSoft: "#FCE5EB",
  warning: "#D9811E",
  warningSoft: "#FFF0DB",
  shadow: "#18213A",
};

export const darkColors = {
  primary: "#4D86FF",
  primaryDark: "#3157D5",
  primarySoft: "#1A2859",
  accent: "#8E7CFF",
  accentSoft: "#2A2255",
  background: "#121726",
  backgroundSoft: "#181E30",
  surface: "#1E2438",
  surfaceSoft: "#262C42",
  surfaceElevated: "#2A324A",
  text: "#F2F4FB",
  textMuted: "#9AA3BC",
  textSubtle: "#6B7693",
  border: "#2E3754",
  borderLight: "#242A42",
  success: "#28C99F",
  successSoft: "#153A2F",
  danger: "#FF6B8B",
  dangerSoft: "#4A1F2D",
  warning: "#FFB042",
  warningSoft: "#4A3511",
  shadow: "#000000",
};

// Fallback for un-refactored components
export const colors = lightColors;

export const typography = {
  weights: {
    regular: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
    heavy: "900",
  },
  sizes: {
    xs: 11,
    sm: 13,
    md: 15, // Standard body
    lg: 17,
    xl: 20,
    xxl: 24,
    xxxl: 32, // Hero titles
  },
};

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 28,
  xxl: 36,
  xxxl: 48,
};

export const radius = {
  xs: 8,
  sm: 12,
  md: 18,
  lg: 24,
  xl: 32,
  xxl: 40,
  full: 9999, // For perfectly round badges/buttons
};

export const shadows = {
  sm: "0 4px 12px rgba(24, 33, 58, 0.04)",
  md: "0 8px 24px rgba(24, 33, 58, 0.06)",
  card: "0 12px 32px rgba(24, 33, 58, 0.08)",
  floating: "0 24px 48px rgba(24, 33, 58, 0.12)",
  primary: "0 12px 24px rgba(49, 87, 213, 0.25)",
  accent: "0 12px 24px rgba(117, 98, 232, 0.25)",
};

export const animation = {
  duration: {
    fast: 200,
    normal: 300,
    slow: 500,
    loop: 1500,
  },
};

export const appTheme = {
  colors,
  typography,
  spacing,
  radius,
  shadows,
  animation,
};
