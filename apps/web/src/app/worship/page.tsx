'use client';

import { useState } from 'react';
import Link from 'next/link';

const NAV = [
  { href: '/daily', label: '每日同行' },
  { href: '/worship', label: '敬拜时刻' },
  { href: '/nations', label: '万国祷告' },
  { href: '/companions', label: '同行人' },
  { href: '/vog', label: '福声 VOG' },
] as const;

const SCENES = [
  { id: 'anxious', label: '焦虑时' },
  { id: 'commute', label: '通勤路上' },
  { id: 'sleep', label: '睡前' },
  { id: 'sorrow', label: '悲伤' },
  { id: 'grateful', label: '感恩' },
  { id: 'family', label: '陪娃' },
];

const PLAYLISTS = {
  anxious: { title: '焦弱时听', count: 8, duration: 32, accent: 'from-accent-700/40 to-accent-500/20' },
  commute: { title: '通勤的 30 分钟', count: 6, duration: 28, accent: 'from-primary-700/40 to-primary-500/20' },
  sleep: { title: '睡前的安静', count: 10, duration: 45, accent: 'from-purple-700/40 to-purple-500/20' },
  sorrow: { title: '伤心时的诗篇', count: 12, duration: 38, accent: 'from-slate-700/40 to-slate-500/20' },
  grateful: { title: '感恩的旋律', count: 9, duration: 33, accent: 'from-emerald-700/40 to-emerald-500/20' },
  family: { title: '亲子敬拜', count: 7, duration: 24, accent: 'from-amber-700/40 to-amber-500/20' },
} as const;

