import type { TemplateConfig } from "@/src/templates/types";

export const assetBase = "/templates/teduh";

export const config = {
  slug: "teduh",
  name: "Teduh",
  category: "minimalis",
  description:
    "Undangan foto penuh bernuansa hijau sage dengan bingkai paspartu, tirai pembuka, dan galeri layar penuh.",
  thumbnail: `${assetBase}/preview/cover.webp`,
  price: 349_000,
} satisfies TemplateConfig;

export const sections = [
  { id: "beranda", label: "Beranda" },
  { id: "kisah", label: "Kisah" },
  { id: "pria", label: "Mempelai Pria" },
  { id: "wanita", label: "Mempelai Wanita" },
  { id: "hitung", label: "Hitung Mundur" },
  { id: "acara", label: "Acara" },
  { id: "rsvp", label: "RSVP" },
  { id: "hadiah", label: "Hadiah" },
  { id: "galeri", label: "Galeri" },
  { id: "terima-kasih", label: "Terima Kasih" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

/** Batas foto galeri pada tema Teduh. */
export const galleryLimit = 8;
