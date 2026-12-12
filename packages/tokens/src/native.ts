import { tokens as defaultTokens, type Tokens } from './theme.js';
import type { ColorTheme, ThemeName } from './semantic.js';

/**
 * Plain JS values for React Native and NativeWind (no CSS variables on native).
 * Colours are hex, sizes are numbers in dp. Use nativeTheme.colors.light.primary in StyleSheet,
 * or spread nativeTheme into the NativeWind (tailwind.config) theme.
 */
export type NativeTheme = {
  colors: Record<ThemeName, ColorTheme>;
  fontFamily: { sans: string; mono: string };
  fontSize: Record<string, { fontSize: number; lineHeight: number }>;
  fontWeight: Record<string, string>;
  spacing: (steps: number) => number;
  spacingUnit: number;
  radius: Tokens['radius'];
};

export function toNativeTheme(t: Tokens = defaultTokens): NativeTheme {
  return {
    colors: t.colors,
    // React Native takes one family name; the font file is loaded by the app (expo-font).
    fontFamily: { sans: t.font.sans[0] ?? 'System', mono: t.font.mono[0] ?? 'monospace' },
    fontSize: Object.fromEntries(
      Object.entries(t.fontSize).map(([k, v]) => [
        k,
        { fontSize: v.size, lineHeight: v.lineHeight }
      ])
    ),
    fontWeight: Object.fromEntries(Object.entries(t.fontWeight).map(([k, v]) => [k, String(v)])),
    spacing: (steps: number) => steps * t.spacingUnit,
    spacingUnit: t.spacingUnit,
    radius: t.radius
  };
}

export const nativeTheme: NativeTheme = toNativeTheme();
