import type { InvitationAudio } from "@/src/features/invitations/audio";

import { assetBase } from "./config";

type Photo = { src: string; width: number; height: number; alt: string };
type Person = {
  name: string;
  fullName: string;
  family: [string, string];
  photo: Photo;
};
type Event = { title: string; startsAt: string; photo: Photo };
type Video = { src: string; poster: string };
type WidePhoto = Photo & { wide: string };
type GalleryPhoto = Photo & { full: string };

export type JedaData = {
  bride: Person;
  groom: Person;
  intro: Video;
  countdown: Video;
  film: Video;
  hero: [WidePhoto, ...WidePhoto[]];
  quote: { text: string; source: string };
  storyPhoto: Photo;
  story: { year: string; title: string; description: string }[];
  date: string;
  city: string;
  events: [Event, ...Event[]];
  venue: { name: string; address: string; href: string; embed: string };
  rsvpBy: string;
  gifts: { bank: string; owner: "bride" | "groom"; number: string }[];
  gallery: [GalleryPhoto, ...GalleryPhoto[]];
  closing: WidePhoto;
  closingMessage: string;
  audio?: InvitationAudio;
};

const asset = (name: string) => `${assetBase}/${name}`;

function photo(id: string, width: number, height: number, alt = ""): Photo {
  return { src: asset(id + ".webp"), width, height, alt };
}

function wide(id: string, width: number, height: number, alt = ""): WidePhoto {
  return { ...photo(id, width, height, alt), wide: asset(id + "-wide.webp") };
}

function thumbnail(
  id: string,
  width: number,
  height: number,
  alt: string,
  full = id,
): GalleryPhoto {
  return {
    ...photo(id + "-sm", width, height, alt),
    full: asset(full + ".webp"),
  };
}

function video(id: string): Video {
  return { src: asset(id + ".mp4"), poster: asset(id + ".webp") };
}

export const demo: JedaData = {
  groom: {
    name: "Adrian",
    fullName: "Adrian Pratama",
    family: ["Bapak Hendra Pratama", "Ibu Maya Pratama"],
    photo: photo(
      "groom",
      1011,
      1920,
      "Potret mempelai pria dalam setelan hitam",
    ),
  },
  bride: {
    name: "Clara",
    fullName: "Clara Anindita",
    family: ["Bapak Bima Anindita", "Ibu Lestari Anindita"],
    photo: photo("bride", 936, 1920, "Potret mempelai wanita bergaun putih"),
  },
  intro: video("intro"),
  countdown: video("countdown"),
  film: video("film"),
  hero: [
    wide("hero-1", 1360, 1848),
    wide("hero-2", 1360, 1775),
    wide("hero-3", 1253, 1920),
  ],
  quote: {
    text: "Di antara tanda-tanda-Nya, Dia menciptakan pasangan dari jenismu sendiri agar kamu menemukan ketenteraman bersamanya. Dia pun menumbuhkan kasih dan sayang di antara kamu. Sungguh, pada hal itu ada tanda-tanda bagi orang-orang yang berpikir.",
    source: "QS. Ar-Rum 30:21",
  },
  storyPhoto: photo(
    "story",
    1280,
    1920,
    "Pasangan berjalan bersama di pelataran batu",
  ),
  story: [
    {
      year: "2023",
      title: "Pertemuan",
      description:
        "Kami berkenalan di kedai kopi seusai hujan. Obrolan singkat itu membuat kami ingin bertemu lagi.",
    },
    {
      year: "2025",
      title: "Berjalan bersama",
      description:
        "Di sela kesibukan, kami menjadikan jalan kaki setiap Minggu sore sebagai kebiasaan berdua.",
    },
    {
      year: "2027",
      title: "Lamaran",
      description:
        "Di kedai tempat kami pertama bertemu, {groom} mengajak {bride} menikah.",
    },
  ],
  date: "2028-01-22",
  city: "Samarinda",
  events: [
    {
      title: "Akad nikah",
      startsAt: "2028-01-22T10:00:00+08:00",
      photo: photo("event-1", 531, 550, "Detail busana pernikahan"),
    },
    {
      title: "Resepsi",
      startsAt: "2028-01-22T19:00:00+08:00",
      photo: photo("event-2", 600, 468, "Pasangan berpegangan tangan"),
    },
  ],
  venue: {
    name: "Ballroom Mercure Samarinda",
    address: "Jl. Mulawarman No. 171, Samarinda",
    href: "https://www.google.com/maps/search/?api=1&query=Mercure%20Samarinda%2C%20Jl.%20Mulawarman%20171",
    embed:
      "https://www.google.com/maps?q=Mercure+Samarinda%2C+Jl.+Mulawarman+No.+171%2C+Samarinda&z=16&hl=id&output=embed",
  },
  rsvpBy: "15 Januari 2028",
  gifts: [
    { bank: "BCA", owner: "groom", number: "0000 0011 01" },
    { bank: "Mandiri", owner: "bride", number: "0000 0000 2202" },
  ],
  gallery: [
    thumbnail("gal-1", 440, 660, "Pasangan di depan gedung"),
    thumbnail("new-1", 540, 669, "Pasangan berpose di pelataran"),
    thumbnail("gal-4", 440, 660, "Potret pengantin dan buket"),
    thumbnail("gal-2", 480, 660, "Potret kedua pengantin"),
    thumbnail(
      "story-gallery",
      453,
      680,
      "Pasangan berjalan di pelataran",
      "story",
    ),
    thumbnail("gal-3", 461, 660, "Pasangan di bawah lengkungan gedung"),
    thumbnail("arch-gallery", 444, 680, "Pasangan di lorong batu", "hero-3"),
    thumbnail("new-2", 435, 680, "Pasangan berjalan sambil bergandengan"),
  ],
  closing: wide(
    "close",
    1360,
    1854,
    "Pasangan berjalan melintasi jalan di depan gedung",
  ),
  closingMessage:
    "Kami menantikan kehadiran Anda untuk merayakan hari bahagia ini bersama kami.",
};
