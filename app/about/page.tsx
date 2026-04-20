import Link from "next/link";
import { SiteHeader } from "../_components/SiteHeader";

const VALUES = [
  {
    title: "Нежность к гостю",
    text: "Мы любим спокойный темп и тёплые слова. Здесь можно просто выдохнуть.",
  },
  {
    title: "Честный вкус",
    text: "Пусть напиток будет понятным: сбалансированным, чистым и стабильным.",
  },
  {
    title: "Забота о деталях",
    text: "Температура молока, чистота питчеров и свежесть — важнее “магии”.",
  },
  {
    title: "Маленькие радости",
    text: "Выпечка с утра и милые акценты — чтобы день стал чуточку лучше.",
  },
];

const APPROACH = [
  {
    title: "Зёрна и обжарка",
    text: "Берём понятные профили, где сладость и аромат раскрываются без горечи.",
  },
  {
    title: "Экстракция",
    text: "Следим за временем и помолом, чтобы каждый шот был предсказуемо вкусным.",
  },
  {
    title: "Молоко и альтернатива",
    text: "Вспениваем мягко и аккуратно. Есть растительные варианты под настроение.",
  },
];

export default function AboutPage() {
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
            <span className="h-2 w-2 rounded-full bg-[#ff7fb7]" />
            <span>О нас</span>
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">
            О Fluttershy&apos;s Coffee
          </h1>
          <p className="mt-2 max-w-3xl text-lg leading-8 text-zinc-700">
            Мы готовим кофе аккуратно и стабильно: понятный вкус, мягкое молоко,
            свежая выпечка и спокойная атмосфера — чтобы хотелось возвращаться.
          </p>
        </div>
      </header>

      <main className="relative mx-auto w-full max-w-6xl px-6 pb-16 pt-6">
        <section className="relative overflow-hidden rounded-[2rem] bg-white/70 p-6 ring-1 ring-black/5 shadow-sm">
          <div className="absolute -right-14 -top-14 h-52 w-52 rounded-full bg-[#ffeaa6] blur-3xl opacity-70" />
          <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#ffd6ea] blur-3xl opacity-70" />
          <div className="relative">
            <h2 className="text-xl font-semibold">История и концепция</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-700">
              Fluttershy&apos;s Coffee — это маленькая кофейня, где важны тихие
              разговоры, тёплый свет и напитки, которые не “кричат”, а
              поддерживают. Мы сделали палитру розового и жёлтого, чтобы даже
              пасмурный день выглядел как уютная открытка.
            </p>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-xl font-semibold">Ценности</h2>
            <div className="text-sm text-zinc-600">как мы работаем</div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="rounded-[1.75rem] bg-white/70 p-5 ring-1 ring-black/5 shadow-sm"
              >
                <div className="text-base font-semibold text-zinc-900">
                  {v.title}
                </div>
                <div className="mt-1 text-sm leading-7 text-zinc-700">
                  {v.text}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <div className="rounded-[2rem] bg-gradient-to-r from-[#ff7fb7] to-[#ffcf4d] p-6 text-white shadow-sm">
            <div className="text-sm font-semibold opacity-95">
              Подход к приготовлению кофе
            </div>
            <div className="mt-1 text-lg font-semibold">
              Стабильность важнее “случайного идеала”
            </div>
            <div className="mt-2 text-sm opacity-90">
              Мы любим, когда напиток вкусный каждый раз — и это достигается
              вниманием к процессу.
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {APPROACH.map((a) => (
              <div
                key={a.title}
                className="rounded-[1.75rem] bg-white/70 p-5 ring-1 ring-black/5 shadow-sm"
              >
                <div className="text-base font-semibold text-zinc-900">
                  {a.title}
                </div>
                <div className="mt-1 text-sm leading-7 text-zinc-700">
                  {a.text}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

