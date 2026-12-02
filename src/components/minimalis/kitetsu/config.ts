import type { TemplateConfig } from "@/src/templates/types";

export const assetBase = "/templates/kitetsu";

export const config = {
  slug: "kitetsu",
  category: "minimalis",
  name: "Kitetsu",
  description:
    "Undangan terinspirasi Jepang dengan tekstur kayu, kertas washi, dan tiga nuansa.",
  price: 349_000,
  thumbnail: `${assetBase}/couple.webp`,
} satisfies TemplateConfig;

export const palettes = [
  { value: "hinoki", name: "Hinoki", description: "Kayu terang · washi" },
  { value: "sumi", name: "Sumi", description: "Kayu gelap · tinta" },
  { value: "aizome", name: "Aizome", description: "Indigo · walnut" },
] as const;

export type Palette = (typeof palettes)[number]["value"];