export default function WorshipPage() {
  const [activeScene, setActiveScene] = useState<keyof typeof PLAYLISTS>('anxious');
  const [playing, setPlaying] = useState(true);
  const [tab, setTab] = useState<'recommend' | 'following' | 'newest'>('recommend');

  const playlist = PLAYLISTS[activeScene];

  return (
    <div className="min-h-screen text-white" style={{ background: '#0a0a0f' }}>
      <header className="fixed top-0 z-30 w-full border-b border-white/10 backdrop-blur" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-white text-ink font-serif text-lg font-bold">敬</div>
            <div className="text-sm font-semibold tracking-wider">WAW 敬声</div>
          </Link>
          <nav className="hidden gap-1 text-sm md:flex">
            {NAV.map((item) => {
              const active = item.href === '/worship';
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    active
                      ? 'rounded-full bg-white/10 px-4 py-2 font-medium'
                      : 'rounded-full px-4 py-2 text-white/60 hover:bg-white/5'
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <button className="rounded-full border border-white/15 px-4 py-2 text-sm hover:bg-white/5">
            切换深色
          </button>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 px-6 pb-12 pt-24 lg:grid-cols-[1fr_22rem]">
        {/* 短视频敬拜流 */}
        <section className="space-y-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs tracking-[0.3em] text-accent-400">WORSHIP MOMENTS</p>
              <h1 className="mt-1 font-serif text-4xl">敬拜时刻</h1>
              <p className="mt-1 text-sm text-white/50">滑动浏览，让诗歌带你进入敬拜。</p>
            </div>
            <div className="flex gap-2 text-xs">
              {(
                [
                  ['recommend', '推荐'],
                  ['following', '关注'],
                  ['newest', '最新'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={
                    tab === id
                      ? 'rounded-full bg-white px-3 py-1.5 font-medium text-ink'
                      : 'rounded-full border border-white/15 px-3 py-1.5 text-white/60'
                  }
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* 视频卡 - 当前播放 */}
          <article
            className="relative aspect-[9/12] overflow-hidden rounded-3xl"
            style={{
              background: 'radial-gradient(circle at 30% 20%, #6b4f8a 0%, #2d1b4e 60%, #0a0a0f 100%)',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-24 right-4 flex flex-col items-center gap-5">
              <button className="flex flex-col items-center gap-1">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-white/10 backdrop-blur">♥</div>
                <span className="text-xs">2.4k</span>
              </button>
              <button className="flex flex-col items-center gap-1">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-white/10 backdrop-blur">💬</div>
                <span className="text-xs">84</span>
              </button>
              <button className="flex flex-col items-center gap-1">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-white/10 backdrop-blur">↗</div>
                <span className="text-xs">分享</span>
              </button>
              <button className="flex flex-col items-center gap-1">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-accent-500/80 backdrop-blur">🎤</div>
                <span className="text-xs">跟唱</span>
              </button>
            </div>
            <div className="absolute bottom-0 left-0 right-20 p-6">
              <div className="mb-4 space-y-1 font-serif text-2xl leading-snug text-white/90">
                <p>主，你是我心中渴慕</p>
                <p className="text-white">在 你 里 面 我 得 安 息</p>
                <p className="text-white/40">在 你 里 面 我 不 再 挂 虑</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-white/20 backdrop-blur text-sm">🎤</div>
                <div className="min-w-0">
                  <div className="truncate font-semibold">心中渴慕</div>
                  <div className="text-xs text-white/60">小羊诗歌 · @WawWorship</div>
                </div>
                <button className="ml-2 rounded-full border border-white/30 px-3 py-1 text-xs">+ 关注</button>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
              <div className="h-full w-1/3 bg-white" />
            </div>
          </article>

          {/* 视频卡 - 下一首 */}
          <article
            className="relative aspect-[9/12] overflow-hidden rounded-3xl"
            style={{
              background:
                'radial-gradient(circle at 70% 50%, #c9956b 0%, #5a3f25 50%, #0a0a0f 100%)',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />
            <div className="absolute inset-0 grid place-items-center">
              <button className="grid h-20 w-20 place-items-center rounded-full bg-white/20 backdrop-blur transition hover:scale-110">
                ▶
              </button>
            </div>
            <div className="absolute bottom-0 left-0 right-20 p-6">
              <div className="font-serif text-2xl">恩典之路</div>
              <div className="mt-1 text-sm text-white/60">天韵合唱团 · 3 分 24 秒</div>
            </div>
          </article>
        </section>

        {/* 右侧 */}
        <aside className="space-y-4">
          <div className="rounded-3xl bg-white/5 p-6 backdrop-blur">
            <h3 className="font-serif text-xl">场景化歌单</h3>
            <p className="mt-1 text-xs text-white/50">告诉 AI 你现在的心情</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SCENES.map((s) => {
                const active = activeScene === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => setActiveScene(s.id as keyof typeof PLAYLISTS)}
                    className={
                      active
                        ? 'rounded-full bg-accent-500/20 px-3 py-1.5 text-xs text-accent-400'
                        : 'rounded-full bg-white/5 px-3 py-1.5 text-xs hover:bg-white/10'
                    }
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className={`rounded-3xl bg-gradient-to-br ${playlist.accent} p-6 backdrop-blur transition-all`}>
            <div className="text-xs tracking-[0.3em] text-accent-400">NOW PLAYING</div>
            <h3 className="mt-2 font-serif text-2xl">{playlist.title}</h3>
            <div className="mt-1 text-sm text-white/60">
              {playlist.count} 首 · 共 {playlist.duration} 分钟
            </div>

            <div className="mt-5 flex items-center gap-2">
              <span className="text-xs text-white/40">1:24</span>
              <div className="h-1 flex-1 rounded-full bg-white/10">
                <div className="h-full w-1/3 rounded-full bg-white" />
              </div>
              <span className="text-xs text-white/40">4:12</span>
            </div>

            <div className="mt-4 flex items-center justify-center gap-6">
              <button className="text-white/60 hover:text-white">⏮</button>
              <button
                onClick={() => setPlaying(!playing)}
                className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink"
              >
                {playing ? '❚❚' : '▶'}
              </button>
              <button className="text-white/60 hover:text-white">⏭</button>
            </div>
          </div>

          <div className="rounded-3xl bg-white/5 p-6 backdrop-blur">
            <h3 className="font-serif text-lg">接下来</h3>
            <div className="mt-3 space-y-3 text-sm">
              {[
                { title: '主，是我所要', dur: '3:18', grad: 'from-purple-500 to-pink-500' },
                { title: '安静（祢从未离开）', dur: '4:02', grad: 'from-blue-500 to-cyan-500' },
                { title: '深触我心', dur: '5:11', grad: 'from-emerald-500 to-teal-500' },
              ].map((t) => (
                <div key={t.title} className="flex items-center gap-3">
                  <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${t.grad} text-white`}>♪</div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate">{t.title}</div>
                    <div className="text-xs text-white/50">{t.dur}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
