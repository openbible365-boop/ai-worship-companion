'use client';

import { useState } from 'react';
import { SiteHeader } from '@/components/SiteHeader';

const RECENT_NATIONS = [
  { flag: '🇵🇰', name: '巴基斯坦', week: 19, count: 9832 },
  { flag: '🇲🇳', name: '蒙古', week: 18, count: 7415 },
  { flag: '🇮🇷', name: '伊朗', week: 17, count: 14209 },
  { flag: '🇰🇭', name: '柬埔寨', week: 16, count: 6704 },
];

export default function NationsPage() {
  const [prayed, setPrayed] = useState(false);
  const [count, setCount] = useState(12047);

  const onPray = () => {
    if (prayed) return;
    setPrayed(true);
    setCount(count + 1);
  };

  return (
    <>
      <SiteHeader active="/nations" />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <section className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.3em] text-primary-500">PRAY FOR NATIONS</p>
            <h1 className="mt-2 font-serif text-4xl md:text-5xl">本周为埃塞俄比亚祷告</h1>
            <p className="mt-2 text-ink/60">
              第 20 周 · 已有 <span className="font-semibold text-ink">{count.toLocaleString()}</span> 位同行人加入
            </p>
          </div>
          <button
            onClick={onPray}
            disabled={prayed}
            className={
              'rounded-full px-6 py-3 transition ' +
              (prayed
                ? 'bg-emerald-500/20 text-emerald-700'
                : 'bg-ink text-cream hover:bg-primary-600')
            }
          >
            {prayed ? '✓ 已为此国家祷告' : '🙏 我为这个国家祷告'}
          </button>
        </section>

        {/* 世界地图 */}
        <section className="mt-8 overflow-hidden rounded-3xl bg-white p-6 shadow-soft md:p-10">
          <div className="relative aspect-[16/9] w-full">
            <svg viewBox="0 0 1000 500" className="absolute inset-0 h-full w-full">
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e0e7ff" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="1000" height="500" fill="url(#grid)" />
              <g fill="#e8eaf0" stroke="#c5cdd9" strokeWidth="0.5">
                <path d="M 80,80 Q 60,60 80,40 L 240,30 Q 290,40 280,80 L 270,170 Q 240,200 200,210 L 130,220 Q 100,200 90,150 Z" />
                <path d="M 240,240 Q 230,220 260,220 L 310,230 Q 330,260 320,320 L 290,420 Q 270,440 250,420 L 240,360 Z" />
                <path d="M 470,90 Q 460,70 490,70 L 560,75 Q 580,90 570,120 L 540,150 Q 510,160 490,150 Z" />
                <path d="M 580,80 Q 570,60 620,55 L 870,70 Q 900,90 880,140 L 820,200 Q 760,220 700,200 L 620,180 Q 590,160 580,120 Z" />
                <path d="M 800,330 Q 780,320 820,315 L 880,320 Q 900,335 880,360 L 830,370 Q 800,360 800,340 Z" />
                <path d="M 490,180 Q 480,170 510,170 L 570,175 Q 595,195 590,240 L 580,310 Q 550,360 520,350 L 490,310 Q 470,250 480,210 Z" />
              </g>
              <g style={{ filter: 'drop-shadow(0 0 12px rgba(201,149,107,0.7))' }}>
                <circle cx="560" cy="245" r="14" fill="#c9956b" opacity="0.95" />
                <circle cx="560" cy="245" r="6" fill="#fdfaf5" />
                <circle cx="560" cy="245" r="14" fill="none" stroke="#c9956b" strokeWidth="2">
                  <animate attributeName="r" from="14" to="32" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="1" to="0" dur="2s" repeatCount="indefinite" />
                </circle>
              </g>
              {[
                [180, 130],
                [220, 160],
                [510, 100],
                [700, 160],
                [780, 180],
                [850, 340],
                [280, 310],
              ].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="3" fill="#3a57c4" opacity="0.6" />
              ))}
            </svg>

            <div className="absolute right-4 top-4 max-w-xs rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur">
              <div className="flex items-center gap-2 text-xs text-accent-700">
                <span className="text-lg">🇪🇹</span> 埃塞俄比亚 · Ethiopia
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <div className="text-ink/50">人口</div>
                  <div className="font-semibold">1.27 亿</div>
                </div>
                <div>
                  <div className="text-ink/50">基督徒占比</div>
                  <div className="font-semibold">62%</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 三栏 */}
        <section className="mt-8 grid gap-6 md:grid-cols-3">
          <article className="rounded-3xl bg-white p-6 shadow-soft">
            <div className="text-xs uppercase tracking-[0.3em] text-accent-500">背景简报</div>
            <h3 className="mt-2 font-serif text-xl">AI 整理 · 一分钟读懂</h3>
            <p className="mt-4 text-sm leading-relaxed text-ink/80">
              埃塞俄比亚是非洲东北部的内陆国，也是世界上历史最悠久的基督教国家之一。
              福音派教会近 20 年增长迅速，约 2200 万信徒。
              但 2020 年以来，北部提格雷地区冲突让大量信徒流离失所，许多教会和神学院被迫停摆。
            </p>
            <div className="mt-3 text-xs text-ink/40">来源：Operation World · 2025 数据 · AI 摘要</div>
          </article>

          <article className="rounded-3xl bg-gradient-to-br from-primary-50/50 to-white p-6 shadow-soft">
            <div className="text-xs uppercase tracking-[0.3em] text-primary-500">本周代祷要点</div>
            <h3 className="mt-2 font-serif text-xl">5 个具体方向</h3>
            <ol className="mt-4 space-y-3 text-sm">
              {[
                '提格雷地区流离失所的教会能够重建',
                '政府与各族裔之间能够达成持久和平',
                '当地传道人在压力下仍能忠心服侍',
                '新一代年轻信徒被装备为下一代领袖',
                '福音能向偏远的少数民族地区传播',
              ].map((p, i) => (
                <li key={i} className="flex gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary-500 text-xs text-white">
                    {i + 1}
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ol>
          </article>

          <article className="rounded-3xl bg-ink p-6 text-cream shadow-soft">
            <div className="text-xs uppercase tracking-[0.3em] text-accent-400">实时祷告</div>
            <h3 className="mt-2 font-serif text-xl">同行人正在祷告</h3>
            <div className="mt-5 space-y-3">
              {[
                ['L', '小琳', '2 分钟前', 'bg-rose-500/80'],
                ['W', '阿伟', '5 分钟前', 'bg-sky-500/80'],
                ['M', '明明', '8 分钟前', 'bg-emerald-500/80'],
              ].map(([n, name, time, bg]) => (
                <div key={name} className="flex items-center gap-3 text-sm">
                  <div className={`grid h-8 w-8 place-items-center rounded-full text-xs ${bg}`}>{n}</div>
                  <div className="flex-1 truncate">
                    {name} · {time}
                  </div>
                  <span className="text-xs text-cream/60">🙏</span>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-white/10 p-4 text-sm leading-relaxed">
              &ldquo;求主使祢的教会，在患难中仍能彼此联结、彼此服侍。
              愿提格雷的弟兄姐妹经历祢真实的同在。&rdquo;
            </div>
            <div className="mt-2 text-right text-xs text-cream/50">— 本周引导祷文 · AI 辅助生成</div>
          </article>
        </section>

        {/* 过往国家 */}
        <section className="mt-12">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="font-serif text-2xl">过往代祷国家</h2>
            <a href="#" className="text-sm text-primary-500 hover:underline">
              全部 →
            </a>
          </div>
          <div className="grid gap-3 md:grid-cols-4">
            {RECENT_NATIONS.map((n) => (
              <a
                key={n.name}
                href="#"
                className="rounded-2xl border border-ink/10 bg-white p-4 transition hover:border-primary-500"
              >
                <div className="text-2xl">{n.flag}</div>
                <div className="mt-2 font-serif text-lg">{n.name}</div>
                <div className="text-xs text-ink/50">
                  第 {n.week} 周 · {n.count.toLocaleString()} 人代祷
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
