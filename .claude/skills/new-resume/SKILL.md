---
name: new-resume
description: 从零创建一份新简历。当用户想做一份新简历、开始写简历、或基于某个行业模板起步时使用。流程包括选择行业预设、对话式收集信息、填充 resume/schema.json 与 resume/resume.json、校验并预览。
---

# 创建新简历

帮助用户从零创建一份结构化简历。**动手前先完整阅读仓库根目录的 `AGENTS.md` 协作契约。**

## 前置阅读

1. `AGENTS.md` —— 协作规则与禁区。
2. `schema/block-catalog.md` —— 7 种区块的字段形态与示例。

## 步骤

### 1. 选择行业预设

列出 `schema/presets/` 下的预设让用户挑选：

| 预设 | 适用 |
|---|---|
| `general` | 通用 |
| `software-engineer` | 软件工程师 |
| `designer` | 设计师 |
| `academic` | 学术 / 科研 |
| `new-grad` | 应届生 |

推荐运行 `npm run new-resume`（交互式 CLI，会把所选预设复制为 `resume/schema.json`
并生成 `resume/resume.json` 骨架）。若 `resume/` 下已有文件，先与用户确认是否覆盖。

### 2. 对话式收集信息

按 `resume/schema.json` 里声明的 section，**逐个 section** 向用户提问收集内容。
不要让用户一次性提供全部信息；信息不足时继续追问。

### 3. 写入数据

只编辑这两个文件：

- `resume/schema.json` —— 结构：`{ "sections": [{ id, title, type, order }] }`。
  如需增删 section、调顺序、改标题在此改；`type` 只能取 7 种区块类型。
- `resume/resume.json` —— 内容：`{ "<sectionId>": <payload> }`。
  payload 形态由该 section 的 `type` 决定（详见 `schema/block-catalog.md`）：

  | type | payload 形态 |
  |---|---|
  | `header` | object：`{ name, headline?, photo?, contacts?[] }` |
  | `richtext` | `string` 或 `string[]` |
  | `timeline` | object[]：`{ title, subtitle?, period?, location?, summary?, highlights?[] }` |
  | `tags` | `string[]` |
  | `rated-list` | object[]：`{ name, level }`（level 为 1–5 或文字） |
  | `bullet-list` | `string[]` |
  | `key-value` | object[]：`{ label, value }` |

  `resume.json` 的每个顶层 key 必须对应 `schema.json` 中某个 section 的 `id`。

### 4. 校验

运行 `npm run validate`，必须 exit 0。报错时按 `path` 与提示修正 `resume.json` / `schema.json`。

### 5. 预览

运行 `npm run dev`，让用户在浏览器的 A4 预览中确认效果。导出 PDF 用预览页工具栏的按钮。

## 红线

- section 的 `type` 只能取区块目录的 7 种，**不要发明新类型**。
- **只编辑** `resume/resume.json` 和 `resume/schema.json`，不碰其它代码文件。
- **不要替用户编造**工作经历、数字或成果；信息不够就继续问用户。
