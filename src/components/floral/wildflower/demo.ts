import {
  demoInvitationAudio,
  type InvitationAudio,
} from "@/src/features/invitations/audio";
import type { InvitationPhoto, Rsvp } from "@/src/features/invitations/types";

import { assetBase } from "./config";

export type FlowerPhoto = InvitationPhoto & { width: number; height: number };
type Person = {
  name: string;
  fullName: string;
  father: string;
  mother: string;
  photo: FlowerPhoto;
};
type Event = {
  title: string;
  startsAt: string;
  endsAt?: string;
  venue: string;
  address: string;
  mapsUrl: string;
};

export type WildflowerData = {
  groom: Person;
  bride: Person;
  date: string;
  city: string;
  cover: FlowerPhoto;
  decoration: string;
  quote: string;
  gallery: (FlowerPhoto & { caption: string })[];
  video: string;
  ceremony: Event;
  reception: Event;
  rsvpDeadline: string;
  wishes: Pick<Rsvp, "name" | "attendance" | "message">[];
  gifts: { provider: string; owner: string; number: string }[];
  story: { year: string; title: string; description: string }[];
  closingPhoto: FlowerPhoto;
  audio?: InvitationAudio;
};

function photo(
  file: string,
  width: number,
  height: number,
  alt: string,
): FlowerPhoto {
  return { src: `${assetBase}/${file}.webp`, width, height, alt };
}

const venue = {
  venue: "The Sahill",
  address: "Jl. MT. Haryono, Sungai Kunjang, Samarinda",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Sahill+Samarinda",
};
const storyPhoto = photo(
  "together",
  550,
  680,
  "Ardi dan Rania di antara bunga liar",
);

export const demo = {
  groom: {
    name: "Ardi",
    fullName: "Ardi Pratama",
    father: "Bayu Pratama",
    mother: "Wulan Sari",
    photo: photo(
      "ardi",
      500,
      620,
      "Potret Ardi mengenakan setelan hijau zaitun",
    ),
  },
  bride: {
    name: "Rania",
    fullName: "Rania Utami",
    father: "Adi Utama",
    mother: "Laras Indah",
    photo: photo("rania", 500, 620, "Potret Rania mengenakan gaun gading"),
  },
  date: "2027-05-30",
  city: "Samarinda",
  cover: photo(
    "cover",
    1200,
    800,
    "Ardi dan Rania berjalan di antara bunga liar",
  ),
  decoration: `${assetBase}/wildflowers.webp`,
  quote:
    "Di antara banyak hal yang berubah, semoga kita selalu punya waktu untuk saling mendengarkan.",
  gallery: [
    {
      ...photo("garden", 840, 620, "Ardi dan Rania di tengah taman"),
      caption: "Berjalan di taman bunga",
    },
    { ...storyPhoto, caption: "Di antara bunga liar" },
    {
      ...photo("detail", 550, 410, "Detail potret Ardi dan Rania"),
      caption: "Menjelang sore",
    },
    {
      ...photo("flowers", 550, 410, "Bunga di taman pasangan"),
      caption: "Sore yang hangat",
    },
  ],
  video: `${assetBase}/bunga-liar-prewedding.mp4`,
  ceremony: {
    ...venue,
    title: "Akad nikah",
    startsAt: "2027-05-30T09:00:00+08:00",
  },
  reception: {
    ...venue,
    title: "Resepsi",
    startsAt: "2027-05-30T12:00:00+08:00",
    endsAt: "2027-05-30T15:00:00+08:00",
  },
  rsvpDeadline: "23 Mei 2027",
  wishes: [
    {
      name: "Sinta Maharani",
      attendance: "attending",
      message: "Selamat, Ardi dan Rania! Sampai jumpa di acara.",
    },
    {
      name: "Bagas Naufal",
      attendance: "not-attending",
      message: "Semoga acaranya lancar dan kalian selalu bahagia.",
    },
    {
      name: "Melati Putri",
      attendance: "attending",
      message: "Ikut bahagia untuk kalian berdua!",
    },
  ],
  gifts: [
    { provider: "GoPay", owner: "Ardi Pratama", number: "0800 0000 0000" },
    { provider: "OVO", owner: "Rania Utami", number: "0800 0000 0001" },
  ],
  story: [
    {
      year: "2023",
      title: "Berkenalan",
      description:
        "Kami bertemu di acara teman dan akhirnya mengobrol sampai semua orang hampir pulang.",
    },
    {
      year: "2024",
      title: "Mulai menjalin",
      description:
        "Kami makin sering bertemu, biasanya dengan rencana sederhana seperti makan malam atau jalan sore.",
    },
    {
      year: "2026",
      title: "Memilih bersama",
      description:
        "Kami bertemu keluarga masing-masing dan mulai merencanakan hari yang bisa dirayakan bersama.",
    },
  ],
  closingPhoto: storyPhoto,
  audio: demoInvitationAudio,
} satisfies WildflowerData;
