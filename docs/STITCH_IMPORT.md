# STITCH_IMPORT.md — Stitch 设计导入工作流

本文档说明如何将 Stitch 设计产物映射到 html-resume 的两个受控位置：**主题令牌**（`src/theme/tokens.ts`）和**模板**（`src/templates/`）。

---

## 1. 设计导入原则

Stitch 产物作为**视觉参考**，不直接用作代码。所有设计信息必须落到受控位置，不得绕过区块目录或在模板/区块中写魔法数字。

```
Stitch 设计产物
   ├──► 颜色 / 字体 / 间距  ──► src/theme/tokens.ts
   └──► 版式结构 / 章节布局 ──► src/templates/<name>/（仍用区块目录 + 令牌）
```

两步映射，仅此两处。

---

## 2. 第一步：设计颜色、字体、间距 → theme/tokens.ts

### 2.1 打开设计令牌文件

```
src/theme/tokens.ts
```

当前令牌结构：

```ts
export interface ThemeTokens {
  page:    { margin: number };                 // A4 页边距（单位：pt）
  color:   { text: string; muted: string; accent: string; line: string };
  font:    { family: string; size: { h1: number; h2: number; body: number; small: number } };
  spacing: { section: number; entry: number };
  lineHeight: { body: number; tight: number };
}
```

### 2.2 颜色映射

从 Stitch 中导出颜色变量，对应填入 `defaultTheme.color`：

| Stitch 颜色角色 | 令牌字段 | 说明 |
|----------------|---------|------|
| 主文本色 | `color.text` | 正文、标题的主色 |
| 次要文本色 | `color.muted` | 副标题、标注等次要内容 |
| 强调色 | `color.accent` | 链接、高亮、图标等 |
| 分割线色 | `color.line` | 区块间的分隔线 |

示例：

```ts
color: {
  text: '#1a1a1a',      // Stitch: neutral-900
  muted: '#666666',     // Stitch: neutral-500
  accent: '#2563eb',    // Stitch: blue-600
  line: '#e5e7eb',      // Stitch: neutral-200
},
```

### 2.3 字体映射

从 Stitch 中提取字体家族和字阶：

| Stitch 字体元素 | 令牌字段 | 说明 |
|----------------|---------|------|
| 主字体家族 | `font.family` | 必须与 `src/theme/fonts.ts` 中注册的字体名称一致 |
| 大标题字号 | `font.size.h1` | 姓名等最大标题（单位：pt） |
| 区块标题字号 | `font.size.h2` | 各 section 标题 |
| 正文字号 | `font.size.body` | 主体内容 |
| 注释字号 | `font.size.small` | 时间、地点等次要信息 |

示例：

```ts
font: {
  family: 'Noto Sans SC',
  size: { h1: 24, h2: 14, body: 10, small: 8 },
},
```

> 若 Stitch 使用了非中文字体（如 Inter），需在 `src/theme/fonts.ts` 中通过 `Font.register` 注册，并将 `font.family` 更新为对应名称。

### 2.4 间距映射

| Stitch 间距 | 令牌字段 | 说明 |
|------------|---------|------|
| 页边距 | `page.margin` | A4 四边边距（单位：pt，建议 36–48） |
| 区块间距 | `spacing.section` | section 与 section 之间的垂直间距 |
| 条目间距 | `spacing.entry` | timeline 各条目之间的间距 |
| 正文行高 | `lineHeight.body` | 正文行高倍数（如 1.5） |
| 紧凑行高 | `lineHeight.tight` | 标题等紧凑行高（如 1.2） |

### 2.5 修改默认主题

直接修改 `src/theme/tokens.ts` 中的 `defaultTheme` 对象：

```ts
export const defaultTheme: ThemeTokens = {
  page: { margin: 40 },          // 修改为 Stitch 设计的页边距
  color: {
    text: '#1a1a1a',             // 替换为 Stitch 颜色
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
```

修改后运行 `npm run dev`，预览即时刷新。

---

## 3. 第二步：版式结构、章节布局 → 新模板

若 Stitch 设计的整体版式（如两栏布局、侧边栏）与现有模板差异较大，需新建一个模板。

