import {
  demoInvitationAudio,
  type InvitationAudio,
} from "@/src/features/invitations/audio";
import type {
  InvitationEvent,
  InvitationPhoto,
} from "@/src/features/invitations/types";

import { assetBase, type Palette } from "./config";

type Person = {
  name: string;
  fullName?: string;
  surname: string;
  family: string;
};
type Story = { date: string; title: string; description: string };
type GalleryPhoto = InvitationPhoto & {
  label: string;
  layout?: "feature" | "vertical" | "wide";
  caption?: string;
};

export type KitetsuData = {
  bride: Person;
  groom: Person;
  date: string;
  city: string;
  palette: Palette;
  audio?: InvitationAudio;
  photos: {
    cover: string;
    portrait: string;
    scenery: string;
    story: string;
    rsvp: string;
    closing: string;
  };
  events: [InvitationEvent, ...InvitationEvent[]];
  story: Story[];
  gallery: GalleryPhoto[];
  wish: { name: string; message: string };
};

const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Samarinda+Kalimantan+Timur";

export const demo = {
  audio: demoInvitationAudio,
  bride: { name: "Nara", surname: "Putri", family: "Bapak Surya & Ibu Ratna" },
  groom: { name: "Ren", surname: "Aditya", family: "Bapak Bima & Ibu Laras" },
  date: "2027-06-19",
  city: "Samarinda",
  palette: "hinoki",
  photos: {
    cover: `${assetBase}/couple.webp`,
    portrait: `${assetBase}/embrace.webp`,
    scenery: `${assetBase}/kyoto.webp`,
    story: `${assetBase}/quiet.webp`,
    rsvp: `${assetBase}/floral.webp`,
    closing: `${assetBase}/japan.webp`,
  },
  events: [
    {
      title: "Akad Nikah",
      startsAt: "2027-06-19T08:00:00+08:00",
      endsAt: "2027-06-19T10:00:00+08:00",
      venue: "Rumah Kayu",
      address: "Samarinda, Kalimantan Timur",
      mapsUrl,
    },
    {
      title: "Resepsi",
      startsAt: "2027-06-19T11:00:00+08:00",
      endsAt: "2027-06-19T15:00:00+08:00",
      venue: "Taman Senja",
      address: "Samarinda, Kalimantan Timur",
      mapsUrl,
    },
  ],
  story: [
    {
      date: "PERTEMUAN / 2021",
      title: "Sapa yang sederhana.",
      description:
        "Sebuah pertemuan di antara teman, percakapan yang terasa akrab, dan alasan kecil untuk bertemu lagi.",
    },
    {
      date: "PERJALANAN / 2024",
      title: "Jarak yang mendekatkan.",
      description:
        "Kami belajar saling mendengar, memberi ruang, dan menemukan jalan pulang meski hari tidak selalu mudah.",
    },
    {
      date: "JANJI / 2027",
      title: "Kamu, di setiap musim.",
      description:
        "Dengan restu keluarga, kami memilih melanjutkan cerita ini bersama. Kali ini, untuk waktu yang tidak singkat.",
    },
  ],
  gallery: [
    {
      src: `${assetBase}/couple.webp`,
      alt: "Momen romantis pasangan",
      label: "Perbesar foto momen pasangan",
      layout: "feature",
      caption: "Just us.",
    },
    {
      src: `${assetBase}/kyoto.webp`,
      alt: "Jalan tradisional Kyoto",
      label: "Perbesar foto suasana Kyoto",
    },
    {
      src: `${assetBase}/embrace.webp`,
      alt: "Potret momen pernikahan",
      label: "Perbesar foto pernikahan",
      layout: "vertical",
    },
    {
      src: `${assetBase}/floral.webp`,
      alt: "Dekorasi bunga pernikahan",
      label: "Perbesar foto dekorasi",
    },
    {
      src: `${assetBase}/quiet.webp`,
      alt: "Pasangan di antara keheningan alam",
      label: "Perbesar foto cerita di alam",
      layout: "wide",
      caption: "A place to return to.",
    },
    {
      src: `${assetBase}/rings.webp`,
      alt: "Suasana perayaan pernikahan",
      label: "Perbesar foto perayaan",
    },
    {
      src: `${assetBase}/japan.webp`,
      alt: "Lanskap inspirasi Jepang",
      label: "Perbesar foto inspirasi Jepang",
      layout: "wide",
      caption: "Every season, with you.",
    },
  ],
  wish: {
    name: "Dari seorang sahabat",
    message:
      "Semoga kalian selalu menemukan rumah dalam satu sama lain, di musim yang mudah maupun yang penuh cerita.",
  },
} satisfies KitetsuData;
