import type { TemplateConfig } from "@/src/templates/types";

export const assetBase = "/templates/lirih";

export const config = {
  slug: "lirih",
  name: "Lirih",
  category: "minimalis",
  description:
    "Undangan layar penuh bernuansa gading dengan visual senja, partikel cahaya, dan galeri geser.",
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
