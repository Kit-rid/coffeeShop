import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getMenuItemBySlug, MENU_ITEMS } from "../data";
import { SiteHeader } from "../../_components/SiteHeader";

type Props = {
  params: Promise<{ slug: string }>;
};

function svgDataUrl({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}): string {
  const safeTitle = title.length > 28 ? `${title.slice(0, 28)}…` : title;
  const safeSubtitle = subtitle.length > 36 ? `${subtitle.slice(0, 36)}…` : subtitle;

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffd6ea"/>
        <stop offset="0.55" stop-color="#fff7fb"/>
        <stop offset="1" stop-color="#ffeaa6"/>
      </linearGradient>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="10" stdDeviation="18" flood-color="#000000" flood-opacity="0.14"/>
      </filter>
    </defs>
    <rect width="1200" height="800" rx="72" fill="url(#bg)"/>
    <circle cx="1040" cy="140" r="190" fill="#ffcf4d" opacity="0.35"/>
    <circle cx="210" cy="680" r="240" fill="#ff7fb7" opacity="0.25"/>
    <g filter="url(#shadow)">
      <rect x="120" y="190" width="960" height="420" rx="56" fill="#ffffff" opacity="0.72"/>
    </g>
    <text x="600" y="370" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="64" font-weight="700" fill="#18181b">
      ${safeTitle.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")}
    </text>
    <text x="600" y="440" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="28" font-weight="600" fill="#52525b">
      ${safeSubtitle.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")}
    </text>
    <text x="600" y="540" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="600" fill="#18181b">
      Fluttershy&apos;s Coffee
    </text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function generateStaticParams() {
  return MENU_ITEMS.map((i) => ({ slug: i.slug }));
}

export default async function MenuItemPage({ params }: Props) {
  const { slug } = await params;
  const item = getMenuItemBySlug(slug);
  if (!item) notFound();

  return (
    <div className="min-h-dvh bg-[#fff7fb] text-zinc-900">
      <SiteHeader />

      <header className="mx-auto w-full max-w-6xl px-6 pb-2 pt-1">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm text-zinc-700 ring-1 ring-black/5 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#ff7fb7]" />
              <span>{item.category}</span>
            </div>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight">
              {item.name}
            </h1>
            <p className="mt-2 text-lg leading-8 text-zinc-700">
              {item.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="shrink-0 rounded-full bg-gradient-to-r from-[#ff7fb7] to-[#ffcf4d] px-4 py-2 text-base font-semibold text-white shadow-sm">
              {item.priceRub}₽
            </div>
            <Link
              href="/menu"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white/70 px-6 text-base font-semibold text-zinc-900 ring-1 ring-black/5 shadow-sm transition hover:bg-white/90"
            >
              ← Назад в меню
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 pb-16 pt-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-white/70 p-6 ring-1 ring-black/5 shadow-sm">
          <div className="absolute -right-14 -top-14 h-52 w-52 rounded-full bg-[#ffeaa6] blur-3xl opacity-70" />
          <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#ffd6ea] blur-3xl opacity-70" />

          <div className="relative grid gap-4">
            <div className="overflow-hidden rounded-[1.75rem] ring-1 ring-black/5 bg-white/60">
              <Image
                src={svgDataUrl({ title: item.name, subtitle: item.category })}
                alt={item.name}
                width={1200}
                height={800}
                className="h-auto w-full"
                priority
              />
            </div>

            <div className="text-sm font-semibold text-zinc-900">
              Описание
            </div>
            <div className="text-sm leading-7 text-zinc-700">
              {item.description}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {[item.category, "свежее", "милое"].map((tag) => (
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
      </main>
    </div>
  );
}

