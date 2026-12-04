import type { TemplateConfig } from "@/src/templates/types";

export const assetBase = "/templates/cakrawala";

export const config = {
  slug: "cakrawala",
  name: "Cakrawala",
  category: "minimalis",
  description:
    "Undangan foto penuh bernuansa langit biru dengan sampul menembus awan, navigasi altimeter, dan kartu rekening bergaya langit.",
  thumbnail: `${assetBase}/preview/cover.webp`,
  price: 349_000,
} satisfies TemplateConfig;

export const sections = [
  { id: "beranda", label: "Beranda" },
  { id: "kisah", label: "Kisah" },
  { id: "pria", label: "Mempelai pria" },
  { id: "wanita", label: "Mempelai wanita" },
  { id: "hitung", label: "Hitung mundur" },
  { id: "acara", label: "Acara" },
  { id: "rsvp", label: "RSVP" },
  { id: "hadiah", label: "Tanda kasih" },
  { id: "galeri", label: "Galeri" },
  { id: "terima-kasih", label: "Terima kasih" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

/** Batas foto galeri pada tema Cakrawala. */
export const galleryLimit = 8;
