import type { TemplateConfig } from "@/src/templates/types";

export const assetBase = "/templates/laras-keraton";

export const config = {
  slug: "laras-keraton",
  category: "tradisional",
  name: "Laras Keraton",
  description:
    "Undangan editorial bernuansa keraton Jawa dengan tiga palet dan montase prewedding.",
  thumbnail: `${assetBase}/cover-wide.webp`,
  price: 349_000,
} satisfies TemplateConfig;

export const tones = [
  { id: "soga", name: "Soga", color: "#d0a365" },
  { id: "malam", name: "Malam", color: "#b67e80" },
  { id: "lumut", name: "Lumut", color: "#a6a87b" },
] as const;

export type Tone = (typeof tones)[number]["id"];

export const chapters = [
  { id: "sampul", label: "Sampul" },
  { id: "mempelai", label: "Mempelai" },
  { id: "acara", label: "Jadwal pernikahan" },
  { id: "galeri", label: "Galeri" },
  { id: "video", label: "Video" },
  { id: "rsvp", label: "RSVP" },
  { id: "amplop-digital", label: "Amplop digital" },
  { id: "penutup", label: "Penutup" },
] as const;
