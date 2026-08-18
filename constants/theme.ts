/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from "react-native";

const tintColorLight = "#c9822a"; // amber, light mode
const tintColorDark = "#e8a33d"; // amber, dark mode

export const Colors = {
  light: {
    text: "#2b241c",
    background: "#faf3e6",
    card: "#ffffff",
    border: "#e7dac0",
    muted: "#7d6f5c",
    dim: "#a89a83",
    tint: tintColorLight,
    icon: "#7d6f5c",
    tabIconDefault: "#a89a83",
    tabIconSelected: tintColorLight,
    sage: "#5f8a52",
    rust: "#d1543e",
  },
  dark: {
    text: "#f2e8d8",
    background: "#1c1815",
    card: "#26201b",
    border: "#3a322a",
    muted: "#a6957e",
    dim: "#6e6255",
    tint: tintColorDark,
    icon: "#a6957e",
    tabIconDefault: "#6e6255",
    tabIconSelected: tintColorDark,
    sage: "#8fae83",
    rust: "#c0402c",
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
