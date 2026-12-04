import type { InvitationAudio } from "@/src/features/invitations/audio";

import { assetBase } from "./config";

/**
 * Visual latar: foto lokal bila `photo` diisi, selain itu scene generatif
 * (`hills:11:c`, `leaves:12`, lihat `scenes.ts`) sebagai cadangan.
 */
export type Visual = { photo?: string; scene: string };
export type GalleryItem = Visual & { thumb?: string };

type Person = {
  name: string;
  fullName: string;
  childOrder: string;
  parents: [string, string];
  instagram?: string;
  visual: Visual;
};

type Event = { title: string; startsAt: string; endsAt: string };
type Story = { year: string; title: string; description: string; visual: Visual };

export type Attendance = "Hadir" | "Tidak hadir";
export type TeduhWish = { name: string; attendance: Attendance; message: string };

export type TeduhData = {
  groom: Person;
  bride: Person;
  date: string;
  timeZone: string;
  zoneLabel: string;
  city: string;
  opening: Visual;
  hero: [Visual, ...Visual[]];
  quote: { arabic: string; translation: string; source: string };
  story: [Story, ...Story[]];
  countdown: { visual: Visual; video?: string };
  events: [Event, ...Event[]];
  venue: { name: string; address: string; mapsUrl: string; visual: Visual };
  rsvp: { visual: Visual; wishes: TeduhWish[] };
  gifts: {
    visual: Visual;
    accounts: { bank: string; number: string; owner: string }[];
  };
  gallery: [GalleryItem, ...GalleryItem[]];
  closing: { visual: Visual; message: string };
  audio?: InvitationAudio;
};

const photo = (name: string) => `${assetBase}/${name}.webp`;
const visual = (name: string, scene: string): Visual => ({
  photo: photo(name),
  scene,
});
const shot = (index: number, scene: string): GalleryItem => ({
  ...visual(`gallery-${index}`, scene),
  thumb: photo(`gallery-${index}-thumb`),
});

export const demo: TeduhData = {
  groom: {
    name: "Bima",
    fullName: "Bima Aditya",
    childOrder: "Putra kedua",
    parents: ["Bapak Sutrisno Hadi", "Ibu Endang Lestari"],
    instagram: "bimaaditya",
    visual: visual("groom", "hills:23:m"),
  },
  bride: {
    name: "Laras",
    fullName: "Laras Kinanti",
    childOrder: "Putri pertama",
    parents: ["Bapak Drs. Haryanto", "Ibu Siti Aminah"],
    instagram: "laraskinanti",
    visual: visual("bride", "hills:27:f"),
  },
  date: "2027-06-19",
  timeZone: "Asia/Jakarta",
  zoneLabel: "WIB",
  city: "Sleman",
  opening: visual("cover", "hills:11:c"),
  hero: [
    visual("hero-1", "hills:3:c"),
    visual("hero-2", "leaves:12"),
    visual("hero-3", "path:19"),
  ],
  quote: {
    arabic:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا",
    translation:
      "Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan untukmu dari jenismu sendiri, agar kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.",
    source: "QS. Ar-Rum: 21",
  },
  story: [
    {
      year: "2020",
      title: "Pertama bertemu",
      description:
        "Satu kepanitiaan acara amal mempertemukan kami. Obrolan singkat soal jadwal berubah jadi kebiasaan saling menanyakan kabar.",
      visual: visual("story-1", "path:5"),
    },
    {
      year: "2025",
      title: "Lamaran",
      description:
        "Dengan restu kedua orang tua, {groom} datang bersama keluarga untuk meminang {bride} secara sederhana.",
      visual: visual("story-2", "leaves:8"),
    },
    {
      year: "2027",
      title: "Menuju halal",
      description:
        "Kini kami memulai perjalanan baru, berjalan bersama di bawah naungan ridha-Nya.",
      visual: visual("story-3", "hills:13:c"),
    },
  ],
  countdown: {
    visual: visual("countdown", "hills:61"),
    video: `${assetBase}/countdown.mp4`,
  },
  events: [
    {
      title: "Akad Nikah",
      startsAt: "2027-06-19T08:00:00+07:00",
      endsAt: "2027-06-19T10:00:00+07:00",
    },
    {
      title: "Resepsi",
      startsAt: "2027-06-19T11:00:00+07:00",
      endsAt: "2027-06-19T14:00:00+07:00",
    },
  ],
  venue: {
    name: "Pendopo Graha Sabha",
    address: "Jl. Kaliurang Km 5, Caturtunggal, Depok, Sleman, Yogyakarta",
    mapsUrl: "https://maps.google.com/?q=Jl.+Kaliurang+Km+5+Sleman",
    visual: visual("events", "arch:2"),
  },
  rsvp: {
    visual: visual("rsvp", "window:4"),
    wishes: [
      {
        name: "Keluarga Pak Darmo",
        attendance: "Hadir",
        message:
          "Barakallahu lakuma wa baraka alaikuma. Semoga sakinah, mawaddah, warahmah.",
      },
      {
        name: "Dewi & Arif",
        attendance: "Hadir",
        message: "Ikut bahagia! Sampai jumpa di hari H.",
      },
      {
        name: "Rina",
        attendance: "Tidak hadir",
        message: "Maaf belum bisa datang, doa terbaik untuk kalian berdua.",
      },
    ],
  },
  gifts: {
    visual: visual("gift", "leaves:33"),
    accounts: [
      { bank: "BCA", number: "2345678901", owner: "Bima Aditya" },
      { bank: "BSI", number: "7123456789", owner: "Laras Kinanti" },
      { bank: "GoPay", number: "081234567890", owner: "Laras Kinanti" },
    ],
  },
  gallery: [
    shot(1, "hills:3:c"),
    shot(2, "leaves:21"),
    shot(3, "path:9"),
    shot(4, "window:14"),
    shot(5, "hills:30"),
    shot(6, "leaves:44"),
    shot(7, "arch:7"),
    shot(8, "hills:51:f"),
  ],
  closing: {
    visual: visual("closing", "hills:71:c"),
    message:
      "Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.",
  },
};
