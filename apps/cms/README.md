# @jswaw/cms

Payload CMS 3 (TypeScript-native) · 内容中台。

## 集合 Collections

- `users` 编辑者
- `media` 媒体
- `devotionals` 每日灵修
- `worship-tracks` 敬拜诗歌
- `nations` 万国祷告国家档案
- `podcast-episodes` 福声 VOG 播客
- `blog-posts` 博文

## 开发

```bash
cp .env.example .env
pnpm install
pnpm --filter @jswaw/cms dev
```

访问 http://localhost:3001/admin 创建第一个 admin。

## 类型生成

```bash
pnpm --filter @jswaw/cms generate:types
```

类型输出到 `packages/types/src/payload-generated.ts`，供 web/mobile 共享。
