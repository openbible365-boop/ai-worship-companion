import Link from 'next/link';

const NAV = [
  { href: '/daily', label: '每日同行' },
  { href: '/worship', label: '敬拜时刻' },
  { href: '/nations', label: '万国祷告' },
  { href: '/companions', label: '同行人' },
  { href: '/vog', label: '福声 VOG' },
] as const;

export function SiteHeader({ active }: { active?: (typeof NAV)[number]['href'] }) {
  return (
    <header className="glass sticky top-0 z-30 border-b border-ink/5">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-ink font-serif text-lg font-bold text-cream">
            敬
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-wider">WAW 敬声</div>
            <div className="text-[10px] tracking-[0.2em] text-ink/50">AI WORSHIP COMPANION</div>
          </div>
        </Link>
        <nav className="hidden items-center gap-1 text-sm md:flex">
          {NAV.map((item) => {
            const isActive = active === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  isActive
                    ? 'rounded-full bg-ink/5 px-4 py-2 font-medium text-ink'
                    : 'rounded-full px-4 py-2 text-ink/60 hover:bg-ink/5'
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/app"
            className="hidden rounded-full border border-ink/15 px-4 py-2 text-sm hover:bg-ink/5 md:block"
          >
            下载 App
          </Link>
          <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-accent-400 to-accent-700 text-sm font-semibold text-white">
            JS
          </div>
        </div>
      </div>
    </header>
  );
}
