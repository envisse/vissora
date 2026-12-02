import type { TemplateConfig } from "@/src/templates/types";

export const assetBase = "/templates/serene-vows";

export const config = {
  slug: "serene-vows",
  category: "minimalis",
  name: "Serene Vows",
  description:
    "Undangan foto bernuansa krem dan emas yang diadaptasi dari Raka – Nova.",
  price: 199_000,
  thumbnail: `${assetBase}/thumbnail.webp`,
} satisfies TemplateConfig;
