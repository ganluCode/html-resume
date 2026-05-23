# TEMPLATE_GUIDE.md — 模板开发与区块目录扩展指南

本文档说明如何新增简历模板、如何扩展区块目录，以及 A4 分页测试清单。

---

## 1. 模板系统概览

模板系统采用「注册表 + 区块目录」架构：

```
src/templates/
├── registry.ts              # 模板注册表：name → Component 映射
└── classic/
    └── ClassicTemplate.tsx  # 内置经典模板
```

每个模板的职责：
- 接收 `sections`（schema 定义的 section 列表）和 `data`（resume.json 内容）
- 按 `section.order` 排序，从 `blockRegistry` 取出对应区块组件进行渲染
- 只使用 `theme` 令牌控制样式，不写魔法数字
- 只使用 `@react-pdf/renderer` 的 Flexbox 布局（不支持 CSS Grid）

---

## 2. 新增模板

### 步骤 1：创建模板目录和文件

在 `src/templates/` 下新建目录，例如 `modern/`：

```
src/templates/modern/
└── ModernTemplate.tsx
```

### 步骤 2：实现模板组件

模板必须符合 `ResumeTemplate` 接口（`TemplateProps` → `React.FC`）：

```tsx
// src/templates/modern/ModernTemplate.tsx
import React from 'react';
import { Document, Page, View } from '@react-pdf/renderer';
import { TemplateProps } from '../classic/ClassicTemplate';
import { blockRegistry } from '../../blocks/registry';

export const ModernTemplate: React.FC<TemplateProps> = ({ sections, data, theme }) => {
  const sorted = [...sections].sort((a, b) => a.order - b.order);

  return (
    <Document>
      <Page size="A4" style={{ padding: theme.page.margin, fontFamily: theme.font.family }}>
        <View>
          {sorted.map((section) => {
            const Block = blockRegistry[section.type];
            if (!Block) return null;
            return (
              <Block
                key={section.id}
                section={section}
                data={(data as Record<string, unknown>)[section.id]}
                theme={theme}
              />
            );
          })}
        </View>
      </Page>
    </Document>
  );
};
```

**关键约束**：
- 页面必须使用 `<Page size="A4">`，A4 尺寸固定为 210×297mm
- 页边距必须从 `theme.page.margin` 读取，不可写死数值
- 布局只用 Flexbox（`@react-pdf/renderer` 不支持 CSS Grid）
- 所有颜色、字号、间距均引用 `theme` 令牌

### 步骤 3：在注册表中注册

打开 `src/templates/registry.ts`，将新模板加入：

```ts
// src/templates/registry.ts
import { ClassicTemplate, TemplateProps } from './classic/ClassicTemplate';
import { ModernTemplate } from './modern/ModernTemplate';
import React from 'react';

export type ResumeTemplate = React.FC<TemplateProps>;

export const templateRegistry: Record<string, ResumeTemplate> = {
  classic: ClassicTemplate,
  modern: ModernTemplate,   // 新增这一行
};
```

### 步骤 4：在 App.tsx 中切换（可选）

若需要通过 UI 切换模板，可在 `App.tsx` 中从 `templateRegistry` 按名取用：

```tsx
const Template = templateRegistry['modern'];
```

---

## 3. 扩展区块目录

> ⚠️ 扩展区块目录是**代码级改动**，需要修改多处文件并更新本文档和 `schema/block-catalog.md`。

### 步骤 1：在 schema/catalog/ 中新增 JSON Schema

为新 type 创建 JSON Schema 文件，例如 `schema/catalog/gallery.schema.json`：

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Gallery Section",
  "type": "array",
  "items": {
    "type": "object",
    "required": ["title", "url"],
    "properties": {
      "title": { "type": "string" },
      "url": { "type": "string" },
      "description": { "type": "string" }
    }
  }
}
```

### 步骤 2：在 meta.schema.json 中添加枚举值

打开 `schema/meta.schema.json`，在 `type.enum` 数组中添加新 type：

```json
"type": {
  "type": "string",
  "enum": [
    "header", "richtext", "timeline",
    "tags", "rated-list", "bullet-list", "key-value",
    "gallery"   // 新增
  ]
}
```

### 步骤 3：在 src/data/types.ts 中更新类型

```ts
export type SectionType =
  | 'header' | 'richtext' | 'timeline'
  | 'tags' | 'rated-list' | 'bullet-list' | 'key-value'
  | 'gallery';  // 新增
```

### 步骤 4：实现区块组件

在 `src/blocks/` 中创建对应组件，例如 `GalleryBlock.tsx`：

```tsx
// src/blocks/GalleryBlock.tsx
import React from 'react';
import { View, Text } from '@react-pdf/renderer';
import { BlockProps } from './registry';

export const GalleryBlock: React.FC<BlockProps> = ({ section, data, theme }) => {
  const items = data as Array<{ title: string; url: string; description?: string }>;
  return (
    <View style={{ marginBottom: theme.spacing.section }}>
      <Text style={{ fontSize: theme.font.size.h2, color: theme.color.text }}>
        {section.title}
      </Text>
      {items.map((item, i) => (
        <Text key={i} style={{ fontSize: theme.font.size.body, color: theme.color.muted }}>
          {item.title}
        </Text>
      ))}
    </View>
  );
};
```

### 步骤 5：在注册表中注册

打开 `src/blocks/registry.ts`，添加新区块：

```ts
import { GalleryBlock } from './GalleryBlock';

