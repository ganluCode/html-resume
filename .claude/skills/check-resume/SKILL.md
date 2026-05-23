---
name: check-resume
description: 校验简历数据、启动 A4 预览、并指导导出 PDF。当用户想检查简历是否正确、查看预览效果、或导出 PDF 时使用。
---

# 校验与预览简历

检查简历数据、启动预览、指导导出。

## 步骤

### 1. 校验数据

运行 `npm run validate`（两级 Ajv 校验：元 schema + 数据）。

- exit 0 → 数据合法，继续。
- exit 非 0 → 把错误逐条翻译成可读说明，告诉用户出错的文件与字段路径（`path`），
  并建议修正方式。修正只能改 `resume/resume.json` 或 `resume/schema.json`。

### 2. 启动预览

运行 `npm run dev`，告诉用户在浏览器打开（默认 http://localhost:5173）查看 A4 实时预览。
编辑 `resume/` 下的文件保存后预览会自动刷新。

### 3. 检查渲染

提醒用户重点确认：

- 内容是否溢出 A4 页面边界。
- 多页时条目有没有被跨页截断。
- 中文是否正常显示（无方块/缺字）。

### 4. 导出 PDF

在预览页上方工具栏点击「导出 PDF」按钮即可下载。导出的 PDF 与预览一致，为 A4 尺寸。

## 红线

- 修正数据问题时只编辑 `resume/resume.json` 和 `resume/schema.json`。
- 不修改其它代码文件。
