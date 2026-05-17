'use client';

import { useState } from 'react';
import { SiteHeader } from '@/components/SiteHeader';

type Tab = 'circles' | 'testimonies' | 'watch';

const INITIAL_POSTS = [
  {
    id: 1,
    author: '小琳',
    initial: 'L',
    color: 'from-rose-300 to-rose-500',
    time: '2 小时前',
    type: '代祷请求',
    content: '母亲下周二要做心脏支架手术，年纪大了我有点担心。请大家代祷 🙏',
    tags: ['家人', '健康', '长辈'],
    amen: 5,
    replies: [
      { who: '阿伟', text: '我会为阿姨的手术祷告 🙏 求主带领医生的手。' },
      { who: '明明', text: '已经在祷告了，也请你自己保重身体。' },
    ],
    accent: 'accent',
  },
  {
    id: 2,
    author: '阿伟',
    initial: 'W',
    color: 'from-sky-300 to-sky-500',
    time: '昨天',
    type: '感恩见证',
    content: '面试通过了！下周一入职。两个月的等候很煎熬，但最后一天投的简历居然有了回应 🎉',
    tags: [],
    amen: 12,
    replies: [],
    accent: 'emerald',
  },
];

export default function CompanionsPage() {
  const [tab, setTab] = useState<Tab>('circles');
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [input, setInput] = useState('');

  const onAmen = (id: number) => {
    setPosts((p) => p.map((post) => (post.id === id ? { ...post, amen: post.amen + 1 } : post)));
  };

  const onPost = () => {
    if (!input.trim()) return;
    const newPost = {
      id: Date.now(),
      author: '你',
      initial: '你',
      color: 'from-ink to-primary-600',
      time: '刚刚',
      type: '近况',
      content: input,
      tags: ['AI 自动识别中…'],
      amen: 0,
      replies: [],
      accent: 'accent',
    };
    setPosts([newPost, ...posts]);
    setInput('');
  };

  return (
    <>
      <SiteHeader active="/companions" />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <section className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.3em] text-primary-500">COMPANIONS</p>
            <h1 className="mt-2 font-serif text-4xl md:text-5xl">同行人</h1>
            <p className="mt-2 text-ink/60">独自灵修是孤单的，有人同行就不一样了。</p>
          </div>
          <div className="flex gap-2">
            {(
              [
                ['circles', '祷告圈'],
                ['testimonies', '见证墙'],
                ['watch', '匿名守望'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={
                  tab === id
                    ? 'rounded-full bg-ink px-4 py-2 text-sm text-cream'
                    : 'rounded-full border border-ink/15 px-4 py-2 text-sm hover:bg-ink/5'
                }
              >
                {label}
              </button>
            ))}
          </div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_22rem]">
          <section className="space-y-6">
            {tab === 'circles' && (
              <article className="overflow-hidden rounded-3xl bg-white shadow-soft">
                {/* 小组头 */}
                <div className="relative bg-gradient-to-br from-primary-500 to-primary-900 p-6 text-cream">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-xs uppercase tracking-[0.3em] text-cream/60">我的祷告圈</div>
                      <h2 className="mt-2 font-serif text-2xl">三月小组</h2>
                      <div className="mt-1 text-sm text-cream/70">5 位成员 · 已同行 8 个月</div>
                    </div>
                    <button className="rounded-full bg-white/10 px-3 py-1.5 text-xs hover:bg-white/20">⚙ 设置</button>
                  </div>
                  <div className="mt-4 flex -space-x-2">
                    {['L', 'W', 'Z', 'M', '你'].map((n, i) => (
                      <div
                        key={n}
                        className={
                          'grid h-9 w-9 place-items-center rounded-full border-2 border-primary-900 text-xs ' +
                          (i === 4
                            ? 'bg-cream text-ink'
                            : 'text-white bg-gradient-to-br ' +
                              [
                                'from-rose-300 to-rose-500',
                                'from-sky-300 to-sky-500',
                                'from-emerald-300 to-emerald-500',
                                'from-amber-300 to-amber-500',
                              ][i])
                        }
                      >
                        {n}
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex gap-2 text-xs">
                    <span className="rounded-full bg-emerald-400/20 px-2 py-1 text-emerald-300">✓ 互动率 80%</span>
                    <span className="rounded-full bg-emerald-400/20 px-2 py-1 text-emerald-300">✓ 支持率 92%</span>
                  </div>
                </div>

                {/* 动态列表 */}
                <div className="divide-y divide-ink/5">
                  {posts.map((post) => (
                    <div key={post.id} className="p-6">
                      <div className="flex items-start gap-3">
                        <div
                          className={`grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br ${post.color} text-sm text-white`}
                        >
                          {post.initial}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <div className="font-semibold">{post.author}</div>
                            <div className="text-xs text-ink/40">
                              · {post.time} · {post.type}
                            </div>
                          </div>
                          <p className="mt-2 leading-relaxed">{post.content}</p>
                          {post.tags.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {post.tags.map((t) => (
                                <span key={t} className="rounded-full bg-primary-50 px-2 py-0.5 text-xs text-primary-700">
                                  {t}
                                </span>
                              ))}
                            </div>
                          )}
                          <div className="mt-4 flex items-center gap-4 text-sm">
                            <button
                              onClick={() => onAmen(post.id)}
                              className={
                                post.accent === 'emerald'
                                  ? 'flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 font-medium text-emerald-700 hover:bg-emerald-500/20'
                                  : 'flex items-center gap-1.5 rounded-full bg-accent-500/10 px-3 py-1.5 font-medium text-accent-700 hover:bg-accent-500/20'
                              }
                            >
                              {post.accent === 'emerald' ? '🎉 为他喜乐' : '🙏 Amen'} · {post.amen}
                            </button>
                            <button className="text-ink/60 hover:text-ink">💬 {post.replies.length} 条回应</button>
                          </div>
                          {post.replies.length > 0 && (
                            <div className="ml-0 mt-4 space-y-3 border-l-2 border-ink/5 pl-4">
                              {post.replies.map((r, i) => (
                                <div key={i} className="text-sm">
                                  <span className="font-semibold">{r.who}</span>
                                  <span className="text-ink/60"> {r.text}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 输入框 */}
                <div className="border-t border-ink/5 bg-cream/40 p-4">
                  <div className="flex gap-3">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-cream">你</div>
                    <div className="flex-1 rounded-2xl border border-ink/10 bg-white p-3">
                      <textarea
                        rows={2}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="想说什么？AI 可以帮你把流水账整理成感恩见证..."
                        className="w-full resize-none bg-transparent placeholder:text-ink/30 focus:outline-none"
                      />
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex gap-2 text-xs">
                          <button className="rounded-full bg-ink/5 px-2 py-1 hover:bg-ink/10">📷 图片</button>
                          <button className="rounded-full bg-ink/5 px-2 py-1 hover:bg-ink/10">🎤 录音</button>
                          <button className="rounded-full bg-primary-500/10 px-2 py-1 text-primary-700 hover:bg-primary-500/20">
                            ✨ AI 润色
                          </button>
                        </div>
                        <button onClick={onPost} disabled={!input.trim()} className="rounded-full bg-ink px-4 py-1.5 text-xs text-cream disabled:opacity-40">
                          发布
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            )}

            {tab === 'testimonies' && (
              <article className="rounded-3xl bg-white p-8 shadow-soft">
                <h2 className="font-serif text-2xl">见证墙</h2>
                <p className="mt-2 text-sm text-ink/60">这里收录被同行人喜悦的故事。</p>
                <div className="mt-6 space-y-6">
                  {[
                    {
                      who: '陈姊妹 · 美西',
                      title: '"等了 3 年的孩子，终于来了"',
                      body: '试管失败了 6 次。第 7 次前一晚，我们做了一个决定：把结果完全交给神。第二天早晨...',
                      amen: 247,
                    },
                    {
                      who: 'Tim · 多伦多',
                      title: '"婚姻濒临破裂时遇见基督"',
                      body: '律师都找好了。但那天她把我拉去一个家庭聚会。我去是为了和她"和平分手"，没想到...',
                      amen: 612,
                    },
                  ].map((t) => (
                    <div key={t.title} className="rounded-2xl border border-ink/5 p-6">
                      <div className="text-xs text-ink/50">{t.who}</div>
                      <h3 className="mt-2 font-serif text-2xl">{t.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink/70">{t.body}</p>
                      <button className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-700">
                        🙏 献上感恩 · {t.amen}
                      </button>
                    </div>
                  ))}
                </div>
              </article>
            )}

            {tab === 'watch' && (
              <article className="rounded-3xl bg-white p-8 shadow-soft">
                <h2 className="font-serif text-2xl">匿名守望池</h2>
                <p className="mt-2 text-sm text-ink/60">陌生人的代祷请求 · AI + 编辑双重审核 · 你不知道是谁，但你的"Amen"会送到。</p>
                <div className="mt-6 space-y-3">
                  {[
                    { time: '刚刚', text: '工作上犯了大错，明天要见 VP 说明...' },
                    { time: '12 分钟前', text: '父亲已经一年没和我说话了，我不知道怎么和好' },
                    { time: '23 分钟前', text: '老婆怀孕 28 周检查发现胎儿有问题...' },
                    { time: '1 小时前', text: '想戒酒但又戒不掉，已经第三次失败了' },
                  ].map((w, i) => (
                    <div key={i} className="rounded-2xl bg-cream/60 p-4 text-sm">
                      <div className="text-xs text-ink/50">匿名 · {w.time}</div>
                      <p className="mt-1">&ldquo;{w.text}&rdquo;</p>
                      <button className="mt-2 text-xs font-medium text-accent-700 hover:text-accent-500">
                        🙏 我为这位弟兄/姐妹祷告
                      </button>
                    </div>
                  ))}
                </div>
                <button className="mt-4 w-full rounded-full border border-ink/15 py-2 text-sm hover:bg-ink/5">
                  我也想匿名分享一件事 →
                </button>
              </article>
            )}

            <article className="rounded-3xl border-2 border-dashed border-ink/15 bg-transparent p-8 text-center">
              <div className="font-serif text-xl">想加入更多同行人？</div>
              <p className="mt-2 text-sm text-ink/60">每个圈 3–8 人，太多反而失去亲密感。</p>
              <div className="mt-4 flex justify-center gap-3">
                <button className="rounded-full border border-ink/15 px-5 py-2 text-sm hover:bg-ink/5">创建新祷告圈</button>
                <button className="rounded-full bg-ink px-5 py-2 text-sm text-cream hover:bg-primary-600">通过邀请码加入</button>
              </div>
            </article>
          </section>

          <aside className="space-y-6">
            <div className="rounded-3xl bg-white p-6 shadow-soft">
              <h3 className="font-serif text-xl">本周见证</h3>
              <div className="mt-4 space-y-3 text-sm">
                <div>
                  <div className="flex items-center gap-2 text-xs text-ink/50">
                    <div className="h-6 w-6 rounded-full bg-gradient-to-br from-amber-300 to-amber-500" />
                    陈姊妹 · 美西
                  </div>
                  <p className="mt-1 font-serif text-base">&ldquo;等了 3 年的孩子，终于来了&rdquo;</p>
                  <div className="mt-1 text-xs text-emerald-700">247 人献上感恩</div>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs text-ink/50">
                    <div className="h-6 w-6 rounded-full bg-gradient-to-br from-purple-300 to-purple-500" />
                    Tim · 多伦多
                  </div>
                  <p className="mt-1 font-serif text-base">&ldquo;婚姻濒临破裂时遇见基督&rdquo;</p>
                  <div className="mt-1 text-xs text-emerald-700">612 人献上感恩</div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-accent-50 to-white p-6 shadow-soft">
              <div className="text-xs uppercase tracking-[0.3em] text-accent-500">AI 周报</div>
              <h3 className="mt-2 font-serif text-xl">本周小组关键词</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  { word: '家人健康', size: 'text-lg' },
                  { word: '工作', size: 'text-base' },
                  { word: '感谢', size: 'text-2xl text-accent-700' },
                  { word: '焦虑', size: 'text-sm' },
                  { word: '盼望', size: 'text-lg text-primary-600' },
                  { word: '面试', size: 'text-sm' },
                  { word: '孩子', size: 'text-base' },
                ].map((t) => (
                  <span key={t.word} className={`font-serif ${t.size}`}>
                    {t.word}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs text-ink/50">
                AI 自动从小组动态中整理 · 仅小组成员可见
              </p>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