export const blockRegistry: Record<SectionType, Block> = {
  // ... 现有区块
  gallery: GalleryBlock,
};
```

### 步骤 6：更新文档

同步更新：
- `schema/block-catalog.md`：添加新 type 的描述和字段表
- 本文件（`docs/TEMPLATE_GUIDE.md`）：说明新 type 的用途

---

## 4. A4 分页测试清单

每次新增区块或模板后，必须完成以下分页测试。测试环境：`npm run dev` 启动后在浏览器预览。

### 4.1 基础渲染

- [ ] `<Page size="A4">` 确认页面尺寸为 210×297mm
- [ ] 页边距与 `theme.page.margin` 一致，四边无内容溢出
- [ ] 字体正确渲染（包括中文字符，不出现方块乱码）

### 4.2 单条目防截断（wrap=false）

- [ ] 每个 `timeline` 条目（title + highlights）整体设置 `wrap={false}`，确认条目不被跨页截断
- [ ] `key-value`、`rated-list` 各行设置 `wrap={false}`
- [ ] `header` 区块设置 `wrap={false}`（头部不应分页）

测试方法：在 `resume.json` 中填入足够多的条目，使内容超过一页，观察分页点是否落在条目之间而非条目内部。

### 4.3 强制换页（break）

- [ ] 若需要某 section 总是从新页开始，在该区块的容器 `<View>` 上添加 `break`（即 `style={{ break: 'before' }}`）
- [ ] 验证换页后页眉/页脚（若有）正确重复

### 4.4 两页测试

- [ ] 填入恰好跨两页的简历内容（约 50–60 个 timeline highlights）
- [ ] 第 1 页底部无孤立标题（标题与第一条 highlight 应在同页）
- [ ] 第 2 页顶部无孤立的最后一行（最后一个条目不应只剩一行在第 2 页）
- [ ] 导出 PDF 后用 PDF 阅读器打开，确认两页均为完整 A4

### 4.5 导出一致性

- [ ] 浏览器预览与导出 PDF 视觉一致（字体、间距、分页位置相同）
- [ ] 导出的 PDF 文件可在 macOS 预览、Adobe Reader、Chrome PDF 查看器中正常打开

### 4.6 边界情况

- [ ] 空数据（所有 section 数据为空数组/空字符串）：不报错，页面显示为空
- [ ] 超长单行文字（无空格）：不超出页面宽度，自动换行或截断
- [ ] 超长列表（100+ 条 bullet-list 条目）：自动分页，无崩溃

---

## 5. 样式规范

所有模板和区块的样式必须遵守以下规范：

| 规范 | 说明 |
|------|------|
| 无魔法数字 | 颜色、字号、间距一律引用 `theme` 令牌 |
| 仅 Flexbox | `@react-pdf/renderer` 不支持 CSS Grid，布局只用 flex |
| A4 固定尺寸 | `<Page size="A4">`，不使用自定义宽高 |
| 令牌引用方式 | `theme.color.text`、`theme.font.size.body`、`theme.spacing.section` 等 |
| 字体注册 | 中文字体通过 `Font.register` 在 `src/theme/fonts.ts` 注册，组件内通过 `fontFamily: theme.font.family` 引用 |

---

## 6. 字体规范（重要）

`@react-pdf/renderer` 的字体处理有两条硬性约束，违反任意一条都会导致**整页白屏**或**中文乱码**。

### 6.1 字体格式：只能用 TTF / OTF

`@react-pdf/renderer` **只能解析 TTF 和 OTF 字体**，**不支持 WOFF / WOFF2**。

- 给模板加字体时，`public/fonts/` 下只能放 `.ttf` 或 `.otf` 文件。
- 误用 `.woff` 会让 react-pdf 在解析时抛 `RangeError: Offset is outside the bounds of the DataView`，整个预览白屏。
- 若手头只有 WOFF，可解包成 TTF（WOFF 本质是 TrueType 的压缩外壳，子集不变）：
  ```bash
  uv run --with fonttools python3 -c "from fontTools.ttLib import TTFont; f=TTFont('x.woff'); f.flavor=None; f.save('x.ttf')"
  ```

### 6.2 中文支持：用字体栈自动回退

`@react-pdf/renderer` 内置 **`fontSubstitution` 引擎** —— 当 `fontFamily` 是一个
**字符串数组**（字体栈）时，主字体缺某个字形会自动回退到栈内下一个字体。注意：
逗号分隔的字符串（如 `'Inter, Noto Sans SC'`）**无效**，会被当成单个字体名而报错，
必须用数组。拉丁字体（如 Inter）不含中文字形，挂上 CJK 字体作回退即可。

本项目据此在 `src/theme/fonts.ts` 把字体常量定义成字体栈数组，末尾挂 CJK 字体：

| 常量 | 实际值（字体栈数组） |
|---|---|
| `FONT_INTER` | `['Inter', 'Noto Sans SC']` |
| `FONT_JETBRAINS_MONO` | `['JetBrains Mono', 'Noto Sans SC']` |
| `FONT_NOTO_SANS_SC` | `'Noto Sans SC'` |

因此组件里**统一用 `FONT_INTER`（终端用 `FONT_JETBRAINS_MONO`）即可** —— 拉丁字符走
Inter，中文字符自动回退到 Noto Sans SC；中英混排、纯中文都能正确渲染，无需逐文本判断。

> 新增字体时，若该字体不含中文，务必在 `fonts.ts` 的字体栈末尾保留一个 CJK 字体。
