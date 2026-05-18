import { Font } from '@react-pdf/renderer';

export const FONT_NOTO_SANS_SC = 'Noto Sans SC';
export const FONT_INTER = 'Inter';
export const FONT_JETBRAINS_MONO = 'JetBrains Mono';

export function registerFonts(): void {
  Font.register({
    family: FONT_NOTO_SANS_SC,
    src: '/fonts/NotoSansSC-Regular.otf',
  });

  Font.register({
    family: FONT_INTER,
    fonts: [
      { src: '/fonts/Inter-Regular.woff', fontWeight: 400 },
      { src: '/fonts/Inter-SemiBold.woff', fontWeight: 600 },
      { src: '/fonts/Inter-Bold.woff', fontWeight: 700 },
    ],
  });

  Font.register({
    family: FONT_JETBRAINS_MONO,
    fonts: [
      { src: '/fonts/JetBrainsMono-Regular.woff', fontWeight: 400 },
    ],
  });
}
