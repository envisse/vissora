import {
  demoInvitationAudio,
  type InvitationAudio,
} from "@/src/features/invitations/audio";
import type {
  InvitationEvent,
  InvitationPhoto,
  Rsvp,
} from "@/src/features/invitations/types";

import { assetBase, type Tone } from "./config";

type Person = {
  name: string;
  fullName?: string;
  family: string;
  photo: InvitationPhoto;
};
type Story = { title: string; text: string };
type Gift = { bank: string; owner: string; number: string };

export type MidnightData = {
  groom: Person;
  bride: Person;
  date: string;
  venue: string;
  city: string;
  tone: Tone;
  cover: InvitationPhoto;
  closing: InvitationPhoto;
  storyPhoto: InvitationPhoto;
  story: Story[];
  ceremony: InvitationEvent & { note?: string };
  reception: InvitationEvent;
  guestInfo: string[];
  calendar: string;
  gallery: (InvitationPhoto & { caption: string })[];
  video: string;
  rsvpDeadline: string;
  wishes: Pick<Rsvp, "name" | "attendance" | "message">[];
  gifts: Gift[];
  audio?: InvitationAudio;
};

function photo(file: string, alt: string) {
  return { src: `${assetBase}/${file}.webp`, alt };
}

const venue = {
  venue: "The Sahill",
  address: "Jl. MT. Haryono, Karang Anyar, Sungai Kunjang, Samarinda",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=G449%2BC46%2C%20Samarinda",
};

export const demo = {
  groom: {
    name: "Zaki",
    family: "Putra dari Bapak Arif Pratama dan Ibu Maya Lestari",
    photo: photo("zzki", "Potret Zaki dengan setelan hitam di tepi laut"),
  },
  bride: {
    name: "Naya",
    family: "Putri dari Bapak Dimas Santoso dan Ibu Rina Wulandari",
    photo: photo("nara", "Potret Naya dengan gaun satin gading di tepi laut"),
  },
  date: "2028-01-22",
  venue: venue.venue,
  city: "Samarinda",
  tone: "midnight",
  cover: photo(
    "cover",
    "Zaki dan Naya berpegangan tangan di tepi laut saat senja",
  ),
  closing: photo(
    "closing",
    "Zaki dan Naya bersama di tepi laut menjelang malam",
  ),
  storyPhoto: photo(
    "lean",
    "Naya menyandarkan kepala pada bahu Zaki di tepi laut",
  ),
  story: [
    {
      title: "Awal Pertemuan",
      text: "Kami berkenalan lewat seorang teman. Obrolan pertama yang sederhana itu membuat kami ingin bertemu lagi.",
    },
    {
      title: "Mulai Menjalin",
      text: "Obrolan selepas kerja jadi kebiasaan. Dari cerita sehari-hari, kami mulai mengenal dan saling mendukung.",
    },
    {
      title: "Akhirnya Berkomitmen",
      text: "Kami memilih untuk melangkah bersama dan merayakan keputusan itu dengan orang-orang terdekat.",
    },
  ],
  ceremony: {
    ...venue,
    title: "Akad nikah",
    note: "Jadwal contoh",
    startsAt: "2028-01-22T16:30:00+08:00",
    endsAt: "2028-01-22T17:30:00+08:00",
  },
  reception: {
    ...venue,
    title: "Resepsi",
    startsAt: "2028-01-22T19:00:00+08:00",
    endsAt: "2028-01-22T21:00:00+08:00",
  },
  guestInfo: [
    "Jam kedatangan contoh pukul 16.00 WITA untuk akad dan 18.45 WITA untuk resepsi.",
    "Busana rapi. Biru gelap, abu-abu, atau perak jika berkenan.",
    "Sebutkan nama pada undangan kepada penerima tamu. Mohon isi RSVP paling lambat 15 Januari 2028.",
  ],
  calendar: `${assetBase}/jadwal.ics`,
  gallery: [
    {
      ...photo("walk", "Zaki dan Naya berjalan bersama di tepi ombak"),
      caption: "Berjalan di tepi ombak",
    },
    {
      ...photo(
        "glance",
        "Zaki dan Naya saling menatap dari dekat dengan laut di belakang mereka",
      ),
      caption: "Saling menatap",
    },
    {
      ...photo(
        "closing",
        "Zaki dan Naya berdiri bersama di tepi laut menjelang malam",
      ),
      caption: "Berdua saat malam tiba",
    },
    {
      ...photo("hands", "Detail genggaman tangan Zaki dan Naya"),
      caption: "Genggaman di tepi laut",
    },
    {
      ...photo("lean", "Naya bersandar pada Zaki di bawah cahaya senja"),
      caption: "Bersandar di penghujung senja",
    },
    {
      ...photo(
        "veil",
        "Selubung Naya tertiup angin saat berdiri bersama Zaki di pantai",
      ),
      caption: "Angin membawa selubung",
    },
  ],
  video: `${assetBase}/midnight-prewedding.mp4`,
  rsvpDeadline: "15 Januari 2028",
  wishes: [
    {
      name: "Alya Prameswari",
      attendance: "attending",
      message: "Selamat, Zaki dan Naya! Sampai ketemu di resepsi.",
    },
    {
      name: "Raka Mahendra",
      attendance: "not-attending",
      message:
        "Maaf belum bisa hadir. Semoga acaranya lancar dan kalian selalu bahagia!",
    },
    {
      name: "Dinda Kartika",
      attendance: "attending",
      message:
        "Ikut senang dengar kabar ini. Semoga rumah tangga kalian penuh tawa dan hal-hal baik.",
    },
    {
      name: "Fajar Adiputra",
      attendance: "attending",
      message:
        "Selamat menempuh babak baru, Zaki dan Naya. Sampai jumpa di The Sahill!",
    },
  ],
  gifts: [
    { bank: "BCA", owner: "Zaki", number: "0000 0000 01" },
    { bank: "Mandiri", owner: "Naya", number: "0000 0000 0000 2" },
  ],
  audio: demoInvitationAudio,
} satisfies MidnightData;
