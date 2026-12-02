import type { TemplateConfig } from "@/src/templates/types";

export const assetBase = "/templates/ivory-letter";

export const config = {
  slug: "ivory-letter",
  category: "minimalis",
  name: "Ivory Letter",
  description:
    "Undangan bergaya surat dengan ornamen botani, video pembuka, dan tiga palet.",
  price: 349_000,
  thumbnail: `${assetBase}/gallery-4.webp`,
} satisfies TemplateConfig;

export const coverStyles = [
  {
    value: "botanica",
    name: "Botanica",
    label: "Ivory Botanica · Lembut & romantis",
  },
  {
    value: "cinematic",
    name: "Sinematik",
    label: "Cinematic Vow · Personal & intimate",
  },
  {
    value: "editorial",
    name: "Editorial",
    label: "Pure Editorial · Bersih & modern",
  },
] as const;

export const palettes = [
  {
    value: "ivory",
    name: "Ivory Letter",
    description: "Hangat & timeless",
    color: "#a38b62",
  },
  {
    value: "azure",
    name: "Azure Vow",
    description: "Tenang & modern",
    color: "#52728a",
  },
  {
    value: "olive",
    name: "Olive Poem",
    description: "Natural & intimate",
    color: "#67715c",
  },
] as const;

export type CoverStyle = (typeof coverStyles)[number]["value"];
export type Palette = (typeof palettes)[number]["value"];
