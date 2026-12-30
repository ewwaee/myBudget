import type { Category } from "./types";

export const initialCategories: Category[] = [
  {
    id: "1",
    name: "Продукты",
    icon: "🛒",
    limit: 100000,
    spent: 20000,
  },
  {
    id: "2",
    name: "Подписки",
    icon: "📱",
    limit: 12000,
    spent: 2000,
  },
  {
    id: "3",
    name: "Кафе",
    icon: "☕",
    limit: 50000,
    spent: 20000,
  },
];
