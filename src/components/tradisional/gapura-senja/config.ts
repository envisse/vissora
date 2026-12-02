import type { TemplateConfig } from "@/src/templates/types";

export const assetBase = "/templates/gapura-senja";

export const config = {
  slug: "gapura-senja",
  category: "tradisional",
  name: "Gapura Senja",
  description:
    "Undangan adat Bali dengan ukiran gapura, tiga pilihan nuansa, dan galeri bento.",
  thumbnail: `${assetBase}/preview/cover.webp`,
  price: 499_000,
} satisfies TemplateConfig;

export const tones = [
  {
    id: "bara",
    name: "Bara Senja",
    description: "Terakota dan tembaga",
    color: "#ab5b37",
  },
  {
    id: "paras",
    name: "Paras Gading",
    description: "Batu paras dan emas tua",
    color: "#a98a4c",
  },
  {
    id: "rimba",
    name: "Rimba Teduh",
    description: "Hijau gelap dan kuningan",
    color: "#697d4c",
  },
] as const;

export type GapuraTone = (typeof tones)[number]["id"];

export function isGapuraTone(value: unknown): value is GapuraTone {
  return tones.some(({ id }) => id === value);
}

export const chapters = [
  {
    id: "awal",
    label: "Pembuka",
    className: "hero night",
    title: "main-title",
  },
  { id: "kutipan", label: "Kutipan", className: "quote", title: "quote-title" },
  { id: "mempelai", label: "Mempelai", className: "couple", title: null },
  {
    id: "countdown",
    label: "Hitung mundur",
    className: "countdown night",
    title: "count-title",
  },
  {
    id: "acara",
    label: "Jadwal acara",
    className: "events",
    title: "event-title",
  },
  { id: "rsvp", label: "RSVP", className: "rsvp", title: "rsvp-title" },
  {
    id: "dompet",
    label: "Dompet digital",
    className: "gift night",
    title: "gift-title",
  },
  {
    id: "kisah",
    label: "Kisah kami",
    className: "story",
    title: "story-title",
  },
  {
    id: "galeri",
    label: "Galeri",
    className: "gallery",
    title: "gallery-title",
  },
  {
    id: "penutup",
    label: "Penutup",
    className: "closing night",
    title: "closing-title",
  },
] as const;
