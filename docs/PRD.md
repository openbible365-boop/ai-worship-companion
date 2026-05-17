# WAW敬声 PRD · AI 敬拜伴侣

> 版本：v0.1  ·  更新：2026-05-14  ·  状态：草案

---

## 1. 产品定位

**Your AI Worship Companion · 你的 AI 敬拜伴侣**

从「读内容」升级到「过日子」——内容是入口，AI 陪伴与社群粘性是核心。

### 价值三层

```
③ Community  社群层   — 祷告圈、见证、陪伴
② Companion  陪伴层   — AI 个性化、对话、生成
① Content    内容层   — 灵修 / 敬拜 / 祷告 / 博 / 播
```

---

## 2. 范围

### In scope
- 五大内容模块：每日同行 / 敬拜时刻 / 万国祷告 / 同行人 / 福声 VOG
- AI 内核「保罗」：个性化默想、场景祷告、智能推荐、语音助手
- 三端：Web (Next.js)、iOS / Android (Expo / RN)
- Headless CMS（Payload）做内容中台
- 邮箱 / Apple / Google / 手机号登录

### Out of scope（明确不做）
- **圣经在线**（移除）
- **微信小程序 / 公众号**（移除）
- 直播打赏、电商、二手转赠
- 神学裁决、教义生成

---

## 3. 用户人群

| 人群 | 核心场景 | 关键功能 |
|---|---|---|
| 早晨灵修者（25–45） | 通勤前 15 分钟 | 每日同行 + 个性化默想 |
| 职场祷告者（28–50） | 工作间隙快速祷告 | 场景祷告生成 + TTS |
| 家庭信徒（30–60） | 全家睡前 | 家庭模式 + 儿童版 |
| 慕道友 | 想了解 | 慕道路径 + AI 答疑 |
| 教会同工 / 牧者 | 备课找资源 | 主题聚合 + 讲章助手（B 端） |
| 海外华人 | 母语属灵资源 | 多时区推送 + 离线 |

---

## 4. 功能模块

### 4.1 每日同行 Daily Walk
- 今日聚合页：金句 → AI 默想 → 引导祷告 → 一句感恩
- 连续打卡（streak）、灵性日记自动回顾
- AI 个性化：根据近 7 天情绪调整默想角度

### 4.2 敬拜时刻 Worship Moments
- 短视频流（敬拜诗歌 feed）
- 长音频歌单（场景化：通勤 / 睡前 / 工作）
- 跟唱模式：歌词卡拉 OK + 录音
- 现场敬拜直播（重要节期）

### 4.3 万国祷告 Pray for Nations
- 世界地图，本周国家高亮 + 全球祷告人数
- 「我已为 XX 祷告」社交动作
- AI 自动生成国家背景简报

### 4.4 同行人 Companions
- 祷告圈 Prayer Circles：3–8 人小组
- 见证墙 Testimony Wall
- 陪读模式：好友同步灵修进度
- 匿名守望：陌生人代祷池

### 4.5 福声 VOG（含博客）
- 播客化：订阅、章节、进度同步
- 听 / 读 / 看 三态切换
- AI 摘要、AI 朗读

### 4.0 AI 内核「保罗」Paul（贯穿层）
- 散布在每个场景里，不是独立入口
- 能力：场景祷告生成、智能推荐、语音 STT/TTS、见证润色、播客摘要
- 安全护栏：不做神学裁决，所有生成内容标注「AI 辅助」

---

## 5. 多端策略

| 平台 | 角色 | 核心功能 |
|---|---|---|
| **Web + PWA** | 拉新 / SEO / 分享落地 | 博客、见证墙公开版、单篇分享、注册 |
| **iOS / Android** | 日活主战场 | 全功能 + 推送 + 录音 + 实时聊天 |
| **APK 直装** | 大陆 Android 兜底 | 同包独立分发 |

理念：**Web for Discovery, App for Companionship.**

> ❌ 不做微信小程序 / 公众号
> 替代方案：PWA、Web Push、Email Newsletter、播客平台同步、深度链接分享

---

## 6. 技术架构

