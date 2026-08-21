/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from "react-native";

const tintColorLight = "#96611f"; // amber, light mode — darkened for AA contrast (was #c9822a)
const tintColorDark = "#e8a33d"; // amber, dark mode

export const Colors = {
  light: {
    text: "#2b241c",
    background: "#faf3e6",
    card: "#ffffff",
    border: "#e7dac0",
    muted: "#7d6f5c",
    dim: "#7a6c55", // darkened for AA contrast (was #a89a83)
    tint: tintColorLight,
    icon: "#7d6f5c",
    tabIconDefault: "#a89a83",
    tabIconSelected: tintColorLight,
    sage: "#5f8a52",
    sageDim: "rgba(95, 138, 82, 0.12)",
    rust: "#c0402c",
    rustDim: "rgba(192, 64, 44, 0.10)",
  },
  dark: {
    text: "#f2e8d8",
    background: "#1c1815",
    card: "#26201b",
    border: "#3a322a",
    muted: "#a6957e",
    dim: "#908170", // lightened for AA contrast (was #6e6255)
    tint: tintColorDark,
    icon: "#a6957e",
    tabIconDefault: "#6e6255",
    tabIconSelected: tintColorDark,
    sage: "#8fae83",
    sageDim: "rgba(143, 174, 131, 0.14)",
    rust: "#d1543e",
    rustDim: "rgba(209, 84, 62, 0.14)",
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
