# AGENTS.md — 给 AI 的工作规则

本文件是本项目与 Claude Code / Codex 等 AI 助手的协作契约。请在开始任何修改前完整阅读。

---

## 你能改的文件

| 文件 | 说明 |
|---|---|
| `resume/resume.json` | **简历内容**。填写或修改个人信息、工作经历、项目、技能等具体内容。 |
| `resume/schema.json` | **简历结构**。增删 section、调整顺序、修改标题——必须通过元 schema 校验。 |
| `src/theme/tokens.ts` | **设计令牌**。仅在用户明确要求修改外观（颜色、字号、间距）时调整。 |

> 以上三个文件以外的代码文件，未经用户明确授权，**不得修改**。

---

## 你不能做的事

1. **不要发明新的 section 类型**：`resume/schema.json` 中每个 section 的 `type` 字段只能取自区块目录的 7 种类型（见下方「区块目录约束」），不要自行创造不在目录中的 type。
2. **不要修改元 schema**：`schema/meta.schema.json` 是护栏文件，禁止修改。
3. **不要修改区块目录实现**：`src/blocks/` 下的区块组件是固定积木，不要改其结构或字段形态。
4. **不要修改模板结构**：`src/templates/` 下的模板只组合区块，不要在其中写魔法数字或发明新布局。
5. **不要在模板/区块中写魔法数字**：所有样式值（颜色、字号、间距、页边距）必须引用 `src/theme/tokens.ts` 中的设计令牌，不要在组件中硬编码数值。
6. **扩展区块目录是代码级改动**：若确实需要新增第 8 种区块类型，须单独提出并征求用户同意，不可在对话中随手添加。
7. **字体只能用 TTF / OTF**：`@react-pdf/renderer` 不支持 WOFF / WOFF2，误用会导致预览整页白屏（`RangeError: Offset is outside the bounds of the DataView`）。`public/fonts/` 下只放 `.ttf` / `.otf`。
8. **中文支持靠字体栈**：模板的 `FONT_*` 常量（见 `src/theme/fonts.ts`）是**字符串数组**形式的字体栈，末尾挂了 CJK 字体；react-pdf 的 `fontSubstitution` 引擎会自动回退渲染中文。`fontFamily` 必须用数组，逗号分隔的字符串无效。组件里统一用这些常量即可，无需为中文单独选字体。详见 `docs/TEMPLATE_GUIDE.md` §6。

---

## 区块目录约束（7 种固定积木）

`resume/schema.json` 中每个 section 的 `type` 只能取以下 7 种之一：

| type | 用途 |
|---|---|
| `header` | 页首个人信息（姓名、头衔、联系方式、链接），每份简历一个，置顶 |
| `richtext` | 自由段落（个人简介、自我评价等富文本） |
| `timeline` | 时间线条目，通用于工作经历、教育背景、项目经历 |
| `tags` | 标签列表（技能、语言、兴趣等字符串数组） |
| `rated-list` | 带等级的列表（技能熟练度，1–5 级或文字描述） |
| `bullet-list` | 简单要点列表（荣誉、奖项等） |
| `key-value` | 键值对列表（证书编号、其他补充信息） |

这 7 种积木覆盖绝大多数行业简历需求。组合方式灵活，但不能创造目录外的新类型——这是「不抽卡」的核心边界。

---

## 工作流

按以下步骤操作，**顺序不要颠倒**：

1. **读 `schema/block-catalog.md`**：了解 7 种区块的字段形态与使用示例。
2. **编辑 `resume/schema.json`**：按行业需要增删 section、调整顺序、修改 title；每个 section 的 `type` 必须来自区块目录。
3. **填写 `resume/resume.json`**：按 `schema.json` 声明的 section 结构填入实际内容；字段形态参考 `schema/block-catalog.md`。
4. **运行 `npm run validate`**：执行两级 Ajv 校验（元校验 + 数据校验），必须全部通过（exit 0）。
5. **运行 `npm run dev`**：启动 A4 实时预览，让用户在浏览器中确认渲染效果。

---

## 完成定义（DoD）

满足以下全部条件，才视为一次修改完成：

- [ ] `npm run validate` 两级校验全部通过（exit 0）
- [ ] A4 预览渲染正常，无内容溢出页面边界
- [ ] 无跨页截断：条目不在页面中途被切断（`wrap={false}` 已正确应用）
- [ ] TypeScript 编译通过：`npx tsc --noEmit` 无报错（仅涉及代码改动时）
