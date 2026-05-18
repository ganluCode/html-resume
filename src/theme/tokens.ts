export interface ThemeTokens {
  page: { margin: number };
  color: { text: string; muted: string; accent: string; line: string };
  font: {
    family: string;
    size: { h1: number; h2: number; body: number; small: number };
  };
  spacing: { section: number; entry: number };
  lineHeight: { body: number; tight: number };
}

export const defaultTheme: ThemeTokens = {
  page: { margin: 40 },
  color: {
    text: '#1a1a1a',
    muted: '#666666',
    accent: '#2563eb',
    line: '#e5e7eb',
  },
  font: {
    family: 'Noto Sans SC',
    size: { h1: 24, h2: 14, body: 10, small: 8 },
  },
  spacing: { section: 16, entry: 10 },
  lineHeight: { body: 1.5, tight: 1.2 },
};