### 3.1 从 Stitch 提取版式结构

在 Stitch 设计中识别以下版式元素：

- **整体布局**：单栏 / 两栏 / 侧边栏
- **区块排列**：header 的位置，section 的分组方式
- **视觉分隔**：区块间是否有分割线、背景色块
- **区块顺序**：与 `resume/schema.json` 中的 `order` 对应

### 3.2 创建新模板

参照 `docs/TEMPLATE_GUIDE.md` 的「新增模板」章节，在 `src/templates/` 下创建对应模板。

模板可以改变布局结构（如两栏），但**区块数据的渲染必须通过 `blockRegistry`**，不能在模板中直接拼接 HTML/PDF 元素来显示简历内容。

两栏布局示例：

```tsx
// src/templates/two-column/TwoColumnTemplate.tsx
import { Document, Page, View } from '@react-pdf/renderer';
import { blockRegistry } from '../../blocks/registry';

export const TwoColumnTemplate: React.FC<TemplateProps> = ({ sections, data, theme }) => {
  const sorted = [...sections].sort((a, b) => a.order - b.order);
  const sidebar = sorted.filter(s => ['tags', 'rated-list', 'key-value'].includes(s.type));
  const main = sorted.filter(s => !['tags', 'rated-list', 'key-value'].includes(s.type));

  return (
    <Document>
      <Page size="A4" style={{ padding: theme.page.margin, flexDirection: 'row' }}>
        {/* 左侧主栏 */}
        <View style={{ flex: 2, marginRight: 16 }}>
          {main.map(section => {
            const Block = blockRegistry[section.type];
            return Block ? <Block key={section.id} section={section} data={(data as Record<string, unknown>)[section.id]} theme={theme} /> : null;
          })}
        </View>
        {/* 右侧侧栏 */}
        <View style={{ flex: 1 }}>
          {sidebar.map(section => {
            const Block = blockRegistry[section.type];
            return Block ? <Block key={section.id} section={section} data={(data as Record<string, unknown>)[section.id]} theme={theme} /> : null;
          })}
        </View>
      </Page>
    </Document>
  );
};
```

### 3.3 在注册表中注册

```ts
// src/templates/registry.ts
import { TwoColumnTemplate } from './two-column/TwoColumnTemplate';

export const templateRegistry: Record<string, ResumeTemplate> = {
  classic: ClassicTemplate,
  'two-column': TwoColumnTemplate,
};
```

---

## 4. 约束：不允许的映射方式

以下做法违反架构约束，不允许使用：

| ❌ 禁止 | ✅ 正确做法 |
|---------|------------|
| 将 Stitch 导出的 CSS 直接复制到模板/区块 | 将颜色/字号提取为令牌，引用令牌 |
| 在模板/区块中写魔法数字（如 `fontSize: 14`） | 使用 `theme.font.size.h2` |
| 在模板中直接渲染 `resume.json` 的字段 | 通过 `blockRegistry[section.type]` 渲染 |
| 在对话中随意发明新 section type | 扩展区块目录是代码级改动，参照 TEMPLATE_GUIDE.md |
| 将 Stitch 输出的 SVG/图片直接作为模板背景 | 转换为令牌颜色或背景色，通过 react-pdf 的 `View` 样式实现 |

---

## 5. 完整导入流程检查表

- [ ] 从 Stitch 提取颜色变量，填入 `defaultTheme.color`
- [ ] 从 Stitch 提取字体信息，确认字体已在 `src/theme/fonts.ts` 注册
- [ ] 从 Stitch 提取字阶，填入 `defaultTheme.font.size`
- [ ] 从 Stitch 提取间距，填入 `defaultTheme.spacing` 和 `defaultTheme.page.margin`
- [ ] 运行 `npm run dev`，在浏览器预览中确认令牌生效
- [ ] 若版式差异大，按 TEMPLATE_GUIDE.md 新建模板并注册
- [ ] 完成 A4 分页测试清单（见 TEMPLATE_GUIDE.md §4）
- [ ] 运行 `npm run validate` 确认数据校验仍通过
