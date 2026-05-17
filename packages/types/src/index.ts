// 跨端 / 跨服务的领域类型契约
// Payload 自动生成类型会输出到 payload-generated.ts（暂未生成）

export type Mood =
  | 'anxious'
  | 'grateful'
  | 'sad'
  | 'joyful'
  | 'lonely'
  | 'hopeful';

export type LifeStage =
  | 'seeker'      // 慕道友
  | 'new-believer' // 初信者
  | 'growing'     // 成长中
  | 'mature'      // 成熟信徒
  | 'minister';   // 同工 / 牧者

export interface DailyCheckin {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  mood?: Mood;
  gratitudeNote?: string;
  createdAt: string;
}

export interface PrayerRequest {
  id: string;
  userId: string;
  content: string;
  visibility: 'private' | 'circle' | 'public-anon';
  circleId?: string;
  amenCount: number;
  createdAt: string;
}

export interface Circle {
  id: string;
  name: string;
  memberIds: string[];
  createdAt: string;
}

export interface Testimony {
  id: string;
  userId: string; // 可匿名
  content: string;
  audioUrl?: string;
  videoUrl?: string;
  status: 'draft' | 'review' | 'published';
  createdAt: string;
}

// AI 上下文：用户最近输入 / 偏好 / 关怀点
export interface AIContext {
  userId: string;
  recentMoods: Mood[];
  recentTopics: string[];
  lifeStage: LifeStage;
  preferredVoice?: string; // TTS 声线
  updatedAt: string;
}
