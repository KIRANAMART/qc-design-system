/**
 * Primitive tokens: the raw values. This is the ONE file to edit when a colour changes.
 * Semantic roles (primary, background, ...) in semantic.ts point at these values, and every
 * output (CSS variables, Tailwind theme, native object) is generated from them.
 *
 * Brand is still a placeholder (O9). Theme "A green" approved on 12 Dec 2026:
 * Teal #0F7B5F (primary) + Saffron #F5A524 (secondary).
 */

export type Scale = {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  950: string;
};

export type Primitives = {
  color: {
    white: string;
    black: string;
    teal: Scale;
    saffron: Scale;
    neutral: Scale;
    red: Pick<Scale, 400 | 500 | 600 | 700>;
    green: Pick<Scale, 600 | 700>;
    amber: Pick<Scale, 400 | 500>;
    blue: Pick<Scale, 600 | 700>;
    /** FSSAI food marks shown on product cards. */
    fssaiVeg: string;
    fssaiNonVeg: string;
  };
  font: {
    sans: string[];
    mono: string[];
  };
  /** px values; web divides by 16 to get rem. */
  fontSize: Record<
    'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl',
    { size: number; lineHeight: number }
  >;
  fontWeight: Record<'regular' | 'medium' | 'semibold' | 'bold', number>;
  /** Base spacing unit in px. Tailwind and NativeWind multiply it (p-4 = 4 x 4px = 16px). */
  spacingUnit: number;
  /** px */
  radius: Record<'sm' | 'md' | 'lg' | 'xl' | 'full', number>;
  shadow: Record<'sm' | 'md' | 'lg', string>;
};

export const primitives: Primitives = {
  color: {
    white: '#FFFFFF',
    black: '#000000',
    teal: {
      50: '#ECFDF7',
      100: '#D1FAEC',
      200: '#A7F2DA',
      300: '#6DE3C1',
      400: '#34C9A2',
      500: '#14AC86',
      600: '#0C916F',
      700: '#0F7B5F',
      800: '#0F624D',
      900: '#0E5141',
      950: '#062E25'
    },
    saffron: {
      50: '#FFFBEB',
      100: '#FEF3C7',
      200: '#FDE58A',
      300: '#FBD04D',
      400: '#F5A524',
      500: '#E58A0B',
      600: '#C46A06',
      700: '#9C4C09',
      800: '#7F3C0F',
      900: '#6B3210',
      950: '#3D1804'
    },
    neutral: {
      50: '#F8FAFB',
      100: '#F1F4F6',
      200: '#E3E8EC',
      300: '#CBD3DA',
      400: '#9AA5B1',
      500: '#6B7785',
      600: '#4E5A66',
      700: '#3A4550',
      800: '#1F2933',
      900: '#141B22',
      950: '#0B1015'
    },
    red: { 400: '#F87171', 500: '#EF4444', 600: '#DC2626', 700: '#B91C1C' },
    green: { 600: '#16A34A', 700: '#15803D' },
    amber: { 400: '#FBBF24', 500: '#F59E0B' },
    blue: { 600: '#2563EB', 700: '#1D4ED8' },
    fssaiVeg: '#1E8E3E',
    fssaiNonVeg: '#8B4513'
  },
  font: {
    sans: [
      'Plus Jakarta Sans Variable',
      'Plus Jakarta Sans',
      'Noto Sans Devanagari',
      'system-ui',
      'sans-serif'
    ],
    mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace']
  },
  fontSize: {
    xs: { size: 12, lineHeight: 16 },
    sm: { size: 14, lineHeight: 20 },
    base: { size: 16, lineHeight: 24 },
    lg: { size: 18, lineHeight: 28 },
    xl: { size: 20, lineHeight: 28 },
    '2xl': { size: 24, lineHeight: 32 },
    '3xl': { size: 30, lineHeight: 36 },
    '4xl': { size: 36, lineHeight: 40 }
  },
  fontWeight: { regular: 400, medium: 500, semibold: 600, bold: 700 },
  spacingUnit: 4,
  radius: { sm: 6, md: 8, lg: 12, xl: 16, full: 9999 },
  shadow: {
    sm: '0 1px 2px 0 rgb(15 23 42 / 0.06)',
    md: '0 4px 8px -2px rgb(15 23 42 / 0.10)',
    lg: '0 12px 24px -6px rgb(15 23 42 / 0.16)'
  }
};
