import type { TemplateConfig } from "@/src/templates/types";

export const assetBase = "/templates/the-red-silk-vow";

export const config = {
  slug: "the-red-silk-vow",
  category: "tradisional",
  name: "The Red Silk Vow",
  description:
    "Undangan adat Tionghoa dengan pembuka video, ornamen bordir merah-emas, dan sembilan bab.",
  thumbnail: `${assetBase}/preview/cover.webp`,
  price: 499_000,
} satisfies TemplateConfig;

export const chapters = [
  { id: "awal", label: "Pembuka", className: "hero dark", title: "main-title" },
  {
    id: "kutipan",
    label: "Kutipan",
    className: "quote paper",
    title: "quote-title",
  },
  {
    id: "mempelai",
    label: "Mempelai",
    className: "couple dark",
    title: "couple-title",
  },
  {
    id: "acara",
    label: "Acara",
    className: "schedule paper",
    title: "event-title",
  },
  { id: "rsvp", label: "RSVP", className: "rsvp dark", title: "rsvp-title" },
  {
    id: "dompet",
    label: "Dompet",
    className: "gifts paper",
    title: "gift-title",
  },
  {
    id: "kisah",
    label: "Kisah",
    className: "story dark",
    title: "story-title",
  },
  {
    id: "galeri",
    label: "Galeri",
    className: "gallery paper",
    title: "gallery-title",
  },
  {
    id: "penutup",
    label: "Penutup",
    className: "closing dark",
    title: "closing-title",
  },
] as const;
