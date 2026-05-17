# @jswaw/config

跨包共享的工具配置：

- `eslint-base.cjs` — ESLint 基础规则
- TypeScript：直接 `extends "../../tsconfig.base.json"`
- Tailwind：在 `apps/web/tailwind.config.ts` 内联（避免跨端误用）
