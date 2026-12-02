import {
  demoInvitationAudio,
  type InvitationAudio,
} from "@/src/features/invitations/audio";
import type { InvitationPhoto, Rsvp } from "@/src/features/invitations/types";

import { assetBase, type Tone } from "./config";

type Person = { name: string; fullName?: string; photo: InvitationPhoto };
type Event = {
  title: string;
  startsAt: string;
  venue: string;
  address: string;
  mapsUrl: string;
  note?: string;
};
type Account = { bank: string; name: string; number: string };

export type LarasKeratonData = {
  groom: Person;
  bride: Person;
  date: string;
  city: string;
  tone: Tone;
  cover: { portrait: string; landscape: string; corner: string };
  closing: InvitationPhoto;
  eventBackdrop: string;
  events: Event[];
  gallery: (InvitationPhoto & { caption: string })[];
  video: { src: string; poster: string };
  gifts: Account[];
  wishes: Pick<Rsvp, "name" | "attendance" | "message">[];
  audio?: InvitationAudio;
};

function photo(filename: string, alt: string): InvitationPhoto {
  return { src: `${assetBase}/${filename}.webp`, alt };
}

export const demo = {
  groom: {
    name: "Ryan",
    photo: photo("ryan", "Ryan mengenakan beskap hitam dan blangkon Jawa"),
  },
  bride: {
    name: "Fitri",
    photo: photo(
      "fitri",
      "Fitri mengenakan kebaya beludru dan rangkaian melati",
    ),
  },
  date: "2028-03-30",
  city: "Samarinda",
  tone: "soga",
  cover: {
    portrait: `${assetBase}/cover.webp`,
    landscape: `${assetBase}/cover-wide.webp`,
    corner: `${assetBase}/keraton-corner.webp`,
  },
  closing: photo("closing", "Potret Ryan dan Fitri bersama di pendopo"),
  eventBackdrop: `${assetBase}/court.webp`,
  events: [
    {
      title: "Akad nikah",
      startsAt: "2028-03-30T16:30:00+08:00",
      venue: "Masjid Islamic Center Samarinda",
      address: "Samarinda, Kalimantan Timur",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Masjid+Islamic+Center+Samarinda",
      note: "Jam dan lokasi akad contoh",
    },
    {
      title: "Resepsi",
      startsAt: "2028-03-30T19:00:00+08:00",
      venue: "The Sahill",
      address: "Jl. MT. Haryono, Karang Anyar, Sungai Kunjang, Samarinda",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=G449%2BC46%2C%20Samarinda",
    },
  ],
  gallery: [
    {
      ...photo("walk", "Ryan dan Fitri berjalan di selasar pendopo"),
      caption: "Berjalan di selasar",
    },
    {
      ...photo("bench", "Ryan dan Fitri duduk berdampingan di bangku kayu"),
      caption: "Di bawah atap pendopo",
    },
    {
      ...photo("hands", "Genggaman tangan Ryan dan Fitri di atas kain batik"),
      caption: "Genggaman di atas kain batik",
    },
    {
      ...photo("carving", "Ryan dan Fitri berdiri di depan pintu kayu berukir"),
      caption: "Di ambang pintu ukir",
    },
    {
      ...photo(
        "court",
        "Pemandangan Ryan dan Fitri menghadap joglo di pelataran",
      ),
      caption: "Senja di pelataran",
    },
  ],
  video: {
    src: `${assetBase}/prewedding.mp4`,
    poster: `${assetBase}/court.webp`,
  },
  wishes: [
    {
      name: "Ayu Pradipta",
      attendance: "attending",
      message: "Selamat, Ryan dan Fitri! Sampai bertemu di resepsi.",
    },
    {
      name: "Bima Kusuma",
      attendance: "not-attending",
      message:
        "Maaf belum bisa hadir. Semoga acaranya lancar dan kalian selalu bahagia.",
    },
    {
      name: "Dewi Larasati",
      attendance: "attending",
      message: "Semoga selalu saling menguatkan dan banyak tertawa bersama.",
    },
  ],
  gifts: [
    { bank: "BCA", name: "Ryan", number: "0000 0000 01" },
    { bank: "Mandiri", name: "Fitri", number: "0000 0000 0000 2" },
  ],
  audio: demoInvitationAudio,
} satisfies LarasKeratonData;
