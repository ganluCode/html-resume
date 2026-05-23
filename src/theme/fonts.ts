import { Font } from '@react-pdf/renderer';

// 字体规范（详见 docs/TEMPLATE_GUIDE.md §6）：
//  1. 字体文件只能是 TTF / OTF —— @react-pdf/renderer 不支持 WOFF / WOFF2，
//     误用会导致预览整页白屏（RangeError: Offset is outside the bounds of the DataView）。
//  2. 全局中文支持：下方导出的 FONT_* 常量是「字体栈」而非单一字体，末尾挂了
//     Noto Sans SC。react-pdf 的 fontSubstitution 引擎会在主字体（如 Inter）
//     缺字形时自动回退到 Noto Sans SC —— 因此任何文本（含中文）都能正确渲染，
//     组件里无需为中文单独选字体，统一用 FONT_INTER / FONT_JETBRAINS_MONO 即可。

// 注册用的字体族名（单一名称，供 Font.register 使用）
const FAMILY_INTER = 'Inter';
const FAMILY_JETBRAINS_MONO = 'JetBrains Mono';
const FAMILY_NOTO_SANS_SC = 'Noto Sans SC';

// 组件 fontFamily 使用的「字体栈」（数组）—— 末尾的 CJK 字体作为中文回退。
export const FONT_NOTO_SANS_SC = FAMILY_NOTO_SANS_SC;
export const FONT_INTER: string[] = [FAMILY_INTER, FAMILY_NOTO_SANS_SC];
export const FONT_JETBRAINS_MONO: string[] = [FAMILY_JETBRAINS_MONO, FAMILY_NOTO_SANS_SC];

// 关闭断词（hyphenation）：回调返回单元素数组 = 该「词」不可再分。
// 中文没有空格、整段是一个超长词，react-pdf 会用「强制断字」按字换行 ——
// 强制断字不会在行尾加连字符。若启用断词回调，换行处反而会被塞进多余的「-」。
const noHyphenation = (word: string): string[] => [word];

export function registerFonts(): void {
  Font.registerHyphenationCallback(noHyphenation);

  Font.register({
    family: FAMILY_NOTO_SANS_SC,
    fonts: [
      { src: '/fonts/NotoSansSC-Regular.otf', fontWeight: 400 },
      { src: '/fonts/NotoSansSC-Bold.otf', fontWeight: 700 },
    ],
  });

  Font.register({
    family: FAMILY_INTER,
    fonts: [
      { src: '/fonts/Inter-Regular.ttf', fontWeight: 400 },
      { src: '/fonts/Inter-SemiBold.ttf', fontWeight: 600 },
      { src: '/fonts/Inter-Bold.ttf', fontWeight: 700 },
    ],
  });

  Font.register({
    family: FAMILY_JETBRAINS_MONO,
    fonts: [
      { src: '/fonts/JetBrainsMono-Regular.ttf', fontWeight: 400 },
    ],
  });
}
