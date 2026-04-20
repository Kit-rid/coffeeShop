export type MenuItem = {
  slug: string;
  name: string;
  description: string;
  priceRub: number;
  category: "Кофе" | "Чай" | "Десерты" | "Завтрак";
};

export const MENU_ITEMS: MenuItem[] = [
  {
    slug: "espresso",
    name: "Эспрессо",
    description: "Яркий и короткий шот — чистый вкус зерна.",
    priceRub: 129,
    category: "Кофе",
  },
  {
    slug: "cappuccino",
    name: "Капучино",
    description: "Мягкая пенка и сбалансированный вкус.",
    priceRub: 179,
    category: "Кофе",
  },
  {
    slug: "honey-latte",
    name: "Медовый латте",
    description: "Мёд, корица и солнечное настроение.",
    priceRub: 189,
    category: "Кофе",
  },
  {
    slug: "pink-raf",
    name: "Розовый раф",
    description: "Клубника, сливки и очень нежный характер.",
    priceRub: 199,
    category: "Кофе",
  },
  {
    slug: "jasmine-tea",
    name: "Жасминовый чай",
    description: "Лёгкий аромат и спокойный вечер.",
    priceRub: 149,
    category: "Чай",
  },
  {
    slug: "lemon-tea",
    name: "Чай с лимоном",
    description: "Классика: бодрит и согревает.",
    priceRub: 139,
    category: "Чай",
  },
  {
    slug: "cinnamon-bun",
    name: "Булочка с корицей",
    description: "Тёплая, как плед. Идеально к латте.",
    priceRub: 99,
    category: "Десерты",
  },
  {
    slug: "cheesecake-vanilla",
    name: "Чизкейк ванильный",
    description: "Нежный сливочный кусочек счастья.",
    priceRub: 169,
    category: "Десерты",
  },
  {
    slug: "macarons-2",
    name: "Макарон (2 шт.)",
    description: "Лимон и малина — дуэт для настроения.",
    priceRub: 149,
    category: "Десерты",
  },
  {
    slug: "granola-bowl",
    name: "Гранола-боул",
    description: "Йогурт, фрукты и хрустящая гранола.",
    priceRub: 219,
    category: "Завтрак",
  },
  {
    slug: "croissant",
    name: "Круассан",
    description: "Сливочный и слоистый — как утро мечты.",
    priceRub: 159,
    category: "Завтрак",
  },
];

export const MENU_CATEGORIES: MenuItem["category"][] = [
  "Кофе",
  "Чай",
  "Завтрак",
  "Десерты",
];

export function getMenuItemBySlug(slug: string): MenuItem | undefined {
  return MENU_ITEMS.find((i) => i.slug === slug);
}

