const Colors = {
  // App basic colors
  primary: "#4b68ff",
  secondary: "#FFE24B",
  accent: "#b0c7ff",

  // Text Colors
  textPrimary: "#333333",
  textSecondary: "#6C757D",
  textWhite: "#FFFFFF",

  // Background Colors
  light: "#F6F6F6",
  dark: "#272727",
  primaryBackground: "#F3F5FF",

  // Container Colors
  lightContainer: "#F6F6F6",
  darkContainer: "rgba(255, 255, 255, 0.1)",

  // Border Colors
  borderPrimary: "#D9D9D9",
  borderSecondary: "#E6E6E6",

  // Status Colors
  error: "#D32F2F",
  success: "#388E3C",
  warning: "#F57C00",
  info: "#197602",

  // Neutral Shades
  black: "#232323",
  darkerGrey: "#4F4F4F",
  darkGrey: "#939393",
  grey: "#E0E0E0",
  softGrey: "#F4F4F4",
  lightGrey: "#F9F9F9",
  white: "#FFFFFF",

  // Gradient
  linearGradient: {
    direction: "to top right",
    colors: ["#4b68ff", "#b0c7ff"]
  }
};

// Make it read-only (optional)
Object.freeze(Colors);

export default Colors;
