---
name: restyle-resume
description: 调整简历的视觉风格——配色、字体、字号、间距、页边距。当用户想换配色、改风格、调整外观或排版松紧时使用。
---

# 调整简历样式

修改简历的视觉风格。**所有样式都集中在设计令牌里，只改 `src/theme/tokens.ts` 一个文件。**

## 前置阅读

1. `AGENTS.md` —— 注意：修改样式需用户明确要求。
2. `src/theme/tokens.ts` —— 当前的 `ThemeTokens` 与 `defaultTheme`。

## 设计令牌结构

`ThemeTokens` 大致包含（以文件实际定义为准）：

- `page.margin` —— A4 页边距
- `color.{text, muted, accent, line}` —— 文字、次要文字、强调色、分隔线
- `font.family` 与 `font.size.{h1, h2, body, small}` —— 字体与字号
- `spacing.{section, entry}` —— 区块间距、条目间距
- `lineHeight.{body, tight}` —— 行高

## 怎么改

- 用户说「换成蓝色系」「更紧凑」「字大一点」等 → 翻译成对应令牌数值的调整。
- **只改 `tokens.ts` 里的数值**，保持 `ThemeTokens` 的接口结构不变。
- 不要在 `src/blocks/` 或 `src/templates/` 里写死颜色/字号/间距——那是违反契约的硬编码。
- 换字体时若需新增字体文件，要在 `src/theme/fonts.ts` 注册，并提醒用户字体体积。

## 完成前

1. `npx tsc --noEmit` 无报错。
2. 运行 `npm run dev` 让用户在 A4 预览中确认新外观。

## 红线

- 样式改动只允许落在 `src/theme/tokens.ts`（必要时含 `src/theme/fonts.ts`）。
- 不修改 `src/blocks/`、`src/templates/`、`schema/` 下的文件。
