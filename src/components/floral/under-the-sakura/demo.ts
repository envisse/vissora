import {
  demoInvitationAudio,
  type InvitationAudio,
} from "@/src/features/invitations/audio";
import type { InvitationPhoto, Rsvp } from "@/src/features/invitations/types";

import { assetBase } from "./config";

export type SakuraPhoto = InvitationPhoto & { width: number; height: number };
type Person = {
  name: string;
  fullName: string;
  father: string;
  mother: string;
  photo: SakuraPhoto;
};
type Event = {
  title: string;
  startsAt: string;
  venue: string;
  address: string;
  mapsUrl: string;
};

export type SakuraData = {
  groom: Person;
  bride: Person;
  date: string;
  city: string;
  cover: SakuraPhoto;
  decoration: string;
  quote: string;
  gallery: (SakuraPhoto & { caption: string })[];
  video: { src: string; poster: string };
  ceremony: Event;
  reception: Event;
  rsvpDeadline: string;
  wishes: Pick<Rsvp, "name" | "attendance" | "message">[];
  gifts: { provider: string; owner: string; number: string }[];
  story: { year: string; title: string; description: string }[];
  audio?: InvitationAudio;
};

function photo(
  file: string,
  width: number,
  height: number,
  alt: string,
): SakuraPhoto {
  return { src: `${assetBase}/${file}.webp`, width, height, alt };
}

const venue = {
  venue: "The Sahill",
  address: "Jl. MT. Haryono, Sungai Kunjang, Samarinda",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Sahill+Samarinda",
};
const cover = photo(
  "canopy",
  900,
  1350,
  "Damar dan Kirana berjalan di bawah pohon sakura berbunga",
);

export const demo = {
  groom: {
    name: "Damar",
    fullName: "Damar Prasetya",
    father: "Hendra Prasetya",
    mother: "Ratih Wibowo",
    photo: photo("damar", 480, 560, "Potret Damar mengenakan setelan arang"),
  },
  bride: {
    name: "Kirana",
    fullName: "Kirana Putri",
    father: "Rudi Setiawan",
    mother: "Ayu Lestari",
    photo: photo(
      "kirana",
      480,
      560,
      "Potret Kirana mengenakan gaun sutra putih",
    ),
  },
  date: "2028-04-09",
  city: "Samarinda",
  cover,
  decoration: `${assetBase}/branch.webp`,
  quote:
    "Semoga dalam setiap musim, kita tetap punya waktu untuk saling mendengarkan.",
  gallery: [
    {
      ...photo("path", 600, 780, "Damar dan Kirana berjalan di taman"),
      caption: "Jalan sore di taman",
    },
    {
      ...photo("close", 600, 780, "Damar dan Kirana di bawah bunga sakura"),
      caption: "Di bawah bunga sakura",
    },
    {
      ...photo("blossoms", 640, 600, "Kelopak sakura di taman"),
      caption: "Kelopak di awal musim",
    },
    {
      ...cover,
      alt: "Pasangan di bawah pohon sakura",
      caption: "Di antara pepohonan",
    },
  ],
  video: {
    src: `${assetBase}/sakura-film.mp4`,
    poster: `${assetBase}/film-poster.webp`,
  },
  ceremony: {
    ...venue,
    title: "Akad nikah",
    startsAt: "2028-04-09T09:00:00+08:00",
  },
  reception: {
    ...venue,
    title: "Resepsi",
    startsAt: "2028-04-09T12:00:00+08:00",
  },
  rsvpDeadline: "2 April 2028",
  wishes: [
    {
      name: "Nina Pramesti",
      attendance: "attending",
      message: "Selamat, Damar dan Kirana! Sampai bertemu di resepsi.",
    },
    {
      name: "Rizal Hadi",
      attendance: "not-attending",
      message: "Semoga semuanya lancar dan kalian selalu bahagia.",
    },
    {
      name: "Maya Dewi",
      attendance: "attending",
      message: "Ikut senang mendengar kabarnya. Selamat untuk kalian berdua!",
    },
  ],
  gifts: [
    { provider: "GoPay", owner: "Damar Prasetya", number: "0800 0000 0010" },
    { provider: "DANA", owner: "Kirana Putri", number: "0800 0000 0011" },
  ],
  story: [
    {
      year: "2023",
      title: "Awal pertemuan",
      description:
        "Kami pertama kali bertemu di toko buku saat sama-sama mencari hadiah. Obrolan singkat itu berlanjut sambil minum kopi.",
    },
    {
      year: "2024",
      title: "Mulai menjalin",
      description:
        "Jalan sore di akhir pekan menjadi kebiasaan kami. Di sanalah kami mulai saling mengenal lebih dekat.",
    },
    {
      year: "2027",
      title: "Memilih bersama",
      description:
        "Setelah mengenal keluarga masing-masing, kami sepakat memulai babak baru dan merayakannya bersama orang-orang terdekat.",
    },
  ],
  audio: demoInvitationAudio,
} satisfies SakuraData;
