import type { TemplateConfig } from "@/src/templates/types";

export const assetBase = "/templates/jeda-di-kota";

export const config = {
  slug: "jeda-di-kota",
  name: "Jeda di Kota",
  category: "minimalis",
  description:
    "Undangan sinematik dengan suasana kota, transisi antarbab, dan galeri bento.",
  thumbnail: `${assetBase}/preview/cover.webp`,
  price: 499_000,
} satisfies TemplateConfig;

export const chapters = [
  {
    id: "undangan",
    label: "Pembuka",
    className: "hero on-photo",
    title: "main-title",
  },
  {
    id: "kisah",
    label: "Kisah perjalanan",
    className: "chapter-pane story paper",
    title: "story-title",
  },
  {
    id: "pria",
    label: "Mempelai pria",
    className: "portrait groom on-photo",
    title: "groom-title",
  },
  {
    id: "wanita",
    label: "Mempelai wanita",
    className: "portrait bride on-photo",
    title: "bride-title",
  },
  {
    id: "hitung-mundur",
    label: "Hitung mundur",
    className: "countdown on-photo",
    title: "count-title",
  },
  {
    id: "acara",
    label: "Jadwal pernikahan",
    className: "chapter-pane schedule paper",
    title: "schedule-title",
  },
  {
    id: "rsvp",
    label: "RSVP",
    className: "chapter-pane rsvp paper",
    title: "rsvp-title",
  },
  {
    id: "hadiah",
    label: "Dompet digital",
    className: "chapter-pane gifts ink",
    title: "gift-title",
  },
  {
    id: "galeri",
    label: "Galeri dan video",
    className: "chapter-pane gallery paper",
    title: "gallery-title",
  },
  {
    id: "penutup",
    label: "Terima kasih",
    className: "closing on-photo",
    title: "closing-title",
  },
] as const;
