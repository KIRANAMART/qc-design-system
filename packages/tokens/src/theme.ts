import { primitives as defaultPrimitives, type Primitives } from './primitives.js';
import { createColorThemes, type ColorTheme, type ThemeName } from './semantic.js';

/** Everything an output needs, derived from one set of primitives. */
export type Tokens = {
  colors: Record<ThemeName, ColorTheme>;
  font: Primitives['font'];
  fontSize: Primitives['fontSize'];
  fontWeight: Primitives['fontWeight'];
  spacingUnit: number;
  radius: Primitives['radius'];
  shadow: Primitives['shadow'];
};

export function createTokens(p: Primitives = defaultPrimitives): Tokens {
  return {
    colors: createColorThemes(p),
    font: p.font,
    fontSize: p.fontSize,
    fontWeight: p.fontWeight,
    spacingUnit: p.spacingUnit,
    radius: p.radius,
    shadow: p.shadow
  };
}

export const tokens: Tokens = createTokens();
