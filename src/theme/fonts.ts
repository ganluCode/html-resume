import { Font } from '@react-pdf/renderer';

export function registerFonts(): void {
  Font.register({
    family: 'Noto Sans SC',
    src: '/fonts/NotoSansSC-Regular.otf',
  });
}
