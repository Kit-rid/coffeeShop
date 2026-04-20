import Link from "next/link";
import { MENU_CATEGORIES, MENU_ITEMS } from "./data";
import { SiteHeader } from "../_components/SiteHeader";

export default function MenuPage() {
  return (
    <div className="min-h-dvh bg-[#fff7fb] text-zinc-900">
      <SiteHeader />

      <header className="mx-auto w-full max-w-6xl px-6 pb-2 pt-1">
        <div className="rounded-[2rem] bg-white/70 p-6 ring-1 ring-black/5 shadow-sm">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm text-zinc-700 ring-1 ring-black/5">
            <span className="h-2 w-2 rounded-full bg-[#ffcf4d]" />
            <span>Меню</span>
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">
            Меню Fluttershy&apos;s Coffee
          </h1>
          <p className="mt-2 max-w-2xl text-lg leading-8 text-zinc-700">
            Любимые напитки, десерты и завтраки — всё, что нужно для уютного
            утра. Нажми на карточку, чтобы открыть страницу позиции.
          </p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 pb-16 pt-6">
        <div className="grid gap-8">
          {MENU_CATEGORIES.map((category) => {
            const items = MENU_ITEMS.filter((i) => i.category === category);
            return (
              <section
                key={category}
                className="relative overflow-hidden rounded-[2rem] bg-white/70 p-6 ring-1 ring-black/5 shadow-sm"
              >
                <div className="absolute -right-14 -top-14 h-48 w-48 rounded-full bg-[#ffeaa6] blur-3xl opacity-70" />
                <div className="absolute -bottom-14 -left-14 h-48 w-48 rounded-full bg-[#ffd6ea] blur-3xl opacity-70" />

                <div className="relative">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <h2 className="text-xl font-semibold">{category}</h2>
                    <div className="text-sm text-zinc-600">
                      {items.length} поз.
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {items.map((item) => (
                      <Link
                        key={item.slug}
                        href={`/menu/${item.slug}`}
                        className="group rounded-3xl bg-white/80 p-5 ring-1 ring-black/5 transition hover:bg-white hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7fb7]/60"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <div className="text-base font-semibold text-zinc-900">
                              {item.name}
                            </div>
                            <div className="mt-1 text-sm text-zinc-600">
                              {item.description}
                            </div>
                          </div>

                          <div className="shrink-0 rounded-full bg-gradient-to-r from-[#ff7fb7] to-[#ffcf4d] px-3 py-1 text-sm font-semibold text-white">
                            {item.priceRub}₽
                          </div>
                        </div>

                        <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900">
                          Подробнее
                          <span
                            aria-hidden
                            className="transition-transform group-hover:translate-x-0.5"
                          >
                            →
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}

