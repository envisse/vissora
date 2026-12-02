import type { InvitationAudio } from "@/src/features/invitations/audio";
import type { Rsvp } from "@/src/features/invitations/types";

import { assetBase, type SpringTheme } from "./config";

type Photo = { src: string; alt: string };
type Background = { src: string; mobile: string };
type Person = { name: string; fullName: string; family: string };
type Event = {
  title: string;
  startsAt: string;
  venue: string;
  address: string;
  mapsUrl: string;
};

export type SpringData = {
  theme: SpringTheme;
  cover: Background & { alt: string };
  field: string;
  quotePhoto: Photo;
  couplePhoto: Photo;
  storyPhoto: Photo;
  countdownPhoto: Background;
  closingPhoto: Background;
  date: string;
  city: string;
  groom: Person;
  bride: Person;
  quote: string;
  ceremony: Event;
  reception: Event;
  story: { year: string; title: string; description: string }[];
  gallery: (Photo & { caption: string })[];
  video: { src: string; poster: string };
  rsvpDeadline: string;
  wishes: Pick<Rsvp, "name" | "attendance" | "message">[];
  gifts: { provider: string; owner: string; number: string }[];
  audio?: InvitationAudio;
};

const asset = (file: string) => `${assetBase}/${file}`;
const storyPhoto = {
  src: asset("garden-walk.webp"),
  alt: "Pasangan pengantin berjalan sambil berpegangan tangan",
};
const venue = {
  venue: "The Sahill",
  address: "Samarinda, Kalimantan Timur",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Sahill+Samarinda",
};

export const demo: SpringData = {
  theme: "meadow",
  cover: {
    src: asset("wedding-cover.webp"),
    mobile: asset("wedding-cover-mobile.webp"),
    alt: "Sepasang pengantin berhadapan di antara bunga dan pepohonan taman",
  },
  field: asset("field.webp"),
  quotePhoto: {
    src: asset("daisies.webp"),
    alt: "Bunga daisy putih di padang rumput",
  },
  couplePhoto: {
    src: asset("wedding-portrait.webp"),
    alt: "Pasangan pengantin berpelukan di taman",
  },
  storyPhoto,
  countdownPhoto: {
    src: asset("countdown-bg.webp"),
    mobile: asset("countdown-bg-mobile.webp"),
  },
  closingPhoto: {
    src: asset("closing-bg.webp"),
    mobile: asset("closing-bg-mobile.webp"),
  },
  date: "2028-05-14",
  city: "Samarinda",
  bride: {
    name: "Alya",
    fullName: "Alya Maharani",
    family: "Putri dari Bapak Hadi Pranoto dan Ibu Mira Lestari.",
  },
  groom: {
    name: "Raka",
    fullName: "Raka Anindya",
    family: "Putra dari Bapak Arif Nugraha dan Ibu Dewi Anggraini.",
  },
  quote:
    "Seperti musim semi, cinta tumbuh saat kita memberinya waktu dan ruang.",
  ceremony: {
    title: "Akad nikah",
    startsAt: "2028-05-14T09:00:00+08:00",
    ...venue,
  },
  reception: {
    title: "Resepsi",
    startsAt: "2028-05-14T11:00:00+08:00",
    ...venue,
  },
  story: [
    {
      year: "2023",
      title: "Pertemuan pertama",
      description:
        "Kami bertemu saat ikut kelas merangkai bunga. Sejak hari itu, kami kerap bertukar cerita.",
    },
    {
      year: "2025",
      title: "Mulai menjalin",
      description:
        "Jalan pagi di taman menjadi kebiasaan. Di sela obrolan, kami belajar saling memahami.",
    },
    {
      year: "2027",
      title: "Memilih bersama",
      description:
        "Kami mempertemukan keluarga dan sepakat merayakan langkah berikutnya bersama orang-orang tersayang.",
    },
  ],
  gallery: [
    {
      src: asset("garden-ceremony.webp"),
      alt: "Pengantin berjalan di antara bunga",
      caption: "Melangkah di taman",
    },
    {
      src: asset("garden-dance.webp"),
      alt: "Pengantin menari di jalan setapak",
      caption: "Tarian di taman",
    },
    {
      src: asset("garden-embrace.webp"),
      alt: "Pengantin berpelukan di taman",
      caption: "Berdua di bawah pepohonan",
    },
    {
      ...storyPhoto,
      caption: "Berjalan bergandengan",
    },
    {
      src: asset("veil-dance.webp"),
      alt: "Pengantin menari dengan selubung putih",
      caption: "Selubung tertiup angin",
    },
    {
      src: asset("wedding-portrait.webp"),
      alt: "Potret pengantin berpelukan di halaman",
      caption: "Potret pengantin",
    },
  ],
  video: {
    src: asset("wedding-garden.mp4"),
    poster: asset("wedding-poster.webp"),
  },
  rsvpDeadline: "7 Mei 2028",
  wishes: [
    {
      name: "Sekar Pramesti",
      attendance: "attending",
      message: "Selamat, Alya dan Raka! Sampai bertemu di resepsi.",
    },
    {
      name: "Aditya Wibowo",
      attendance: "not-attending",
      message: "Semoga acaranya lancar. Salam hangat untuk kalian berdua.",
    },
  ],
  gifts: [
    { provider: "GoPay", owner: "Raka Anindya", number: "0800 0000 0020" },
    { provider: "DANA", owner: "Alya Maharani", number: "0800 0000 0021" },
  ],
};
