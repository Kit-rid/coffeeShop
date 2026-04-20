import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "../_components/SiteHeader";

export default function WelcomePage() {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-[#fff7fb] font-sans text-zinc-900">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#ffd6ea] blur-3xl opacity-90" />
        <div className="absolute -top-28 right-[-6rem] h-80 w-80 rounded-full bg-[#ffeaa6] blur-3xl opacity-80" />
        <div className="absolute bottom-[-7rem] left-1/3 h-96 w-96 rounded-full bg-[#ffd6ea] blur-3xl opacity-60" />
      </div>

      <SiteHeader />

      <main className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 pb-16 pt-6 md:grid-cols-2 md:pb-24 md:pt-10">
        <section className="flex flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm text-zinc-700 ring-1 ring-black/5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#ff7fb7]" />
            <span>Добро пожаловать</span>
          </div>

          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-5xl">
            Fluttershy&apos;s Coffee
          </h1>

          <p className="max-w-xl text-pretty text-lg leading-8 text-zinc-700">
            Кофе с мягким характером, тёплая выпечка и уютный свет — чтобы день
            начинался нежно.
          </p>

          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/menu"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#ff7fb7] px-6 text-base font-semibold text-white shadow-sm transition hover:brightness-95 active:brightness-90"
            >
              Перейти в меню
              <span aria-hidden>→</span>
            </Link>
            <Link
              href="/location"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white/70 px-6 text-base font-semibold text-zinc-900 ring-1 ring-black/5 shadow-sm transition hover:bg-white/90"
            >
              Где мы находимся
            </Link>
          </div>
        </section>

        <section className="relative">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-white/70 p-6 ring-1 ring-black/5 shadow-sm">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#ffeaa6] opacity-70 blur-2xl" />
            <div className="absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#ffd6ea] opacity-80 blur-2xl" />

            <div className="relative grid gap-4">
              <div className="inline-flex items-center justify-between gap-4">
                <div className="text-sm font-semibold text-zinc-900">
                  Промо‑блок
                </div>
                <div className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-zinc-700 ring-1 ring-black/5">
                  новый день
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#ff7fb7] to-[#ffcf4d] p-6 text-white shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold opacity-95">
                      Сладкое утро
                    </div>
                    <div className="mt-1 text-xl font-semibold">
                      Латте + булочка = уют
                    </div>
                    <div className="mt-2 text-sm opacity-90">
                      Милый промо‑блок для приветственной страницы.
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
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

