import type { TemplateConfig } from "@/src/templates/types";

export const assetBase = "/templates/midnight";

export const config = {
  slug: "midnight",
  category: "minimalis",
  name: "Midnight",
  description:
    "Undangan editorial di tepi laut dengan nuansa malam dan galeri bergaya album.",
  thumbnail: `${assetBase}/cover.webp`,
  price: 349_000,
} satisfies TemplateConfig;

export const tones = [
  { id: "midnight", label: "Midnight", color: "#6c84b7" },
  { id: "moonlit", label: "Moonlit", color: "#b6cdd6" },
  { id: "afterglow", label: "Afterglow", color: "#c9a7cd" },
] as const;

export type Tone = (typeof tones)[number]["id"];

export const chapters = [
  { id: "awal", label: "Sampul" },
  { id: "mempelai", label: "Mempelai" },
  { id: "cerita", label: "Cerita kami" },
  { id: "acara", label: "Hari pernikahan" },
  { id: "galeri", label: "Galeri" },
  { id: "rsvp", label: "RSVP" },
  { id: "amplop", label: "Amplop digital" },
  { id: "penutup", label: "Penutup" },
] as const;
