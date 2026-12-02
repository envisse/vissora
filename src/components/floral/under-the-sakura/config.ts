import type { TemplateConfig } from "@/src/templates/types";

export const assetBase = "/templates/under-the-sakura";

export const config = {
  slug: "under-the-sakura",
  category: "floral",
  name: "Under the Sakura",
  description:
    "Undangan bernuansa sakura dengan foto taman, ranting berayun, dan kelopak melayang.",
  thumbnail: `${assetBase}/canopy.webp`,
  price: 349_000,
} satisfies TemplateConfig;
