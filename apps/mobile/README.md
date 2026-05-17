# @jswaw/mobile

Expo + React Native (新架构 New Architecture)·iOS / Android 双端。

## 开发

```bash
pnpm install
pnpm --filter @jswaw/mobile dev    # 启动 Metro
pnpm --filter @jswaw/mobile ios    # 构建并运行 iOS 模拟器
pnpm --filter @jswaw/mobile android
```

## 发布

使用 EAS Build / Submit：

```bash
npx eas build --platform all
npx eas submit
```

## 与 Web 复用

- 业务模型 / 类型：`packages/types`
- 跨端可复用组件：`packages/ui`（React Native Web 兼容）
- API 客户端：直接调 BFF（tRPC client）

## 原生能力

- 推送：Expo Notifications（APNs / FCM）
- 音频录制：`expo-av`
- 离线缓存：MMKV
- 深度链接：`scheme: jswaw://` + Universal Links
