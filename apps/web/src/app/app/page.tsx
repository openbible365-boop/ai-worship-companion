export default function AppDownloadPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <p className="text-sm tracking-widest text-primary-500">DOWNLOAD</p>
      <h1 className="mt-2 font-serif text-4xl">下载 App</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <a className="rounded-xl border p-4 text-center hover:border-primary-500" href="#">
          App Store
        </a>
        <a className="rounded-xl border p-4 text-center hover:border-primary-500" href="#">
          Google Play
        </a>
        <a className="rounded-xl border p-4 text-center hover:border-primary-500" href="#">
          APK 直装
        </a>
      </div>
      <p className="mt-4 text-sm text-zinc-400">TODO：UA 嗅探后自动跳转对应商店</p>
    </main>
  );
}
