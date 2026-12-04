import type { InvitationAudio } from "@/src/features/invitations/audio";

import { assetBase } from "./config";

/**
 * Visual latar: foto lokal bila `photo` diisi, selain itu scene generatif
 * (`hill:3:c`, `sea:11`, `cloud:5`, `field:8:f`, lihat `scenes.ts`).
 */
export type Visual = {
  photo?: string;
  /** Versi landscape untuk layout web (>= 900px), opsional. */
  photoWide?: string;
  scene: string;
};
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
type Account = {
  bank: string;
  number: string;
  owner: string;
  /** Warna teks logo bank (warna merek). */
  color?: string;
  /** Titik aksen di depan logo teks. */
  dot?: string;
};

export type CakrawalaWish = { name: string; message: string };

export type CakrawalaData = {
  groom: Person;
  bride: Person;
  timeZone: string;
  zoneLabel: string;
  opening: Visual;
  hero: [Visual, ...Visual[]];
  quote: { arabic: string; translation: string; source: string };
  story: [Story, ...Story[]];
  countdown: { visual: Visual; video?: string };
  events: [Event, ...Event[]];
  venue: { name: string; address: string; mapsUrl: string; visual: Visual };
  rsvp: { visual: Visual; deadline: string; wishes: CakrawalaWish[] };
  gifts: { visual: Visual; accounts: Account[] };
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

export const demo: CakrawalaData = {
  groom: {
    name: "Raka",
    fullName: "Raka Aditya Pratama",
    childOrder: "Putra pertama",
    parents: ["Bapak Ir. Haryo Pratama", "Ibu Dewi Lestari"],
    instagram: "rakaaditya",
    visual: { ...visual("groom", "hill:23:m"), photoWide: photo("groom-wide") },
  },
  bride: {
    name: "Alya",
    fullName: "Alya Nadhira Putri",
    childOrder: "Putri kedua",
    parents: ["Bapak H. Arif Santoso", "Ibu Rina Maharani"],
    instagram: "alyanadhira",
    visual: { ...visual("bride", "field:27:f"), photoWide: photo("bride-wide") },
  },
  timeZone: "Asia/Jakarta",
  zoneLabel: "WIB",
  opening: visual("cover", "sea:11:c"),
  hero: [
    visual("hero-1", "hill:3:c"),
    visual("hero-2", "field:12:c"),
    visual("hero-3", "sea:19:c"),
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
      year: "2019",
      title: "Di bawah langit yang sama",
      description:
        "Kami bertemu di sebuah perjalanan kampus ke Dieng. Langit pagi itu begitu biru, dan percakapan kami tak pernah benar-benar selesai.",
      visual: visual("story-1", "cloud:5"),
    },
    {
      year: "2026",
      title: "Sebuah janji",
      description:
        "Setelah bertahun-tahun saling menguatkan dari dua kota berbeda, {groom} datang bersama keluarga untuk meminang {bride}.",
      visual: visual("story-2", "field:8:c"),
    },
    {
      year: "2027",
      title: "Menuju cakrawala baru",
      description:
        "Kini kami melangkah bersama, memohon ridha-Nya untuk perjalanan yang lebih panjang.",
      visual: visual("story-3", "hill:13:c"),
    },
  ],
  countdown: {
    visual: visual("countdown", "cloud:61"),
    video: `${assetBase}/countdown.mp4`,
  },
  events: [
    {
      title: "Akad",
      startsAt: "2027-09-12T08:00:00+07:00",
      endsAt: "2027-09-12T09:30:00+07:00",
    },
    {
      title: "Resepsi",
      startsAt: "2027-09-12T11:00:00+07:00",
      endsAt: "2027-09-12T14:00:00+07:00",
    },
  ],
  venue: {
    name: "Pendopo Awan Biru",
    address: "Jl. Dago Atas No. 21, Coblong, Kota Bandung, Jawa Barat",
    mapsUrl: "https://maps.google.com/?q=Jl.+Dago+Atas+No.+21+Bandung",
    visual: visual("events", "hill:2"),
  },
  rsvp: {
    visual: visual("rsvp", "cloud:4"),
    deadline: "5 September 2027",
    wishes: [
      {
        name: "Keluarga Besar Santoso",
        message:
          "Selamat menempuh hidup baru. Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.",
      },
      {
        name: "Dimas & Sekar",
        message:
          "Bahagia selalu untuk kalian berdua, sampai jumpa di hari bahagia!",
      },
    ],
  },
  gifts: {
    visual: visual("gift", "sea:33"),
    accounts: [
      {
        bank: "BCA",
        number: "7351234568",
        owner: "Raka Aditya Pratama",
        color: "#0060AF",
      },
      {
        bank: "Mandiri",
        number: "1310098765432",
        owner: "Alya Nadhira Putri",
        color: "#003D79",
        dot: "#FFB700",
      },
      {
        bank: "GoPay",
        number: "081234567890",
        owner: "Alya Nadhira Putri",
        color: "#00AED6",
      },
    ],
  },
  gallery: [
    shot(1, "hill:3:c"),
    shot(2, "field:21:c"),
    shot(3, "sea:9:c"),
    shot(4, "cloud:14"),
    shot(5, "hill:30:c"),
    shot(6, "field:44"),
    shot(7, "sea:7"),
    shot(8, "field:51:f"),
  ],
  closing: {
    visual: visual("closing", "sea:71:c"),
    message:
      "Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.",
  },
};
