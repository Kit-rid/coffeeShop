import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
      <div className="inline-flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/80 ring-1 ring-black/5 shadow-sm">
          <span className="text-xl leading-none">☕</span>
        </div>
        <div className="leading-tight">
          <div className="text-sm font-semibold tracking-wide text-zinc-900">
            Fluttershy&apos;s Coffee
          </div>
          <div className="text-xs text-zinc-600">кофе • булочки • уют</div>
        </div>
      </div>

      <nav className="hidden items-center gap-2 sm:flex">
        <Link
          href="/welcome"
          className="rounded-full px-4 py-2 text-sm font-medium text-zinc-800 transition hover:bg-white/70 hover:shadow-sm"
        >
          Главная
        </Link>
        <Link
          href="/menu"
          className="rounded-full px-4 py-2 text-sm font-medium text-zinc-800 transition hover:bg-white/70 hover:shadow-sm"
        >
          Меню
        </Link>
        <Link
          href="/about"
          className="rounded-full px-4 py-2 text-sm font-medium text-zinc-800 transition hover:bg-white/70 hover:shadow-sm"
        >
          О нас
        </Link>
        <Link
          href="/location"
          className="rounded-full px-4 py-2 text-sm font-medium text-zinc-800 transition hover:bg-white/70 hover:shadow-sm"
        >
          Где нас найти
        </Link>
      </nav>
    </header>
  );
}

