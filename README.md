# 同行 Tongxing · AI Worship Companion

> 从「读内容」到「过日子」 —— 你的 AI 敬拜伴侣。
> **一个独立的新产品**（工作代号「同行」，正式命名待定）。

## 这是什么

本项目是一个面向**华语基督徒**的 AI 敬拜伴侣应用，分为 Web + iOS + Android 三端。
核心命题：**AI 把通用内容变成"为你说的话"，社群把"独自灵修"变成"有人同行"**。

**重要**：本项目与 waw-js.com 旧站**不是**翻新关系，是一个完全独立的新产品立项。
旧站的内容资产（部分）可以迁移作为冷启动内容，但产品定位、功能、技术架构、商业模式都是重新设计的。

## 项目落地的第一步

**👉 [experiments/00-ai-core-validation/](./experiments/00-ai-core-validation/)** — AI 内核验证 sprint。

在动任何 App / CMS / 设计之前，先用 3–5 天、不到 $20 验证整个产品的核心假设：
**Claude 真的能生成让信徒认可的、有温度的、神学上不出错的个性化默想吗？**

如果不行，整个项目不应该启动。

```bash
cd experiments/00-ai-core-validation && npm install && npm run generate
```

## 战略文档（必读）

| 文档 | 内容 |
|---|---|
| [`docs/VISION.md`](./docs/VISION.md) | 定位、命名、人群、市场、护城河 |
| [`docs/OPERATIONS.md`](./docs/OPERATIONS.md) | 内容生产、社群治理、增长、留存 |
| [`docs/BUSINESS_PLAN.md`](./docs/BUSINESS_PLAN.md) | 商业模式、成本、团队、风险、12 月里程碑 |
| [`docs/PRD.md`](./docs/PRD.md) | 产品需求文档 v0.1 |
| [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) | 技术架构详解 |
| [`docs/DESIGN.md`](./docs/DESIGN.md) | 设计语言规范 |
| [`docs/MIGRATION.md`](./docs/MIGRATION.md) | 旧站内容资产迁移（可选） |

## 仓库结构

```
jswaw/
├── apps/
│   ├── web/        Next.js 15 (App Router + RSC) — 拉新 / SEO / 公开内容
│   ├── mobile/     Expo + React Native — iOS / Android 主战场
│   └── cms/        Payload CMS 3 — 内容中台
├── packages/
│   ├── ui/         跨端共享 UI tokens / 组件
│   ├── types/      共享 TypeScript 类型契约
│   └── config/     ESLint / TS / Tailwind 共享配置
├── docs/
│   ├── PRD.md          产品需求文档（v0.1）
│   └── ARCHITECTURE.md 技术架构详解
├── scripts/        数据迁移 / 自动化脚本（占位）
├── turbo.json      Turborepo 任务编排
└── pnpm-workspace.yaml
```

## 五大模块（不含圣经在线）

| 模块 | 路由 / Slug |
|---|---|
| 每日同行 Daily Walk | `/daily` |
| 敬拜时刻 Worship Moments | `/worship` |
| 万国祷告 Pray for Nations | `/nations` |
| 同行人 Companions | `/companions` |
| 福声 VOG（含博文） | `/vog` |

贯穿所有模块的 AI 内核：**「保罗」Paul**（个性化默想、场景祷告、智能推荐、语音助手）。

## 多端策略（不做微信生态）

- **Web + PWA** — 拉新 / SEO / 分享落地
- **iOS / Android (Expo)** — 日活主战场，推送 / 离线 / 录音
- **APK 直装** — 大陆 Android 兜底

> ❌ 微信小程序 / 公众号：不做
> 替代：PWA、Web Push、Email Newsletter、播客平台同步、深度链接

## 快速开始

### 前置

- Node.js ≥ 20.11（见 `.nvmrc`）
- pnpm ≥ 9（`corepack enable && corepack prepare pnpm@9.12.0 --activate`）
- Postgres（CMS + 业务库），建议本地用 Docker

### 安装

```bash
corepack enable
pnpm install
```

### 启动各端

```bash
# 全部并行
pnpm dev

# 或单独：
pnpm --filter @jswaw/web dev      # http://localhost:3000
pnpm --filter @jswaw/cms dev      # http://localhost:3001/admin
pnpm --filter @jswaw/mobile dev   # Expo Metro
```

### 环境变量

复制 `.env.example` 为 `.env`：

```bash
cp apps/web/.env.example apps/web/.env.local
cp apps/cms/.env.example apps/cms/.env
```

## 技术栈速览

| 层 | 选型 |
|---|---|
| Web | Next.js 15 App Router + RSC + Tailwind |
| App | Expo SDK 52 + React Native 0.76 (新架构) |
| CMS | Payload 3 (TS-native) + Postgres |
| API | tRPC (规划中) |
| AI | Claude 4.5 Sonnet + Qdrant (RAG) |
| Auth | Auth.js / Clerk（待选） |
| 媒体 | Mux (视频/音频) + Cloudinary (图) |
| 部署 | Vercel + Fly.io + Cloudflare |
| 监控 | Sentry + PostHog |

## 文档

- [产品需求文档](./docs/PRD.md)
- [技术架构](./docs/ARCHITECTURE.md)

## 路线图

详见 `docs/PRD.md` 第 10 节，分为 6 个 Phase / 共 12 周。

## License

Proprietary · © JingSheng Community
