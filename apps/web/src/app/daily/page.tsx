'use client';

import { useEffect, useMemo, useState } from 'react';
import { SiteHeader } from '@/components/SiteHeader';

type Mood = 'anxious' | 'grateful' | 'sad' | 'joyful' | 'lonely' | 'hopeful';

const MOOD_OPTIONS: { id: Mood; label: string; emoji: string }[] = [
  { id: 'anxious', label: '焦虑', emoji: '😟' },
  { id: 'grateful', label: '感恩', emoji: '🙏' },
  { id: 'lonely', label: '孤独', emoji: '🌙' },
  { id: 'joyful', label: '喜乐', emoji: '☀️' },
  { id: 'sad', label: '忧伤', emoji: '💧' },
  { id: 'hopeful', label: '盼望', emoji: '🌱' },
];

// 不同情绪 → 不同 AI 默想视角
const AI_BY_MOOD: Record<Mood, { title: string; body: string }> = {
  anxious: {
    title: '为焦虑者预备的水边',
    body: '我注意到你这周提到了"工作压力"。"耶和华是我的牧者"这一句，最先回应的，是不安。牧者的工作，是把羊带到可以躺下的地方——不是更高的山顶，而是青草地与可安歇的水边。今天的功课不是"做更多"，而是允许自己"被牵引"。',
  },
  grateful: {
    title: '当感恩满溢',
    body: '"我必不至缺乏"——这不是一句"未来的承诺"，而是回头看才发现的"已经"。你今天的感恩，是神已经牧养你的证据。把这一刻记下来，将来某个软弱的日子，它会成为你自己说服自己的证词。',
  },
  lonely: {
    title: '被名字呼唤的羊',
    body: '牧者认识祂的羊，按名字一一呼唤。这个世界让我们感到匿名、可被替换，但在祂那里你不是"某个用户"。今天，请允许自己被认识——告诉一个同行人"我今天有点孤单"，这本身就是一种回应祂呼唤的方式。',
  },
  joyful: {
    title: '让喜乐成为见证',
    body: '"我必不至缺乏"——你已经在经历这句话了。不要急着把喜乐合理化，也不必担心它会褪色。今天就活在这份饱足里，不必证明、不必下结论。神的恩典本来就是这样：它够用，且有余。',
  },
  sad: {
    title: '诗篇里没说"快点好起来"',
    body: '诗篇 23 不是写给"很好"的人的。它是大卫在被追杀、在颠沛中写下的。"必不至缺乏"是经过死荫幽谷之后说的，不是绕开死荫幽谷的。今天可以悲伤——但请记得，你不是一个人走在这条路上。',
  },
  hopeful: {
    title: '盼望的步伐',
    body: '盼望不是知道结局怎样，而是知道有谁同行。牧者不一定告诉羊去哪里，但羊跟着祂走。今天那一点点盼望，不需要变成大计划，让它就是一个安静的"我愿意跟着"。',
  },
};

const TODAY_LABEL = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  weekday: 'long',
}).format(new Date());

const TODAY_KEY = new Date().toISOString().slice(0, 10);

