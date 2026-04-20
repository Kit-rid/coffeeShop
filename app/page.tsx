import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "./_components/SiteHeader";

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-[#fff7fb] font-sans text-zinc-900">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#ffd6ea] blur-3xl opacity-90" />
        <div className="absolute -top-28 right-[-6rem] h-80 w-80 rounded-full bg-[#ffeaa6] blur-3xl opacity-80" />
        <div className="absolute bottom-[-7rem] left-1/3 h-96 w-96 rounded-full bg-[#ffd6ea] blur-3xl opacity-60" />
      </div>

      <SiteHeader />

      <main className="relative mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-10 px-6 pb-16 pt-6 md:grid-cols-2 md:pb-24 md:pt-10">
        <section className="flex flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm text-zinc-700 ring-1 ring-black/5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#ff7fb7]" />
            <span>Нежная атмосфера в розово‑жёлтых оттенках</span>
          </div>

          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-5xl">
            Кофейня, где латте
            <span className="relative mx-2 inline-block">
              <span className="relative z-10">обнимает</span>
              <span className="absolute -inset-x-2 bottom-1 -z-0 h-4 rounded-full bg-[#ffeaa6] opacity-90" />
            </span>
            настроение
          </h1>

          <p className="max-w-xl text-pretty text-lg leading-8 text-zinc-700">
            Свежая выпечка, заботливые бариста и мягкий свет. Забегайте за
            капучино, берите булочку с корицей и оставайтесь на десерт.
          </p>

          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/menu"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#ff7fb7] px-6 text-base font-semibold text-white shadow-sm transition hover:brightness-95 active:brightness-90"
            >
              Открыть меню
              <span aria-hidden>→</span>
            </Link>
          </div>

          <div className="grid w-full grid-cols-2 gap-3 pt-2 sm:max-w-md">
            <div className="rounded-3xl bg-white/70 p-4 ring-1 ring-black/5 shadow-sm">
              <div className="text-sm font-semibold text-zinc-900">
                Обжарка дня
              </div>
              <div className="text-sm text-zinc-600">ваниль • карамель • мёд</div>
            </div>
            <div className="rounded-3xl bg-white/70 p-4 ring-1 ring-black/5 shadow-sm">
              <div className="text-sm font-semibold text-zinc-900">С собой</div>
              <div className="text-sm text-zinc-600">скидка 10% на кофе</div>
            </div>
          </div>
        </section>

        <section className="relative">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-white/70 p-6 ring-1 ring-black/5 shadow-sm">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#ffeaa6] opacity-70 blur-2xl" />
            <div className="absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#ffd6ea] opacity-80 blur-2xl" />

            <div className="relative grid gap-4">
              <div className="inline-flex items-center justify-between gap-4">
                <div className="text-sm font-semibold text-zinc-900">
                  Сегодня особенно вкусно
                </div>
                <div className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-zinc-700 ring-1 ring-black/5">
                  новинка
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white/80 p-5 ring-1 ring-black/5">
                  <div className="text-base font-semibold text-zinc-900">
                    Розовый раф
                  </div>
                  <div className="mt-1 text-sm text-zinc-600">
                    клубника • сливки • нежность
                  </div>
                  <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900">
                    199₽ <span className="text-xs font-medium text-zinc-500">/ 250 мл</span>
                  </div>
                </div>
                <div className="rounded-3xl bg-white/80 p-5 ring-1 ring-black/5">
                  <div className="text-base font-semibold text-zinc-900">
                    Медовый латте
                  </div>
                  <div className="mt-1 text-sm text-zinc-600">
                    мёд • корица • солнце
                  </div>
                  <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900">
                    189₽ <span className="text-xs font-medium text-zinc-500">/ 250 мл</span>
                  </div>
                </div>
              </div>

              <div
                id="promo"
                className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#ff7fb7] to-[#ffcf4d] p-5 text-white shadow-sm"
              >
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/25 blur-2xl" />
                <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
                <div className="relative flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold opacity-95">
                      Промо‑настроение
                    </div>
                    <div className="mt-1 text-xl font-semibold">
                      2 напитка = мини‑десерт в подарок
                    </div>
                    <div className="mt-2 text-sm opacity-90">
                      Только для прототипа — просто чтобы было мило.
                    </div>
                  </div>
                  <div className="hidden sm:block">
                    <Image
                      src="/window.svg"
                      alt="Промо-иконка"
                      width={88}
                      height={88}
                      className="opacity-95 drop-shadow-sm"
                      priority
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {[
                  "Wi‑Fi",
                  "молоко на выбор",
                  "выпечка с утра",
                  "милый интерьер",
                  "без спешки",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-zinc-700 ring-1 ring-black/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative mx-auto w-full max-w-6xl px-6 pb-10 text-sm text-zinc-600">
        <div className="flex flex-col gap-2 border-t border-black/5 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} Fluttershy&apos;s Coffee</div>
        </div>
      </footer>
    </div>
  );
}
