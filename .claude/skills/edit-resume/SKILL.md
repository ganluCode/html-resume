---
name: edit-resume
description: 修改已有简历的结构或内容。当用户想增删/重排/重命名 section、修改某段经历、更新技能或其它简历内容时使用。
---

# 修改简历

在已有简历基础上做结构或内容修改。**动手前先阅读仓库根目录的 `AGENTS.md`。**

## 前置阅读

1. `AGENTS.md` —— 协作规则与禁区。
2. 当前 `resume/schema.json`（结构）和 `resume/resume.json`（内容），先了解现状。
3. 如涉及不熟悉的区块类型，查 `schema/block-catalog.md`。

## 判断改哪个文件

| 用户想做的事 | 改的文件 |
|---|---|
| 增加 / 删除 / 重排 / 重命名 section | `resume/schema.json` |
| 修改某段经历、技能、简介等具体内容 | `resume/resume.json` |
| 二者都涉及（如「加一个作品集板块并填内容」） | 两个都改 |

## 关键规则：保持两个文件同步

`schema.json` 的 sections 与 `resume.json` 的顶层 key 必须一一对应：

- **新增 section**：在 `schema.json` 加一项（`id` 唯一、`type` 取自 7 种、设好 `order`），
  同时在 `resume.json` 用相同 `id` 作 key 加上对应 payload。
- **删除 section**：两个文件里都删掉。
- **重排**：只改 `schema.json` 中各 section 的 `order`。
- **改标题**：只改 `schema.json` 中该 section 的 `title`。

## 完成前

1. 运行 `npm run validate`，必须 exit 0。
2. 运行 `npm run dev` 让用户在 A4 预览中确认。

## 红线

- section 的 `type` 只能取区块目录的 7 种，不要发明新类型。
- 只编辑 `resume/resume.json` 和 `resume/schema.json`，不碰其它代码文件。
- 不要替用户编造内容；信息不足时询问用户。
