'use client';

import { useState } from 'react';
import { SiteHeader } from '@/components/SiteHeader';

type Mode = 'listen' | 'read' | 'watch';

const EPISODES = [
  {
    no: 'EP.41',
    title: '安息日不是奖励，是必需',
    who: '林师母 · 19 分钟',
    tags: ['安息', '家庭', '实践'],
    grad: 'from-primary-500 to-primary-900',
  },
  {
    no: 'EP.40',
    title: '从慕道到受洗：一位设计师的两年',
    who: '访谈：Sandy · 34 分钟',
    tags: ['见证', '慕道'],
    grad: 'from-emerald-500 to-emerald-900',
  },
  {
    no: 'EP.39',
    title: '当孩子对信仰说"不"',
    who: '陈牧师 + 三位父母圆桌 · 41 分钟',
    tags: ['家庭', '青少年'],
    grad: 'from-rose-500 to-rose-900',
  },
  {
    no: 'EP.38',
    title: '职场上的我和教会里的我，是同一个人吗？',
    who: '主持 + 大厂工程师小组 · 28 分钟',
    tags: ['职场', '身份'],
    grad: 'from-amber-500 to-amber-900',
  },
];

const TRANSCRIPT = `[03:21] 主持：你这周还好吗？这个问题，是我们栏目的开场白，已经持续了 42 期。
我问的不只是"还好"，是想知道你有没有允许自己说"不太好"。

[03:58] 林师母：我这周确实不太好。星期一开始就在和儿子争辩他要不要去补习班...

[04:30] 主持：你现在听这段话，可能正在通勤、做家务、或者躺在床上...
我想说的是：你"想躺平"这件事本身，不是软弱，也不是罪。它是身体在告诉你...`;

