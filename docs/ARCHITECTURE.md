# 技术架构详解

## 顶层视图

```
┌────────────────────────────────────────────────────────────────┐
│                       Clients 客户端                            │
│   Web (Next.js 15)      │   iOS / Android (Expo + RN)          │
│   PWA + Service Worker  │   Native modules: push, audio, etc.  │
└──────────────────────────────┬─────────────────────────────────┘
                               │ HTTPS / WSS
                ┌──────────────▼──────────────┐
                │   Edge Layer (Cloudflare)    │
                │   - Workers (rate-limit)     │
                │   - KV cache                 │
                │   - WAF                      │
                └──────────────┬──────────────┘
                               │
                ┌──────────────▼──────────────┐
                │   BFF / API (tRPC)           │
                │   - Auth middleware          │
                │   - Routers per module       │
                └──────────────┬──────────────┘
                               │
       ┌───────────────────────┼───────────────────────┐
       ▼                       ▼                       ▼
┌─────────────┐         ┌─────────────┐         ┌─────────────┐
│ Content     │         │ Business    │         │ AI Service  │
│ (Payload)   │         │ (Drizzle)   │         │ (Claude)    │
│             │         │             │         │ + Qdrant    │
│ Devotional  │         │ Users       │         │ RAG store   │
│ Worship     │         │ Circles     │         │             │
│ Podcast     │         │ Testimony   │         │             │
│ Blog        │         │ Checkin     │         │             │
└──────┬──────┘         └──────┬──────┘         └──────┬──────┘
       │                       │                       │
       └───────────┬───────────┴───────────┬───────────┘
                   ▼                       ▼
            ┌─────────────┐         ┌─────────────┐
            │ Postgres    │         │ Redis       │
            │ (Neon/RDS)  │         │ (Upstash)   │
            └─────────────┘         └─────────────┘
                   │
       ┌───────────┴───────────┐
       ▼                       ▼
┌─────────────┐         ┌─────────────┐
│ S3 / R2     │         │ CDN: Mux    │
│ (raw blobs) │         │ Cloudinary  │
└─────────────┘         └─────────────┘
```

## Monorepo 结构

```
jswaw/
├── apps/
│   ├── web/                Next.js 15 (App Router, RSC)
│   ├── mobile/             Expo + React Native
│   └── cms/                Payload CMS
├── packages/
│   ├── ui/                 跨端共享组件（React Native Web 兼容）
│   ├── config/             eslint / tsconfig / tailwind 共享
│   └── types/              共享 TypeScript 类型
├── docs/                   PRD / 架构 / 设计规范
├── scripts/                数据迁移 / 工具脚本
├── turbo.json              Turborepo 任务编排
├── pnpm-workspace.yaml
└── package.json
```

## 模块边界

- **apps/web**：仅做展示与交互，业务逻辑下沉到 BFF
- **apps/mobile**：与 web 共享 `packages/ui` 中"可跨端组件"，原生能力（推送、音频录制）走 native module
- **apps/cms**：唯一的内容写入点，对外暴露 REST + GraphQL
- **packages/types**：所有跨端 / 跨服务的类型契约都放这里

## 数据流示例：今日灵修

```
User opens app
  ↓
Web/App requests GET /api/daily?date=today
  ↓
Edge Worker → check KV cache (5min TTL)
  ↓ (miss)
tRPC router `daily.today`
  ↓
1. Query Payload for today's devotional content
2. Query Drizzle for user's recent checkins & mood
3. Call Claude with personalization context → generate meditation angle
4. Compose response
  ↓
Cache to KV (key includes userId hash for personalized cache)
  ↓
Return to client
```

## 安全边界

- 所有 AI 输出经过 `safetyFilter` 中间件，拦截神学裁决类响应
- CMS 内容发布走两级审核（编辑 → 主编）
- 用户 UGC（见证、祷告圈）默认对组内可见，发布到公开见证墙需审核
- Cookie：`HttpOnly` + `Secure` + `SameSite=Lax`，30 天过期
- API：所有写操作走 CSRF token + rate limit（per IP + per user）
