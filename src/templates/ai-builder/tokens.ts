// Design tokens for the ai-builder template — sourced from DESIGN_SPEC §2

export interface AiBuilderColor {
  // Primary blue palette
  primary: string;
  primaryLight: string;
  primarySoft: string;
  // Blue-tinted tag accent (darker blue for tag text)
  tagBlueText: string;
  tagBlueBorder: string;
  tagBlueBg: string;
  // Gray tag accent
  tagGrayText: string;
  tagGrayBorder: string;
  tagGrayBg: string;
  // Text scale
  textMain: string;
  textSecondary: string;
  textMuted: string;
  textLight: string;
  // Borders and backgrounds
  border: string;
  borderSoft: string;
  bg: string;
  bgSoft: string;
  bgCard: string;
  bgMuted: string;
  // Terminal card
  terminalBg: string;
  terminalCommand: string;
  terminalSuccess: string;
  terminalDefault: string;
  // Accent colors
  accentCyan: string;
  accentGreen: string;
  accentPurple: string;
}

export interface AiBuilderFontSize {
  xxs: number;
  xs: number;
  sm: number;
  md: number;
  base: number;
  lg: number;
  xl: number;
  xxl: number;
}

export interface AiBuilderRadius {
  sm: number;
  md: number;
  lg: number;
  xl: number;
}

export interface AiBuilderSpacing {
  pagePaddingTopMm: number;
  pagePaddingBottomMm: number;
  pagePaddingLeftMm: number;
  pagePaddingRightMm: number;
  section: number;
  entry: number;
  cardPadding: number;
  gap: number;
}

export interface AiBuilderTokens {
  color: AiBuilderColor;
  fontSize: AiBuilderFontSize;
  radius: AiBuilderRadius;
  spacing: AiBuilderSpacing;
}

export const aiBuilderTokens: AiBuilderTokens = {
  color: {
    // §2.2 Primary
    primary: '#2563eb',
    primaryLight: '#dbeafe',
    primarySoft: '#eff6ff',
    // Blue tag style (F-007)
    tagBlueText: '#1d4ed8',
    tagBlueBorder: '#bfdbfe',
    tagBlueBg: '#eff6ff',
    // Gray tag style (F-007)
    tagGrayText: '#374151',
    tagGrayBorder: '#e5e7eb',
    tagGrayBg: '#f3f4f6',
    // §2.2 Text
    textMain: '#111827',
    textSecondary: '#4b5563',
    textMuted: '#6b7280',
    textLight: '#9ca3af',
    // §2.2 Border / background
    border: '#e5e7eb',
    borderSoft: '#edf0f3',
    bg: '#ffffff',
    bgSoft: '#f9fafb',
    bgCard: '#ffffff',
    bgMuted: '#f3f4f6',
    // Terminal card (F-009)
    terminalBg: '#0f172a',
    terminalCommand: '#60a5fa',
    terminalSuccess: '#22c55e',
    terminalDefault: '#cbd5e1',
    // §2.2 Accent
    accentCyan: '#0891b2',
    accentGreen: '#059669',
    accentPurple: '#7c3aed',
  },

  // §2.4 Font size scale (unit: pt for react-pdf)
  fontSize: {
    xxs: 6.5,
    xs: 7.5,
    sm: 8.5,
    md: 10,
    base: 11,
    lg: 13,
    xl: 18,
    xxl: 26,
  },

  // §2.5 Border radius (unit: px — react-pdf accepts numeric values)
  radius: {
    sm: 6,
    md: 10,
    lg: 14,
    xl: 18,
  },

  spacing: {
    // §5.1 Page margins (mm converted for react-pdf: 1mm ≈ 2.8346 pt)
    pagePaddingTopMm: 12,
    pagePaddingBottomMm: 12,
    pagePaddingLeftMm: 14,
    pagePaddingRightMm: 14,
    section: 6,
    entry: 6,
    cardPadding: 9,
    gap: 8,
  },
};
