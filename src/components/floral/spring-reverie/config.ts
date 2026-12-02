import type { TemplateConfig } from "@/src/templates/types";

export const assetBase = "/templates/spring-reverie";

export const config = {
  slug: "spring-reverie",
  category: "floral",
  name: "Spring Reverie",
  description:
    "Jurnal musim semi dengan foto pernikahan di taman, serbuk bunga melayang, dan tiga pilihan nuansa.",
  thumbnail: `${assetBase}/wedding-cover.webp`,
  price: 349_000,
} satisfies TemplateConfig;

export const themes = [
  {
    id: "meadow",
    name: "Meadow",
    description: "Hijau daun dan krem",
    color: "#dbe875",
  },
  {
    id: "rose-petal",
    name: "Rose Petal",
    description: "Merah muda dan mauve",
    color: "#f5c6c7",
  },
  {
    id: "lavender-mist",
    name: "Lavender Mist",
    description: "Ungu lavender dan plum",
    color: "#dfcff5",
  },
] as const;

export type SpringTheme = (typeof themes)[number]["id"];

export function isSpringTheme(value: unknown): value is SpringTheme {
  return themes.some(({ id }) => id === value);
}
