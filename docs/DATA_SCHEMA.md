# DATA_SCHEMA.md — 数据结构与 Schema 说明

本文档说明 html-resume 的数据文件结构、7 种区块类型的字段形态，以及如何编辑 `resume/schema.json`。

---

## 1. 两级 Schema 模型

项目使用「两级 schema」保证结构灵活而不失约束：

```
        固定（代码，护栏）                      可变（用户工作文件）
 ┌──────────────────────────────┐      ┌──────────────────────────────┐
 │ schema/meta.schema.json      │ 校验► │ resume/schema.json            │
 │  约束「合法的简历 schema」    │      │  本项目工作 schema：           │
 │  每个 section 必须声明合法   │      │  声明用哪些 section、顺序、    │
 │  type（取自区块目录）         │      │  标题。可增删/重排              │
 └──────────────────────────────┘      └───────────────┬──────────────┘
                                                       │ 校验
                                       ┌───────────────▼──────────────┐
                                       │ resume/resume.json            │
                                       │  简历数据，按工作 schema 校验  │
                                       └──────────────────────────────┘
```

- **`schema/meta.schema.json`**：代码资产，不可修改。定义什么是「合法的简历 schema」。
- **`resume/schema.json`**：用户工作文件，可以增删 section、调整顺序、修改标题。
- **`resume/resume.json`**：用户内容文件，按 `schema.json` 的 section 结构填写数据。

---

## 2. resume/schema.json 结构

工作 schema 的顶层结构如下：

```json
{
  "sections": [
    {
      "id": "header",
      "title": "基本信息",
      "type": "header",
      "order": 0
    },
    {
      "id": "summary",
      "title": "个人简介",
      "type": "richtext",
      "order": 1
    }
  ]
}
```

每个 section 对象的字段：

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `id` | `string` | ✅ | 唯一标识符，用于在 `resume.json` 中查找对应数据 |
| `title` | `string` | ✅ | 在简历中显示的区块标题 |
| `type` | `string` | ✅ | 区块类型，必须取自下方 7 种之一 |
| `order` | `number` | ✅ | 渲染顺序，数字越小越靠前 |

---

## 3. 区块目录 — 7 种积木

`type` 字段只能取以下 7 个值之一。每种 type 对应 `resume.json` 中该 section 的数据形态。

### 3.1 `header` — 个人信息

**用途**：页首个人信息区块，每份简历只应出现一次，通常置顶。

**数据结构**：`object`

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `name` | `string` | ✅ | 姓名 |
| `headline` | `string` | ❌ | 职位头衔或一句话定位 |
| `photo` | `string` | ❌ | 头像图片路径或 URL |
| `contacts` | `Contact[]` | ❌ | 联系方式列表 |

**Contact 子对象**：

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `label` | `string` | ✅ | 标签（如 "Email"、"GitHub"） |
| `value` | `string` | ✅ | 显示值 |
| `url` | `string` | ❌ | 可点击链接 |

```json
{
  "name": "张三",
  "headline": "全栈工程师",
  "contacts": [
    { "label": "Email", "value": "zhangsan@example.com", "url": "mailto:zhangsan@example.com" },
    { "label": "GitHub", "value": "github.com/zhangsan", "url": "https://github.com/zhangsan" }
  ]
}
```

---

### 3.2 `richtext` — 自由段落

**用途**：个人简介、自我评价等自由文字内容。

**数据结构**：`string` 或 `string[]`

```json
"热爱开源，专注于前端性能优化与用户体验设计。"
```

或多段：

```json
[
  "热爱开源，专注于前端性能优化与用户体验设计。",
  "曾主导多个千万级用户产品的架构设计与迭代。"
]
```

---

### 3.3 `timeline` — 时间线条目

**用途**：工作经历、教育背景、项目经历等带时间轴的内容。

**数据结构**：`object[]`

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `title` | `string` | ✅ | 主标题（职位名、学校名、项目名等） |
| `subtitle` | `string` | ❌ | 副标题（公司名、专业名等） |
| `period` | `Period` | ❌ | 时间段 |
| `location` | `string` | ❌ | 地点 |
| `summary` | `string` | ❌ | 简短描述 |
| `highlights` | `string[]` | ❌ | 要点列表 |

