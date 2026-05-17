# 旧站迁移计划

> 从旧的 CodeIgniter + jQuery 站点（waw-js.com）迁移到新 monorepo。

## 内容资产

旧站存放的内容主要在 Cloudinary（账号 `kalam`）+ 旧 DB（疑似 MySQL）。

### 媒体
- **保留**：Cloudinary 资产路径不变，新 CMS 引用同样 URL
- **逐步迁移**：新增上传走 Payload Media + 仍写入 Cloudinary

### 数据库迁移脚本
位置：`scripts/migrate-from-legacy.ts`（待创建）

```
旧表 → 新 Payload 集合
────────────────────────────────
devotional_post → devotionals
worship_track   → worship-tracks
nation_prayer   → nations
podcast_ep      → podcast-episodes
blog_article    → blog-posts
users           → users（密码重置）
```

### URL 重定向

旧站路径在新站对应：

| 旧 URL pattern | 新 URL |
|---|---|
| `/devotional/?id=X` | `/daily/[date]` |
| `/worship/?id=X` | `/worship/[slug]` |
| `/podcast/?id=X` | `/vog/[slug]` |
| `/blog/?id=X` | `/vog/[slug]`（博客并入 VOG） |
| `/nation/X` | `/nations/[country]` |
| `/bible/*` | **301 → /** （圣经栏目已移除） |

301 在 Cloudflare Workers 边缘处理，避免新站代码污染。

## 用户迁移

- 旧账号：迁移基本信息（email、昵称、注册时间）
- 密码：**不直接迁移**，首次登录强制走 Magic Link 重置
- 关注 / 订阅 / 收藏：导入到新 DB 对应表

## 灰度计划

| 周次 | 阶段 |
|---|---|
| W11 第 1–3 天 | 新站上线，旧站保留，DNS 主域不动 |
| W11 第 4–7 天 | 邀请 5% 用户体验（邮件 invite） |
| W12 第 1–4 天 | 切 50% 流量到新站，监控错误率 |
| W12 第 5 天 | 100% 切流，旧站只保留 301 重定向 |
| W13+ | 旧站静态归档，CodeIgniter 停服 |

## 监控指标

- 旧站 → 新站 301 命中率
- 用户登录成功率（重置密码完成率）
- 新站 LCP / 错误率 / 崩溃率
- 内容点击量是否回到旧站基线（7 日内）