```
客户端：Next.js 15 (Web)  +  Expo / React Native (iOS / Android)
   │
Edge / BFF：Cloudflare Workers + tRPC
   │
   ├── 内容中台：Payload CMS (TypeScript)
   ├── 业务服务：Node + Drizzle ORM
   └── AI 服务：Claude 4.5 + RAG (Qdrant)
   │
数据层：Postgres + Redis + S3/R2 + Cloudinary
   │
媒体：Mux (视频/音频) + Cloudflare Stream
```

### 关键选型

| 层 | 选型 | 原因 |
|---|---|---|
| Web | Next.js 15 App Router + RSC | SEO + 流式渲染 |
| App | Expo + React Native | 与 Web 复用业务逻辑 |
| API | tRPC | 端到端类型安全 |
| CMS | Payload 3 | TS 原生 + 自托管 + 灵活 |
| DB | Postgres + Drizzle | 关系扎实 + 现代 DX |
| Auth | Clerk 或 Auth.js | 多端 SSO |
| AI | Claude 4.5 Sonnet | 中文质量 + 长上下文 |
| 媒体 | Mux + Cloudinary | 自适应转码 |
| 部署 | Vercel + Fly.io + Cloudflare | 边缘 + 全球低延迟 |
| 监控 | Sentry + PostHog | 错误 + 产品分析 |

---

## 7. 信息架构（路由）

```
/                       首页（今日聚合）
/daily                  每日同行
  /[date]               历史归档
/worship                敬拜时刻
  /feed                 短视频流
  /playlists            歌单
/nations                万国祷告（地图）
  /[country]            国家详情
/companions             同行人
  /circles              祷告圈
  /testimonies          见证墙
/vog                    福声播客
  /[slug]               单集
/blog                   博文（并入 vog）
/app                    App 下载（UA 嗅探）
/about                  关于
```

---

## 8. 登录方式优先级

| 优先级 | 方式 |
|---|---|
| P0 | Email Magic Link |
| P0 | Apple ID / Google |
| P1 | 手机号 OTP（大陆友好） |
| P2 | 微信扫码登录（仅 Web，无小程序） |

---

## 9. 商业化

非营利感为主：

- **奉献支持**（月度小额咖啡）
- **Pro 会员**（AI 次数上限、无限祷告圈、年度信仰年报）
- **B 端授权**（牧者助手、教会订阅）
- **机构合作**（基金会内容共建）

明确不做：硬广、核心内容付费墙、数据出售。

---

## 10. 路线图（12 周）

| 阶段 | 周次 | 交付 |
|---|---|---|
| Phase 0 共识 | W1 | PRD + 设计语言启动 |
| Phase 1 内核 | W2–4 | 内容模型 + CMS + 旧库迁移 |
| Phase 2 内容 MVP | W5–6 | Web：每日同行 + 敬拜 + 万国 + VOG |
| Phase 3 AI 内核 | W7–8 | 个性化默想 + 场景祷告 + 智能歌单 |
| Phase 4 社群层 | W9–10 | 祷告圈 + 见证墙 + 打卡 |
| Phase 5 App | W9–12 并行 | RN 双端 + 推送 + 离线 |
| Phase 6 灰度 | W12 | 旧站 301 重定向 + 监控 |

---

## 11. 关键指标（北极星）

- **DAU / MAU**：> 35%（高粘性内容产品标杆）
- **连续打卡 7 日留存**：> 25%
- **次日推送打开率**：> 18%
- **AI 功能渗透率**：> 40%（每周使用一次以上 AI 功能的用户占比）
- **祷告圈活跃组**：每组每周 ≥ 3 条互动
- **LCP**：< 1.8s（移动 4G）
- **Crash-free rate**：> 99.5%

---

## 12. 风险与不确定

| 风险 | 缓解 |
|---|---|
| AI 输出引发神学争议 | 明确护栏 + 人工复审 + 「AI 辅助」标注 |
| 大陆访问 / 备案合规 | 海外主站 + 大陆通过 APK + Web 镜像 |
| 内容生产能力 | CMS 工作流 + AI 辅助生成草稿 + 社群 UGC |
| 多端同步复杂度 | 单一数据源（CMS）+ 统一 API（tRPC） |
| 旧用户迁移流失 | 双站并行一个月 + 数据完整迁移 + 邀请专属奖励 |
