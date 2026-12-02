import type { InvitationAudio } from "@/src/features/invitations/audio";
import type { Rsvp } from "@/src/features/invitations/types";

import { assetBase } from "./config";

export type SilkPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  full?: string;
};
type Person = {
  name: string;
  fullName: string;
  family: string;
  photo: SilkPhoto;
};
type SilkEvent = {
  startsAt: string;
  title: string;
  venue: string;
  address: string;
  mapsUrl: string;
};

export type SilkData = {
  bride: Person;
  groom: Person;
  quote: string;
  closing: string;
  date: string;
  city: string;
  region: string;
  events: [SilkEvent, ...SilkEvent[]];
  gallery: [SilkPhoto, ...SilkPhoto[]];
  video: { src: string; poster: SilkPhoto };
  closingPhoto: { mobile: string; desktop: string };
  story: { year: string; title: string; description: string }[];
  gifts: { provider: string; owner: string; number: string }[];
  wishes: Pick<Rsvp, "name" | "attendance" | "message">[];
  audio?: InvitationAudio;
};

function photo(
  file: string,
  alt: string,
  width: number,
  height: number,
): SilkPhoto {
  return { src: `${assetBase}/${file}.webp`, alt, width, height };
}

const bridePhoto = photo(
  "bride",
  "Potret mempelai wanita dalam busana merah bersulam",
  970,
  1458,
);
const groomPhoto = photo("groom", "Potret mempelai pria", 970, 1458);
const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=The+Sahill+Samarinda";

export const demo: SilkData = {
  bride: {
    name: "Mei Lin",
    fullName: "Mei Lin Tan",
    family: "Putri Bapak Tan Wei Ming dan Ibu Liem Su Fen.",
    photo: bridePhoto,
  },
  groom: {
    name: "Adrian",
    fullName: "Adrian Wijaya",
    family: "Putra Bapak Wijaya Hartono dan Ibu Chen Li Hua.",
    photo: groomPhoto,
  },
  quote: "Semoga kasih yang kami pilih hari ini selalu menemukan jalan pulang.",
  closing:
    "Merupakan kehormatan dan kebahagiaan bagi keluarga kami jika Bapak, Ibu, dan Saudara/i berkenan hadir dan memberikan doa restu. Kami menantikan perjumpaan di hari bahagia kami.",
  date: "2028-09-24",
  city: "Samarinda",
  region: "Samarinda, Kalimantan Timur",
  events: [
    {
      startsAt: "2028-09-24T10:00:00+08:00",
      title: "Upacara teh",
      venue: "Ruang keluarga · The Sahill",
      address: "Samarinda, Kalimantan Timur",
      mapsUrl,
    },
    {
      startsAt: "2028-09-24T19:00:00+08:00",
      title: "Jamuan resepsi",
      venue: "The Sahill",
      address: "Samarinda, Kalimantan Timur",
      mapsUrl,
    },
  ],
  gallery: [
    {
      ...photo("cover-mobile", "Potret pengantin berdua", 760, 1142),
      full: `${assetBase}/cover-hd.webp`,
    },
    photo("celebration", "Momen perayaan dengan angpao", 1380, 918),
    { ...bridePhoto, alt: "Potret mempelai wanita" },
    photo("detail", "Detail suasana pernikahan", 1120, 1684),
    groomPhoto,
    photo("embrace", "Pelukan keluarga pada hari pernikahan", 1350, 2029),
    photo("family", "Perayaan bersama keluarga", 1350, 2029),
    photo("companions", "Potret bersama pendamping pengantin", 1350, 2029),
  ],
  video: {
    src: `${assetBase}/silk-film.mp4`,
    poster: photo("film", "", 1000, 528),
  },
  closingPhoto: {
    mobile: `${assetBase}/closing-mobile.webp`,
    desktop: `${assetBase}/closing.webp`,
  },
  story: [
    {
      year: "2022",
      title: "Awal pertemuan",
      description:
        "Kami berkenalan di jamuan teman. Obrolan tentang teh berakhir dengan janji untuk bertemu lagi.",
    },
    {
      year: "2024",
      title: "Mulai menjalin",
      description:
        "Kami mulai menyisihkan waktu untuk berjalan sore dan saling mengenal keluarga.",
    },
    {
      year: "2027",
      title: "Akhirnya berkomitmen",
      description:
        "Di hadapan keluarga, kami sepakat membawa kisah ini ke pernikahan.",
    },
  ],
  gifts: [
    { provider: "GoPay", owner: "Mei Lin Tan", number: "0800 0000 0324" },
    { provider: "DANA", owner: "Adrian Wijaya", number: "0800 0000 0325" },
  ],
  wishes: [
    {
      name: "Clara Lim",
      attendance: "attending",
      message: "Selamat, Mei Lin dan Adrian! Sampai jumpa di resepsi.",
    },
    {
      name: "Jonathan Tan",
      attendance: "not-attending",
      message:
        "Selamat menempuh hidup baru. Semoga acaranya lancar dan penuh kehangatan.",
    },
  ],
};
