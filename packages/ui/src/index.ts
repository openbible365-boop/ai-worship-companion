// 跨端共享组件入口
// 凡是 web 与 mobile 都用到的纯展示组件放这里
// 实现时优先使用：react-native + react-native-web，或纯样式无组件层

export const TOKEN_COLORS = {
  primary: '#3a57c4',
  primaryDark: '#2e46a5',
  accent: '#c9956b',
  bgLight: '#fdfaf5',
  bgDark: '#12141a',
  fgLight: '#1a2552',
  fgDark: '#ececf0',
} as const;

export const TOKEN_SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
} as const;

export const TOKEN_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;