**Period 子对象**：`{ start?: string; end?: string }`（如 `"2022-03"`，留空表示至今）

```json
[
  {
    "title": "高级前端工程师",
    "subtitle": "某科技有限公司",
    "period": { "start": "2021-06", "end": "2024-12" },
    "location": "北京",
    "highlights": ["将首屏加载时间优化 40%", "主导设计系统从零到一建设"]
  }
]
```

---

### 3.4 `tags` — 标签列表

**用途**：技能标签、编程语言、兴趣爱好等。

**数据结构**：`string[]`

```json
["TypeScript", "React", "Node.js", "PostgreSQL", "Docker"]
```

---

### 3.5 `rated-list` — 带等级列表

**用途**：需要表示熟练度的技能列表。

**数据结构**：`object[]`

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `name` | `string` | ✅ | 技能名称 |
| `level` | `integer(1–5)` 或 `string` | ✅ | 等级 |

```json
[
  { "name": "React", "level": 5 },
  { "name": "Python", "level": 3 },
  { "name": "设计模式", "level": "熟练" }
]
```

---

### 3.6 `bullet-list` — 简单要点列表

**用途**：荣誉奖项、出版物等不需要时间线的列举内容。

**数据结构**：`string[]`

```json
[
  "2023 年全国编程竞赛一等奖",
  "开源项目 star 数超 2000",
  "校优秀毕业生"
]
```

---

### 3.7 `key-value` — 键值对列表

**用途**：证书、语言能力、其他补充信息。

**数据结构**：`object[]`

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `label` | `string` | ✅ | 键 |
| `value` | `string` | ✅ | 值 |

```json
[
  { "label": "证书", "value": "AWS Solutions Architect Associate" },
  { "label": "语言", "value": "普通话（母语）、英语（流利）" }
]
```

---

## 4. 区块类型汇总

| type | 数据形态 | 典型用途 |
|------|----------|----------|
| `header` | `object` | 姓名、联系方式、头像 |
| `richtext` | `string \| string[]` | 个人简介、自我评价 |
| `timeline` | `object[]` | 工作经历、教育、项目 |
| `tags` | `string[]` | 技能标签、兴趣 |
| `rated-list` | `object[]`（name + level） | 技能熟练度 |
| `bullet-list` | `string[]` | 荣誉、奖项 |
| `key-value` | `object[]`（label + value） | 证书、语言能力 |

---

## 5. 如何编辑 resume/schema.json

### 5.1 添加新 section

在 `sections` 数组中追加一个对象，`type` 必须取自上方 7 种之一：

```json
{
  "id": "certificates",
  "title": "资质证书",
  "type": "key-value",
  "order": 6
}
```

然后在 `resume/resume.json` 中对应的 `id` 下填写数据：

```json
{
  "certificates": [
    { "label": "证书", "value": "PMP 项目管理专业人士" }
  ]
}
```

### 5.2 删除 section

从 `sections` 数组中移除对应对象即可。`resume.json` 中多余的字段不影响校验。

### 5.3 调整顺序

修改各 section 的 `order` 字段（数字越小越靠前）。`order` 值不必连续。

### 5.4 修改标题

直接修改 section 的 `title` 字段，即可改变简历中显示的区块标题。

### 5.5 校验

每次编辑后运行：

```bash
npm run validate
```

若工作 schema 违反元 schema 约束（例如 `type` 不在枚举中），校验会明确指出错误位置。

---

## 6. 元 Schema 约束（护栏）

`schema/meta.schema.json` 是代码资产，约束「合法的简历 schema 能长什么样」：

- `sections` 数组至少 1 个元素
- 每个 section 必须有 `id`、`title`、`type`、`order` 四个字段
- `type` 只能取 7 种枚举值之一
- section 对象不允许出现额外字段

**不要修改 `schema/meta.schema.json`**。扩展区块目录（添加第 8 种 type）是代码级改动，需同步修改元 schema、实现区块组件、并在 `src/blocks/registry.ts` 注册。
