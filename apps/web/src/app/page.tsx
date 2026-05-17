import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';

const MODULES = [
  { href: '/daily', title: '每日同行', en: 'Daily Walk', desc: '今日金句、AI 默想、引导祷告、一句感恩。', emoji: '☀️' },
  { href: '/worship', title: '敬拜时刻', en: 'Worship Moments', desc: '诗歌短视频流、场景化歌单、跟唱模式。', emoji: '🎶' },
  { href: '/nations', title: '万国祷告', en: 'Pray for Nations', desc: '每周一国，全球同步代祷地图。', emoji: '🌍' },
  { href: '/companions', title: '同行人', en: 'Companions', desc: '祷告圈、见证墙、陪读、匿名守望。', emoji: '🤝' },
  { href: '/vog', title: '福声 VOG', en: 'Voice of Grace', desc: '播客化福音内容，听 / 读 / 看 三态切换。', emoji: '🎙️' },
] as const;

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-6 py-16">
        <section className="fade-up text-center">
          <p className="mb-3 text-xs tracking-[0.3em] text-primary-500">WAW 敬声</p>
          <h1 className="font-serif text-5xl leading-tight md:text-7xl">你的 AI 敬拜伴侣</h1>
          <p className="mt-5 text-lg text-ink/60">从「读内容」到「过日子」 — 每天 15 分钟，与神同行。</p>
          <div className="mt-8 flex justify-center gap-3">
            <Link
              href="/daily"
              className="rounded-full bg-ink px-6 py-3 text-cream hover:bg-primary-600"
            >
              开始今日同行 →
            </Link>
            <Link
              href="/app"
              className="rounded-full border border-ink/15 px-6 py-3 hover:bg-ink/5"
            >
              下载 App
            </Link>
          </div>
        </section>

        <section className="mt-20 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((m, i) => (
            <Link
              key={m.href}
              href={m.href}
              className="fade-up group rounded-2xl border border-ink/10 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:border-primary-500 hover:shadow-card"
              style={{ animationDelay: `${0.05 + i * 0.07}s` }}
            >
              <div className="text-2xl">{m.emoji}</div>
              <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-ink/40">{m.en}</p>
              <h2 className="mt-1 font-serif text-2xl">{m.title}</h2>
              <p className="mt-3 text-sm text-ink/60">{m.desc}</p>
            </Link>
          ))}
        </section>

        <footer className="mt-24 border-t border-ink/10 pt-8 text-center text-sm text-ink/40">
          © {new Date().getFullYear()} JingSheng Community · Built with grace.
        </footer>
      </main>
    </>
  );
}
