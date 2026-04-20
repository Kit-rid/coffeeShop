import Link from "next/link";
import { SiteHeader } from "../_components/SiteHeader";

const ADDRESS = "г. Москва, ул. Примерная, 12 (вход со двора)";
const HOURS = [
  { days: "Пн–Пт", time: "08:00–21:00" },
  { days: "Сб–Вс", time: "10:00–22:00" },
];
const CONTACTS = [
  { label: "Телефон", value: "+7 (999) 123‑45‑67" },
  { label: "Telegram", value: "@fluttershyscoffee" },
  { label: "Email", value: "hello@fluttershys.coffee" },
];

export default function LocationPage() {
  return (
    <div className="min-h-dvh bg-[#fff7fb] text-zinc-900">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#ffd6ea] blur-3xl opacity-80" />
        <div className="absolute -top-28 right-[-6rem] h-80 w-80 rounded-full bg-[#ffeaa6] blur-3xl opacity-75" />
        <div className="absolute bottom-[-8rem] left-1/3 h-96 w-96 rounded-full bg-[#ffd6ea] blur-3xl opacity-55" />
      </div>

      <SiteHeader />

      <header className="relative mx-auto w-full max-w-6xl px-6 pb-2 pt-1">
        <div className="rounded-[2rem] bg-white/70 p-6 ring-1 ring-black/5 shadow-sm">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm text-zinc-700 ring-1 ring-black/5">
            <span className="h-2 w-2 rounded-full bg-[#ffcf4d]" />
            <span>Где нас найти</span>
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">
            Контакты и адрес
          </h1>
          <p className="mt-2 max-w-3xl text-lg leading-8 text-zinc-700">
            Заходи за кофе по пути — мы рядом. Тут адрес, часы работы и контакты.
          </p>
        </div>
      </header>

      <main className="relative mx-auto w-full max-w-6xl px-6 pb-16 pt-6">
        <div className="grid gap-6 md:grid-cols-2">
          <section className="relative overflow-hidden rounded-[2rem] bg-white/70 p-6 ring-1 ring-black/5 shadow-sm">
            <div className="absolute -right-14 -top-14 h-52 w-52 rounded-full bg-[#ffeaa6] blur-3xl opacity-70" />
            <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#ffd6ea] blur-3xl opacity-70" />

            <div className="relative grid gap-5">
              <div>
                <div className="text-sm font-semibold text-zinc-900">Адрес</div>
                <div className="mt-1 text-sm leading-7 text-zinc-700">
                  {ADDRESS}
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-zinc-900">
                  Часы работы
                </div>
                <div className="mt-2 grid gap-2">
                  {HOURS.map((h) => (
                    <div
                      key={h.days}
                      className="flex items-center justify-between rounded-2xl bg-white/80 px-4 py-3 text-sm ring-1 ring-black/5"
                    >
                      <span className="font-medium text-zinc-800">{h.days}</span>
                      <span className="font-semibold text-zinc-900">
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-zinc-900">
                  Контакты
                </div>
                <div className="mt-2 grid gap-2">
                  {CONTACTS.map((c) => (
                    <div
                      key={c.label}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white/80 px-4 py-3 text-sm ring-1 ring-black/5"
                    >
                      <span className="text-zinc-600">{c.label}</span>
                      <span className="font-semibold text-zinc-900">
                        {c.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="relative overflow-hidden rounded-[2rem] bg-white/70 p-6 ring-1 ring-black/5 shadow-sm">
            <div className="absolute -right-14 -top-14 h-52 w-52 rounded-full bg-[#ffd6ea] blur-3xl opacity-70" />
            <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#ffeaa6] blur-3xl opacity-70" />

            <div className="relative">
              <div className="flex items-end justify-between gap-4">
                <h2 className="text-xl font-semibold">Карта</h2>
              </div>

              <div className="mt-4 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#ffd6ea] via-white to-[#ffeaa6] p-1 ring-1 ring-black/5">
                <div className="rounded-[1.65rem] bg-white/70 p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-sm font-semibold text-zinc-900">
                      Заглушка под карту
                    </div>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        ADDRESS,
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-12 items-center justify-center rounded-full bg-[#ff7fb7] px-6 text-base font-semibold text-white shadow-sm transition hover:brightness-95 active:brightness-90"
                    >
                      Открыть в картах →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