export default function DailyPage() {
  const [mood, setMood] = useState<Mood>('anxious');
  const [streak, setStreak] = useState(28);
  const [completed, setCompleted] = useState(false);
  const [gratitude, setGratitude] = useState('');
  const [saved, setSaved] = useState(false);
  const [audio, setAudio] = useState<'play' | 'pause'>('pause');

  // localStorage 持久化
  useEffect(() => {
    const stored = localStorage.getItem('jswaw_daily_' + TODAY_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      setMood(data.mood ?? 'anxious');
      setGratitude(data.gratitude ?? '');
      setCompleted(data.completed ?? false);
    }
    const s = localStorage.getItem('jswaw_streak');
    if (s) setStreak(parseInt(s, 10));
  }, []);

  const persist = (next: Partial<{ mood: Mood; gratitude: string; completed: boolean }>) => {
    const current = JSON.parse(
      localStorage.getItem('jswaw_daily_' + TODAY_KEY) ?? '{}',
    );
    localStorage.setItem(
      'jswaw_daily_' + TODAY_KEY,
      JSON.stringify({ ...current, ...next }),
    );
  };

  const handleComplete = () => {
    if (completed) return;
    setCompleted(true);
    const newStreak = streak + 1;
    setStreak(newStreak);
    localStorage.setItem('jswaw_streak', String(newStreak));
    persist({ completed: true });
  };

  const handleSaveGratitude = () => {
    if (!gratitude.trim()) return;
    persist({ gratitude });
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  const handleMoodChange = (m: Mood) => {
    setMood(m);
    persist({ mood: m });
  };

  const ai = useMemo(() => AI_BY_MOOD[mood], [mood]);

  return (
    <>
      <SiteHeader active="/daily" />
      <main className="mx-auto max-w-6xl px-6 py-10">
        {/* 日期 + 打卡 */}
        <section className="fade-up flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.3em] text-primary-500">DAILY WALK · 每日同行</p>
            <h1 className="mt-2 font-serif text-4xl md:text-5xl">{TODAY_LABEL}</h1>
            <p className="mt-2 text-ink/60">在日常中看见神的恩典。每天 15 分钟，与神同行。</p>
          </div>

          <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3 shadow-soft">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-accent-400 to-accent-700 text-white shadow-soft">
              🔥
            </div>
            <div className="leading-tight">
              <div className="text-xs uppercase tracking-widest text-ink/50">连续打卡</div>
              <div className="font-serif text-2xl">{streak} 天</div>
            </div>
            <button
              onClick={handleComplete}
              disabled={completed}
              className={
                'ml-2 rounded-full px-4 py-2 text-sm transition ' +
                (completed
                  ? 'bg-emerald-500/20 text-emerald-700'
                  : 'bg-ink text-cream hover:bg-primary-600')
              }
            >
              {completed ? '✓ 今日已完成' : '完成今日'}
            </button>
          </div>
        </section>

        {/* 心情选择器 */}
        <section
          className="fade-up mt-6 flex flex-wrap items-center gap-3 rounded-2xl bg-white/60 p-4 shadow-soft backdrop-blur"
          style={{ animationDelay: '0.05s' }}
        >
          <span className="text-sm text-ink/60">告诉保罗你现在的心情：</span>
          {MOOD_OPTIONS.map((m) => {
            const active = mood === m.id;
            return (
              <button
                key={m.id}
                onClick={() => handleMoodChange(m.id)}
                className={
                  'flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition ' +
                  (active
                    ? 'bg-ink text-cream shadow-md'
                    : 'bg-white text-ink/70 hover:bg-ink/5')
                }
              >
                <span>{m.emoji}</span>
                <span>{m.label}</span>
              </button>
            );
          })}
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {/* 今日金句 */}
            <article
              className="fade-up relative overflow-hidden rounded-3xl bg-white p-8 shadow-card md:p-12"
              style={{ animationDelay: '0.1s' }}
            >
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-accent-50 blur-2xl" />
              <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-primary-50 blur-2xl" />
              <div className="relative">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-accent-500">
                  <span className="h-px w-6 bg-accent-500" />
                  今日金句
                </div>
                <blockquote className="mt-6 font-serif text-3xl leading-snug md:text-4xl">
                  耶和华是我的牧者，
                  <br />
                  我必不至缺乏。
                </blockquote>
                <p className="mt-6 text-ink/50">— 诗篇 23:1</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    onClick={() => setAudio(audio === 'play' ? 'pause' : 'play')}
                    className="rounded-full bg-ink px-5 py-2.5 text-sm text-cream hover:bg-primary-600"
                  >
                    {audio === 'play' ? '⏸ 暂停' : '▶ 聆听朗读'}
                  </button>
                  <button className="rounded-full border border-ink/15 px-5 py-2.5 text-sm hover:bg-ink/5">
                    生成分享卡
                  </button>
                  <button className="rounded-full border border-ink/15 px-5 py-2.5 text-sm hover:bg-ink/5">
                    收藏
                  </button>
                </div>
              </div>
            </article>

            {/* AI 默想（根据 mood 变化）*/}
            <article
              key={mood}
              className="fade-up rounded-3xl border border-primary-100 bg-gradient-to-br from-primary-50/60 to-white p-8"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative grid h-10 w-10 place-items-center rounded-full bg-primary-500 font-serif text-sm font-bold text-white">
                    P
                    <span className="pulse-soft absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-400" />
                  </div>
                  <div className="leading-tight">
                    <div className="text-sm font-semibold">保罗 · Paul</div>
                    <div className="text-xs text-ink/50">
                      AI 敬拜伴侣 · 根据「{MOOD_OPTIONS.find((m) => m.id === mood)?.label}」生成
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-primary-500/10 px-3 py-1 text-xs font-medium text-primary-700">
                  AI 辅助生成
                </span>
              </div>

              <h3 className="mt-6 font-serif text-2xl">{ai.title}</h3>
              <p className="mt-4 leading-loose text-ink/80">{ai.body}</p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button
                  onClick={() => handleMoodChange(mood)}
                  className="rounded-2xl border border-ink/10 bg-white px-4 py-3 text-left text-sm hover:border-primary-500"
                >
                  ↻ 换一个默想角度
                </button>
                <button className="rounded-2xl border border-ink/10 bg-white px-4 py-3 text-left text-sm hover:border-primary-500">
                  💬 我想和保罗聊聊
                </button>
              </div>
            </article>

            {/* 引导祷告 */}
            <article
              className="fade-up rounded-3xl bg-ink p-8 text-cream"
              style={{ animationDelay: '0.25s' }}
            >
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-cream/60">
                <span className="h-px w-6 bg-cream/60" />
                引导祷告
              </div>
              <p className="mt-6 font-serif text-2xl leading-relaxed">
                &ldquo;主啊，当我以为前路太陡时，
                <br className="hidden md:inline" />
                提醒我，你只要求我跟上你的步伐，
                <br className="hidden md:inline" />
                不是我自己跑得多快。
                <br />
                让我今天能在你里面，真正
                <em className="not-italic text-accent-400">安歇</em>。&rdquo;
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button className="flex items-center gap-3 rounded-full bg-cream px-5 py-3 text-sm font-medium text-ink hover:bg-white">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-cream">▶</span>
                  陪你祷告 · 1 分 32 秒
                </button>
                <div className="text-xs text-cream/60">
                  今日已有 <span className="font-semibold text-cream">3,482</span> 位同行人祷告
                </div>
              </div>
            </article>

            {/* 感恩输入 */}
            <article
              className="fade-up rounded-3xl bg-white p-8 shadow-soft"
              style={{ animationDelay: '0.35s' }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.3em] text-accent-500">一句感恩</div>
                  <h3 className="mt-2 font-serif text-2xl">今天有什么让你心里一暖？</h3>
                </div>
                <div className="text-xs text-ink/50">
                  {saved ? (
                    <span className="text-emerald-600">✓ 已写入灵性日记</span>
                  ) : (
                    '将自动写入你的灵性日记'
                  )}
                </div>
              </div>
              <div className="mt-5 rounded-2xl border border-dashed border-ink/15 bg-cream/40 p-5">
                <textarea
                  rows={3}
                  value={gratitude}
                  onChange={(e) => setGratitude(e.target.value)}
                  placeholder="例如：早晨咖啡的香气、同事一句无心的鼓励、女儿牵我的手过马路…"
                  className="w-full resize-none bg-transparent text-base placeholder:text-ink/30 focus:outline-none"
                />
                <div className="mt-3 flex items-center justify-between text-xs text-ink/40">
                  <div className="flex gap-2">
                    <button className="rounded-full bg-ink/5 px-3 py-1 hover:bg-ink/10">
                      🎤 语音输入
                    </button>
                    <button className="rounded-full bg-ink/5 px-3 py-1 hover:bg-ink/10">
                      ✨ AI 帮我润色
                    </button>
                  </div>
                  <button
                    onClick={handleSaveGratitude}
                    disabled={!gratitude.trim()}
                    className="rounded-full bg-ink px-4 py-1.5 text-cream hover:bg-primary-600 disabled:opacity-40"
                  >
                    {saved ? '✓' : '保存'}
                  </button>
                </div>
              </div>
            </article>
          </div>

          {/* 侧栏 */}
          <aside className="space-y-6">
            <div
              className="fade-up rounded-3xl bg-white p-6 shadow-soft"
              style={{ animationDelay: '0.15s' }}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl">你的祷告圈</h3>
                <a href="/companions" className="text-xs text-primary-500 hover:underline">
                  进入 →
                </a>
              </div>
              <div className="mt-4 flex -space-x-2">
                {(['L', 'W', 'Z', 'M'] as const).map((n, i) => (
                  <div
                    key={n}
                    className={`grid h-9 w-9 place-items-center rounded-full border-2 border-white text-xs text-white bg-gradient-to-br ${
                      [
                        'from-rose-300 to-rose-500',
                        'from-sky-300 to-sky-500',
                        'from-emerald-300 to-emerald-500',
                        'from-amber-300 to-amber-500',
                      ][i]
                    }`}
                  >
                    {n}
                  </div>
                ))}
                <div className="grid h-9 w-9 place-items-center rounded-full border-2 border-white bg-ink/5 text-xs text-ink/60">
                  +3
                </div>
              </div>
              <div className="mt-4 space-y-3 text-sm">
                <div className="rounded-xl bg-cream/60 p-3">
                  <div className="text-xs text-ink/50">小琳 · 2 小时前</div>
                  <p className="mt-1">&ldquo;母亲下周做手术，请代祷 🙏&rdquo;</p>
                  <button className="mt-2 text-xs font-medium text-primary-600">Amen · 5</button>
                </div>
                <div className="rounded-xl bg-cream/60 p-3">
                  <div className="text-xs text-ink/50">阿伟 · 昨天</div>
                  <p className="mt-1">&ldquo;面试通过了！感谢主 🎉&rdquo;</p>
                  <button className="mt-2 text-xs font-medium text-primary-600">为他喜乐 · 12</button>
                </div>
              </div>
            </div>

            <a
              href="/nations"
              className="fade-up relative block overflow-hidden rounded-3xl bg-gradient-to-br from-primary-900 to-primary-500 p-6 text-cream transition hover:-translate-y-0.5"
              style={{ animationDelay: '0.25s' }}
            >
              <div className="absolute right-0 top-0 -translate-y-4 translate-x-4 text-9xl opacity-10">
                🇪🇹
              </div>
              <div className="relative">
                <div className="text-xs uppercase tracking-[0.3em] text-cream/60">本周为万国祷告</div>
                <h3 className="mt-2 font-serif text-3xl">埃塞俄比亚</h3>
                <p className="mt-3 text-sm text-cream/80">
                  人口 1.27 亿。本周一起为和平与传道人代祷。
                </p>
                <div className="mt-5 inline-flex rounded-full bg-cream px-4 py-2 text-sm font-medium text-ink">
                  我为埃塞俄比亚祷告 →
                </div>
                <div className="mt-3 text-xs text-cream/60">
                  已有 <span className="font-semibold text-cream">12,047</span> 位同行人本周代祷
                </div>
              </div>
            </a>

            <div
              className="fade-up rounded-3xl bg-white p-6 shadow-soft"
              style={{ animationDelay: '0.35s' }}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl">福声 · 今日推荐</h3>
                <a href="/vog" className="text-xs text-primary-500 hover:underline">
                  全部 →
                </a>
              </div>
              {[
                {
                  title: 'EP.42 · 当生活让你只想躺平',
                  who: '陈牧师 · 27 分钟',
                  tags: ['焦虑', '职场'],
                  grad: 'from-accent-400 to-accent-700',
                },
                {
                  title: 'EP.41 · 安息日不是奖励，是必需',
                  who: '林师母 · 19 分钟',
                  tags: ['安息', '家庭'],
                  grad: 'from-primary-500 to-primary-900',
                },
              ].map((ep) => (
                <a
                  key={ep.title}
                  href="/vog"
                  className="mt-3 flex gap-3 rounded-2xl border border-ink/5 p-3 hover:border-primary-500"
                >
                  <div
                    className={`grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white ${ep.grad}`}
                  >
                    ▶
                  </div>
                  <div className="min-w-0">
                    <div className="truncate font-medium">{ep.title}</div>
                    <div className="mt-1 text-xs text-ink/50">{ep.who}</div>
                    <div className="mt-2 flex gap-1">
                      {ep.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-ink/5 px-2 py-0.5 text-[10px]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </aside>
        </div>

        <footer className="mt-16 border-t border-ink/10 pt-8 text-center text-xs text-ink/40">
          © {new Date().getFullYear()} JingSheng Community · Built with grace
        </footer>
      </main>
    </>
  );
}
