# 架构图集 · Mermaid 源码

5 张图，纯文本 Mermaid 源码。可用于：

- **直接看**：复制内容到 [mermaid.live](https://mermaid.live) 立刻渲染
- **嵌入 Markdown**：GitHub / GitLab / Notion / 飞书 都原生支持 Mermaid
- **导出 SVG/PNG**：用 mermaid-cli 一键导出

## 文件清单

| 文件 | 内容 | SVG |
|---|---|---|
| `01-system-overview.mmd` | 系统总体架构 — 客户端到数据层 | ✅ `.svg` |
| `02-data-flow-daily.mmd` | 数据流时序 — 今日灵修生成 | ✅ `.svg` |
| `03-ai-core-paul.mmd` | AI 内核「保罗」— RAG + 红线 + 抽检 | ✅ `.svg` |
| `04-user-journey.mmd` | 用户每日旅程 — 5 个时间段 | ⚠️ journey 类型在 mermaid-cli 渲染有限制；用浏览器或 mermaid.live |
| `05-deployment.mmd` | 部署拓扑 — 三地区域 + 持久层 | ✅ `.svg` |

## 导出 SVG / PNG（演示版）

### 方式 1 · 浏览器渲染（无需安装）

打开 `docs/preview/architecture.html`，每张图都已用 Tailwind 卡片样式渲染好。
**Cmd/Ctrl + P** → "另存为 PDF" → 一份完整的架构演示册。

### 方式 2 · mermaid-cli（最干净的 SVG）

```bash
# 一次性安装
npm install -g @mermaid-js/mermaid-cli

# 单张导出
mmdc -i 01-system-overview.mmd -o 01-system-overview.svg
mmdc -i 01-system-overview.mmd -o 01-system-overview.png -w 2400 -H 1600

# 批量
for f in *.mmd; do
  mmdc -i "$f" -o "${f%.mmd}.svg" -b transparent
done
```

### 方式 3 · 在线工具

[mermaid.live](https://mermaid.live) → 粘贴 `.mmd` 内容 → 右上角 Export PNG/SVG。

## 演示场景

| 场景 | 建议用哪张 |
|---|---|
| 给天使投资人 / 基金会 | 01 + 03（"我们做什么 + AI 是怎么不出错的"） |
| 给技术联合创始人 | 01 + 02 + 05（完整工程视角） |
| 给牧者顾问 | 03 + 04（AI 护栏 + 用户体验） |
| 给运营 / 内容团队 | 04（用户视角） |
| 给基础设施 / SRE | 05（部署 + 容量） |