export default function VogPage() {
  const [mode, setMode] = useState<Mode>('listen');
  const [playing, setPlaying] = useState(true);
  const [activeChapter, setActiveChapter] = useState(1);
  const [speed, setSpeed] = useState(1);

  return (
    <>
      <SiteHeader active="/vog" />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <section className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.3em] text-primary-500">VOICE OF GRACE</p>
            <h1 className="mt-2 font-serif text-4xl md:text-5xl">福声 VOG</h1>
            <p className="mt-2 text-ink/60">听·读·看 三态切换。让福音随你而行。</p>
          </div>
          <div className="flex gap-2 text-sm">
            <button className="rounded-full bg-ink px-4 py-2 text-cream">订阅</button>
            <button className="rounded-full border border-ink/15 px-4 py-2 hover:bg-ink/5">Apple Podcasts</button>
            <button className="rounded-full border border-ink/15 px-4 py-2 hover:bg-ink/5">Spotify</button>
          </div>
        </section>

        {/* 播放器 */}
        <article className="mt-8 overflow-hidden rounded-3xl bg-gradient-to-br from-accent-700 to-accent-500 text-cream shadow-card">
          <div className="grid gap-6 p-8 md:grid-cols-[14rem_1fr] md:p-10">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-primary-900 to-primary-500">
              <div className="absolute inset-0 grid place-items-center">
                <div className="font-serif text-5xl">EP.42</div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-black/40 p-3 text-center text-xs backdrop-blur">
                当生活让你只想躺平
              </div>
            </div>
            <div className="flex flex-col">
              <div className="text-xs uppercase tracking-[0.3em] text-cream/60">EP.42 · 当前播放</div>
              <h2 className="mt-2 font-serif text-3xl md:text-4xl">当生活让你只想躺平</h2>
              <p className="mt-2 text-cream/80">陈牧师 × 心理咨询师 林老师 · 27 分钟</p>

              {/* 三态切换 */}
              <div className="mt-5 inline-flex self-start rounded-full bg-white/10 p-1">
                {(
                  [
                    ['listen', '🎧 听'],
                    ['read', '📖 读'],
                    ['watch', '🎥 看'],
                  ] as const
                ).map(([id, label]) => {
                  const active = mode === id;
                  return (
                    <button
                      key={id}
                      onClick={() => setMode(id)}
                      className={
                        active
                          ? 'rounded-full bg-cream px-4 py-1.5 text-sm font-medium text-ink'
                          : 'rounded-full px-4 py-1.5 text-sm text-cream/70 hover:bg-white/10'
                      }
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* 三态内容 */}
              {mode === 'listen' && (
                <>
                  <div className="mt-6 flex h-12 items-center gap-0.5">
                    {[3, 5, 8, 6, 10, 7, 4, 9, 6, 3, 7, 5, 4, 9, 6, 2, 8, 5, 7, 4].map((h, i) => (
                      <span
                        key={i}
                        className={
                          'w-1 rounded-full ' + (i < 9 ? 'bg-cream' : 'bg-cream/30')
                        }
                        style={{ height: `${h * 4}px` }}
                      />
                    ))}
                  </div>
                  <div className="mt-1 flex justify-between text-xs text-cream/60">
                    <span>8:42</span>
                    <span>剩余 18:21</span>
                  </div>
                  <div className="mt-5 flex items-center gap-5">
                    <button className="text-cream/60 hover:text-cream">⏮ 30s</button>
                    <button
                      onClick={() => setPlaying(!playing)}
                      className="grid h-14 w-14 place-items-center rounded-full bg-cream text-accent-700 hover:scale-105"
                    >
                      {playing ? '❚❚' : '▶'}
                    </button>
                    <button className="text-cream/60 hover:text-cream">30s ⏭</button>
                    <div className="ml-auto flex gap-2 text-xs">
                      <button
                        onClick={() => setSpeed((s) => (s >= 2 ? 0.75 : s + 0.25))}
                        className="rounded-full bg-white/10 px-3 py-1.5 hover:bg-white/20"
                      >
                        {speed}×
                      </button>
                      <button className="rounded-full bg-white/10 px-3 py-1.5 hover:bg-white/20">💾</button>
                    </div>
                  </div>
                </>
              )}

              {mode === 'read' && (
                <div className="mt-5 max-h-72 overflow-y-auto rounded-2xl bg-white/10 p-5 font-serif text-sm leading-loose">
                  {TRANSCRIPT.split('\n').map((line, i) => (
                    <p key={i} className={line.startsWith('[') ? 'mb-3' : 'mb-2'}>{line}</p>
                  ))}
                  <p className="text-cream/40">[ ... 文字稿继续 ... ]</p>
                </div>
              )}

              {mode === 'watch' && (
                <div className="mt-5 relative aspect-video overflow-hidden rounded-2xl bg-black">
                  <div className="absolute inset-0 grid place-items-center">
                    <button className="grid h-16 w-16 place-items-center rounded-full bg-white/20 backdrop-blur">▶</button>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex items-center gap-3 text-xs">
                    <span>0:00</span>
                    <div className="h-1 flex-1 rounded-full bg-white/20">
                      <div className="h-full w-0 rounded-full bg-white" />
                    </div>
                    <span>27:03</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* AI 摘要 + 章节 */}
          <div className="grid divide-cream/10 border-t border-cream/10 md:grid-cols-2 md:divide-x">
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded-full bg-cream/15 px-2 py-0.5">AI 摘要</span>
                <span className="text-cream/60">3 个核心观点</span>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed">
                <li className="flex gap-2">
                  <span className="font-serif text-accent-400">①</span>
                  "躺平"不是懒惰，是一种被现代节奏压垮后的合理反应。
                </li>
                <li className="flex gap-2">
                  <span className="font-serif text-accent-400">②</span>
                  安息日不是奖励，是必需——神为我们设立的，不是为了表现良好的人。
                </li>
                <li className="flex gap-2">
                  <span className="font-serif text-accent-400">③</span>
                  先允许自己被牧养，再去牧养别人。
                </li>
              </ul>
            </div>
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded-full bg-cream/15 px-2 py-0.5">章节</span>
                <span className="text-cream/60">点击跳转</span>
              </div>
              <div className="mt-4 space-y-2 text-sm">
                {[
                  ['00:00 · 开场 / 你这周还好吗？', '3:21'],
                  ['03:21 · 躺平这件事', '7:55'],
                  ['11:16 · 安息日是恩典不是律法', '9:08'],
                  ['20:24 · 一个可以今天做的小动作', '6:39'],
                ].map(([label, dur], i) => {
                  const active = activeChapter === i;
                  return (
                    <button
                      key={label}
                      onClick={() => setActiveChapter(i)}
                      className={
                        active
                          ? 'flex w-full items-center justify-between rounded-lg bg-cream px-3 py-2 text-left font-medium text-ink'
                          : 'flex w-full items-center justify-between rounded-lg px-3 py-2 text-left hover:bg-cream/10'
                      }
                    >
                      <span>{label}{active ? ' ▶' : ''}</span>
                      <span className={active ? 'text-xs' : 'text-xs text-cream/60'}>{dur}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </article>

        {/* 最近期数 */}
        <section className="mt-10">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="font-serif text-2xl">最近期数</h2>
            <div className="flex gap-2 text-xs">
              {['全部', '焦虑', '家庭', '职场', '慕道'].map((t, i) => (
                <button
                  key={t}
                  className={
                    i === 0
                      ? 'rounded-full bg-ink/5 px-3 py-1.5'
                      : 'rounded-full px-3 py-1.5 text-ink/60 hover:bg-ink/5'
                  }
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {EPISODES.map((ep) => (
              <article
                key={ep.no}
                className="group flex gap-4 rounded-2xl bg-white p-4 shadow-soft transition hover:border-primary-500"
              >
                <div
                  className={`grid h-20 w-20 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${ep.grad} font-serif text-white`}
                >
                  {ep.no}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-serif text-lg">{ep.title}</div>
                  <div className="mt-1 text-sm text-ink/60">{ep.who}</div>
                  <div className="mt-2 flex gap-1">
                    {ep.tags.map((t) => (
                      <span key={t} className="rounded-full bg-ink/5 px-2 py-0.5 text-[10px]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <button className="self-center grid h-10 w-10 place-items-center rounded-full bg-ink/5 group-hover:bg-ink group-hover:text-cream">
                  ▶
                </button>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
