import { config as sakura } from "@/src/components/floral/under-the-sakura/config";
import { config as wildflower } from "@/src/components/floral/wildflower/config";
import { config as cakrawala } from "@/src/components/minimalis/cakrawala/config";
import { config as ivoryLetter } from "@/src/components/minimalis/ivory-letter/config";
import { config as jedaDiKota } from "@/src/components/minimalis/jeda-di-kota/config";
import { config as kitetsu } from "@/src/components/minimalis/kitetsu/config";
import { config as lirih } from "@/src/components/minimalis/lirih/config";
import { config as midnight } from "@/src/components/minimalis/midnight/config";
import { config as sereneVows } from "@/src/components/minimalis/serene-vows/config";
import { config as teduh } from "@/src/components/minimalis/teduh/config";
import { config as gapuraSenja } from "@/src/components/tradisional/gapura-senja/config";
import { config as larasKeraton } from "@/src/components/tradisional/laras-keraton/config";
import { config as redSilkVow } from "@/src/components/tradisional/the-red-silk-vow/config";
import type { AudioClip } from "../audio";

export const sections = [
  { id: "couple", label: "Mempelai" },
  { id: "events", label: "Acara" },
  { id: "text", label: "Teks" },
  { id: "gallery", label: "Galeri" },
  { id: "audio", label: "Musik" },
] as const;

export type Section = (typeof sections)[number]["id"];

export const editorThemes = [
  {
    slug: "cloud-nine",
    name: "Cloud Nine",
    paper: "#edf5fb",
    ink: "#3e6079",
    accent: "#527b98",
  },
  { ...sereneVows, paper: "#fffbf3", ink: "#5d4329", accent: "#895d36" },
  { ...ivoryLetter, paper: "#f7f3eb", ink: "#464439", accent: "#816749" },
  { ...kitetsu, paper: "#f3eee4", ink: "#34372d", accent: "#82623d" },
  { ...jedaDiKota, paper: "#f3eee5", ink: "#231f1b", accent: "#665b50" },
  { ...cakrawala, paper: "#07131f", ink: "#e6f1fb", accent: "#a9d0ee" },
  { ...teduh, paper: "#0e110d", ink: "#e3e8d8", accent: "#9caa8f" },
  { ...lirih, paper: "#0c0b0a", ink: "#efe6d6", accent: "#c9b08e" },
  { ...midnight, paper: "#101928", ink: "#f7f5ed", accent: "#bbc9e0" },
  { ...larasKeraton, paper: "#241b17", ink: "#f7edda", accent: "#e2ba78" },
  { ...wildflower, paper: "#f8f3e5", ink: "#263621", accent: "#354b30" },
  { ...sakura, paper: "#faf5ef", ink: "#292c24", accent: "#8d505e" },
  { ...gapuraSenja, paper: "#f3eadb", ink: "#352319", accent: "#ab5b37" },
  { ...redSilkVow, paper: "#fff2df", ink: "#430d1c", accent: "#74182c" },
];

export type EditorTheme = (typeof editorThemes)[number];

export type Person = {
  name: string;
  nickname: string;
  father: string;
  mother: string;
  photo?: string;
};
export type EditorEvent = {
  id: string;
  title: string;
  date: string;
  start: string;
  end: string;
  timezone: "WIB" | "WITA" | "WIT";
  venue: string;
  address: string;
  mapsUrl: string;
};
export type EditorPhoto = { id: string; src: string; name: string };
export type Gallery = {
  enabled: boolean;
  title: string;
  description: string;
  photos: EditorPhoto[];
};
export type InvitationText = {
  title: string;
  introduction: string;
  eventTitle: string;
  eventDescription: string;
  closing: string;
};
export type DraftAudio = AudioClip & {
  name: string;
  duration: number;
  startAt: number;
  endAt: number;
  enabled: boolean;
};
export type Draft = {
  bride: Person;
  groom: Person;
  events: EditorEvent[];
  text: InvitationText;
  gallery: Gallery;
  audio?: DraftAudio;
};

const ceremony: EditorEvent = {
  id: "akad",
  title: "Akad nikah",
  date: "2027-02-21",
  start: "09:00",
  end: "10:00",
  timezone: "WITA",
  venue: "Gedung Graha Bahagia",
  address: "Jl. Melati No. 12, Samarinda",
  mapsUrl: "",
};

export const demoDraft: Draft = {
  bride: {
    name: "Alya Putri",
    nickname: "Alya",
    father: "Bpk Ahmad",
    mother: "Ibu Sari",
  },
  groom: {
    name: "Raka Pratama",
    nickname: "Raka",
    father: "Bpk Budi",
    mother: "Ibu Rini",
  },
  events: [
    ceremony,
    {
      ...ceremony,
      id: "resepsi",
      title: "Resepsi",
      start: "11:00",
      end: "15:00",
    },
  ],
  text: {
    title: "Dua hati, satu cerita.",
    introduction: "Bersama keluarga, kami mengundangmu ke hari bahagia kami.",
    eventTitle: "Catat tanggalnya, ya.",
    eventDescription: "Kami bahagia kalau kamu bisa jadi bagian dari hari ini.",
    closing: "Terima kasih sudah menjadi bagian dari cerita kami.",
  },
  gallery: {
    enabled: true,
    title: "Potongan cerita kita",
    description: "Sedikit momen, banyak kenangan.\nIni cerita kami berdua.",
    photos: [
      "/templates/ivory-letter/couple.webp",
      "/templates/ivory-letter/moment.webp",
      "/templates/kitetsu/embrace.webp",
      "/templates/kitetsu/quiet.webp",
    ].map((src, index) => ({
      id: `demo-${index}`,
      src,
      name: `foto_0${index + 1}.webp`,
    })),
  },
};
