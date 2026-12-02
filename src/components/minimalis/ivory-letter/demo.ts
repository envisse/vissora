import {
  demoInvitationAudio,
  type InvitationAudio,
} from "@/src/features/invitations/audio";
import type {
  InvitationEvent,
  InvitationPhoto,
} from "@/src/features/invitations/types";

import { assetBase, type CoverStyle, type Palette } from "./config";

type Person = {
  name: string;
  fullName?: string;
  surname: string;
  family: string;
  caption: string;
};
type Story = { date: string; title: string; description: string };

export type IvoryLetterData = {
  bride: Person;
  groom: Person;
  date: string;
  city: string;
  palette: Palette;
  audio?: InvitationAudio;
  cover: CoverStyle;
  photos: {
    floral: string;
    couple: string;
    portrait: string;
    story: string;
    poster: string;
  };
  video: string;
  quote: string;
  events: [InvitationEvent, ...InvitationEvent[]];
  story: Story[];
  gallery: (InvitationPhoto & { caption: string })[];
  wish: { name: string; message: string };
};

const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Samarinda+Kalimantan+Timur";

export const demo = {
  audio: demoInvitationAudio,
  bride: {
    name: "Alya",
    surname: "Maharani",
    family: "Bapak Surya & Ibu Ratna",
    caption: "Pencinta pagi, buku, dan percakapan panjang.",
  },
  groom: {
    name: "Arga",
    surname: "Pradipta",
    family: "Bapak Bima & Ibu Laras",
    caption: "Pencinta senja, perjalanan, dan semua cerita Alya.",
  },
  date: "2027-06-12",
  city: "Samarinda",
  palette: "ivory",
  cover: "botanica",
  photos: {
    floral: `${assetBase}/gallery-4.webp`,
    couple: `${assetBase}/couple.webp`,
    portrait: `${assetBase}/moment.webp`,
    story: `${assetBase}/wedding.webp`,
    poster: `${assetBase}/hero-poster.webp`,
  },
  video: `${assetBase}/hero-video.mp4`,
  quote:
    "Cinta bukan tentang menemukan\ntempat yang sempurna.\nTapi menemukan seseorang\nyang terasa seperti rumah.",
  events: [
    {
      title: "Akad Nikah",
      startsAt: "2027-06-12T08:00:00+08:00",
      endsAt: "2027-06-12T10:00:00+08:00",
      venue: "Rumah Bahagia",
      address: "Samarinda, Kalimantan Timur",
      mapsUrl,
    },
    {
      title: "Resepsi",
      startsAt: "2027-06-12T11:00:00+08:00",
      endsAt: "2027-06-12T15:00:00+08:00",
      venue: "Taman Cerita",
      address: "Samarinda, Kalimantan Timur",
      mapsUrl,
    },
  ],
  story: [
    {
      date: "Pertemuan · 2021",
      title: "Obrolan yang tak selesai.",
      description:
        "Awalnya hanya pertemuan biasa di antara teman. Lalu ada pesan singkat, kopi kedua, dan banyak alasan untuk bertemu lagi.",
    },
    {
      date: "Perjalanan · 2024",
      title: "Memilih, setiap hari.",
      description:
        "Kami belajar bahwa bersama bukan berarti selalu sama, tapi saling memberi ruang untuk tumbuh dan tetap pulang ke arah yang sama.",
    },
    {
      date: "Janji · 2027",
      title: "Satu langkah, selamanya.",
      description:
        "Dengan restu keluarga, kami memilih melanjutkan cerita ini sebagai teman hidup. Dan kami ingin kamu ada di halaman pertamanya.",
    },
  ],
  gallery: [
    {
      src: `${assetBase}/couple.webp`,
      alt: "Momen bahagia pasangan di taman",
      caption: "Kita, dan hari yang indah.",
    },
    {
      src: `${assetBase}/gallery-1.webp`,
      alt: "Detail dekorasi perayaan pernikahan",
      caption: "Little details.",
    },
    {
      src: `${assetBase}/moment.webp`,
      alt: "Potret hangat pasangan pengantin",
      caption: "Always, you.",
    },
    {
      src: `${assetBase}/gallery-2.webp`,
      alt: "Suasana romantis pernikahan",
      caption: "Ruang untuk cinta.",
    },
    {
      src: `${assetBase}/gallery-3.webp`,
      alt: "Kenangan dari hari pernikahan",
      caption: "The quiet moments.",
    },
    {
      src: `${assetBase}/table.webp`,
      alt: "Detail meja perayaan",
      caption: "Di antara orang tersayang.",
    },
    {
      src: `${assetBase}/gallery-4.webp`,
      alt: "Momen perayaan penuh kebahagiaan",
      caption: "A day to remember.",
    },
    {
      src: `${assetBase}/gallery-5.webp`,
      alt: "Detail indah perayaan pernikahan",
      caption: "Made of little things.",
    },
    {
      src: `${assetBase}/gallery-6.webp`,
      alt: "Suasana perayaan dan dekorasi pernikahan",
      caption: "Cerita yang kami simpan.",
    },
  ],
  wish: {
    name: "Dari seorang sahabat",
    message:
      "Semoga rumah yang kalian bangun selalu penuh tawa, sabar, dan kopi hangat di pagi hari. Bahagia selalu!",
  },
} satisfies IvoryLetterData;
