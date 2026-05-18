# Block Catalog — 区块目录

本文件描述 html-resume 支持的全部 7 种区块类型。

`resume/schema.json` 中每个 section 的 `type` 字段必须取自以下 7 个值之一。
对应的 JSON Schema 文件位于 `schema/catalog/<type>.schema.json`。

---

## 1. `header`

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
| `value` | `string` | ✅ | 显示值（如邮箱地址、用户名） |
| `url` | `string` | ❌ | 可点击链接 |

**示例**：

```json
{
  "name": "张三",
  "headline": "全栈工程师",
  "photo": "assets/photo.jpg",
  "contacts": [
    { "label": "Email", "value": "zhangsan@example.com", "url": "mailto:zhangsan@example.com" },
    { "label": "GitHub", "value": "github.com/zhangsan", "url": "https://github.com/zhangsan" }
  ]
}
```

---

## 2. `richtext`

**用途**：自由段落区块，用于个人简介、自我评价等自由文字内容。

**数据结构**：`string` 或 `string[]`（单段或多段）

| 形式 | 说明 |
|------|------|
| `string` | 单段文字 |
| `string[]` | 多段文字，每个元素渲染为一段 |

**示例**：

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

## 3. `timeline`

**用途**：时间线条目区块，适用于工作经历、教育背景、项目经历等一切带时间轴的内容。

**数据结构**：`object[]`（条目数组）

每个条目的字段：

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `title` | `string` | ✅ | 主标题（职位名、学校名、项目名等） |
| `subtitle` | `string` | ❌ | 副标题（公司名、专业名等） |
| `period` | `Period` | ❌ | 时间段 |
| `location` | `string` | ❌ | 地点 |
| `summary` | `string` | ❌ | 简短描述 |
| `highlights` | `string[]` | ❌ | 要点列表（职责、成果等） |

**Period 子对象**：

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `start` | `string` | ❌ | 开始时间（如 "2022-03"） |
| `end` | `string` | ❌ | 结束时间，留空表示至今 |

**示例**：

```json
[
  {
    "title": "高级前端工程师",
    "subtitle": "某科技有限公司",
    "period": { "start": "2021-06", "end": "2024-12" },
    "location": "北京",
    "summary": "负责核心产品前端架构",
    "highlights": [
      "将首屏加载时间优化 40%",
      "主导设计系统从零到一建设"
    ]
  }
]
```

---

## 4. `tags`

**用途**：标签列表区块，适用于技能标签、编程语言、兴趣爱好等。

**数据结构**：`string[]`

| 字段 | 类型 | 说明 |
|------|------|------|
| （数组元素） | `string` | 每个标签的文字 |

**示例**：

```json
["TypeScript", "React", "Node.js", "PostgreSQL", "Docker"]
```

---

## 5. `rated-list`

**用途**：带等级的列表区块，适用于需要表示熟练度的技能列表。

**数据结构**：`object[]`（条目数组）

每个条目的字段：

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `name` | `string` | ✅ | 技能或项目名称 |
| `level` | `integer(1–5)` 或 `string` | ✅ | 等级：整数 1–5，或文字（如 "熟练"、"Expert"） |

**示例**：

```json
[
  { "name": "React", "level": 5 },
  { "name": "Python", "level": 3 },
  { "name": "设计模式", "level": "熟练" }
]
```

---

## 6. `bullet-list`

**用途**：简单要点列表区块，适用于荣誉奖项、活动经历、出版物等不需要时间线的列举内容。

**数据结构**：`string[]`

| 字段 | 类型 | 说明 |
|------|------|------|
| （数组元素） | `string` | 每条要点的文字 |

**示例**：

```json
[
  "2023 年全国编程竞赛一等奖",
  "开源项目 star 数超 2000",
  "校优秀毕业生"
]
```

---

## 7. `key-value`

**用途**：键值对列表区块，适用于证书、语言能力、其他补充信息等。

**数据结构**：`object[]`（条目数组）

每个条目的字段：

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `label` | `string` | ✅ | 键（如 "证书"、"语言"） |
| `value` | `string` | ✅ | 值（如 "PMP"、"英语 CET-6"） |

**示例**：

```json
[
  { "label": "证书", "value": "AWS Solutions Architect Associate" },
  { "label": "语言", "value": "普通话（母语）、英语（流利）" },
  { "label": "驾照", "value": "C1" }
]
```

---

## 汇总表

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

> 若需要增加新的区块类型，需同步：
> 1. 在 `schema/catalog/` 中新增对应 JSON Schema 文件
> 2. 在 `schema/meta.schema.json` 的 `type` 枚举中添加新值
> 3. 在 `src/blocks/` 中实现对应的 React 组件
> 4. 在 `src/blocks/registry.ts` 中注册
> 5. 更新本文件
