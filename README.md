# html-resume

> 开源 A4 PDF 简历制作器，由 Claude Code / Codex 驱动，数据结构化，一键导出 A4 PDF。

**注意：本项目导出的产物是 A4 PDF 文件，而非 HTML 网页。**

---

## 项目简介

html-resume 是一个开源简历制作器，核心设计目标是让 AI（Claude Code、Codex 等）能够安全、
可预测地帮助用户填写和调整简历内容，而不会因为 AI 的「自由发挥」导致结构混乱。

**核心特性：**

- **数据与表现分离**：简历内容存放在 `resume/resume.json`，结构定义在 `resume/schema.json`，渲染由固定模板负责
- **两级 schema 护栏**：元 schema 约束工作 schema，工作 schema 约束简历数据，AI 只能在约束范围内操作
- **7 种区块积木**：`header`、`richtext`、`timeline`、`tags`、`rated-list`、`bullet-list`、`key-value`，覆盖绝大多数行业需求
- **所见即 PDF**：基于 `@react-pdf/renderer`，浏览器预览与导出 PDF 使用同一棵渲染树，A4 尺寸严格一致
- **5 套行业预设**：通用、软件工程师、设计师、学术/科研、应届生

---

## 快速开始

```bash
# 1. 克隆仓库并安装依赖
git clone <repo-url>
cd html-resume
npm install

# 2. 选择行业预设，生成简历骨架
npm run new-resume

# 3. 启动 A4 实时预览（默认 http://localhost:5173）
npm run dev

# 4. 与 AI 对话填写内容（示例）
#    「我是软件工程师，把项目经历放在工作经历前面」 → 修改 resume/schema.json
#    「把这段工作经历填进去」                        → 修改 resume/resume.json

# 5. 校验数据（两级 Ajv 校验，CI/pre-commit 可用）
npm run validate

# 6. 在预览页点击「导出 PDF」按钮，下载 A4 PDF 文件
```

---

## 与 AI 协作

与 Claude Code、Codex 等 AI 助手协作时，请让 AI 优先阅读 **[AGENTS.md](./AGENTS.md)**。

`AGENTS.md` 是本项目的 AI 协作契约，定义了：

- **AI 可以修改的文件**：`resume/resume.json`（内容）、`resume/schema.json`（结构）、`src/theme/tokens.ts`（外观令牌）
- **禁止事项**：不得发明 7 种区块目录以外的新类型，不得修改元 schema 和区块/模板实现
- **工作流步骤**：读区块目录 → 编辑 schema → 填写内容 → validate → dev 预览
- **完成定义（DoD）**：`npm run validate` 通过 + A4 预览无溢出 + 无跨页截断

---

## 目录结构

```
html-resume/
├── AGENTS.md              # AI 协作契约（AI 工作前必读）
├── README.md              # 本文件
├── resume/                # ★ 用户/AI 编辑区
│   ├── schema.json        #   简历结构（由预设复制，可增删 section）
│   └── resume.json        #   简历内容（按 schema.json 校验）
├── schema/                # 固定护栏（不要修改）
│   ├── meta.schema.json   #   元 schema
│   ├── block-catalog.md   #   区块目录文档
│   └── presets/           #   5 套行业预设
├── src/                   # 应用源码
│   ├── blocks/            #   7 种区块实现
│   ├── templates/         #   渲染模板
│   └── theme/             #   设计令牌
├── scripts/               # CLI 工具
│   ├── validate.mjs       #   两级校验脚本
│   └── new-resume.mjs     #   预设选择与骨架生成
├── examples/              # 示例简历数据
└── docs/                  # 文档
    ├── DATA_SCHEMA.md     #   区块目录与 schema 编辑说明
    ├── TEMPLATE_GUIDE.md  #   模板扩展与 A4 分页清单
    └── STITCH_IMPORT.md   #   Stitch 设计导入流程
```

---

## 文档

| 文档 | 说明 |
|---|---|
| [AGENTS.md](./AGENTS.md) | AI 协作契约：可编辑文件、禁止事项、工作流、完成定义 |
| [docs/DATA_SCHEMA.md](./docs/DATA_SCHEMA.md) | 区块目录详解、7 种 type 字段形态、如何编辑 schema |
| [docs/TEMPLATE_GUIDE.md](./docs/TEMPLATE_GUIDE.md) | 新增模板、扩展区块目录、A4 分页测试清单 |
| [docs/STITCH_IMPORT.md](./docs/STITCH_IMPORT.md) | Stitch 设计产物 → 设计令牌 + 模板映射流程 |
| [schema/block-catalog.md](./schema/block-catalog.md) | 区块目录原始定义（AI 工作前必读） |

---

## 技术栈

| 依赖 | 用途 |
|---|---|
| Vite + React 18 + TypeScript | 前端构建与开发服务器 |
| `@react-pdf/renderer` | A4 PDF 渲染、浏览器预览与导出 |
| `ajv` / `ajv-formats` | JSON Schema 两级校验 |
| Noto Sans SC | 中文字体（CJK 子集） |

---

## 许可证

MIT
