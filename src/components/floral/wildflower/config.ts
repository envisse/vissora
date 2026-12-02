import type { TemplateConfig } from "@/src/templates/types";

export const assetBase = "/templates/wildflower";

export const config = {
  slug: "wildflower",
  category: "floral",
  name: "Wildflower",
  description:
    "Undangan bertema taman dengan bunga liar yang bergerak, potret melengkung, dan galeri mosaik.",
  thumbnail: `${assetBase}/cover.webp`,
  price: 349_000,
} satisfies TemplateConfig;
