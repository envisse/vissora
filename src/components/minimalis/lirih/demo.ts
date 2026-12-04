import type { InvitationAudio } from "@/src/features/invitations/audio";

/**
 * Visual latar: spesifikasi scene generatif (`dusk:11`, `mono:21:R`, lihat
 * `scenes.ts`) atau path foto lokal (`/templates/lirih/...webp`).
 */
export type Visual = string;

type Person = {
  name: string;
  fullName: string;
  childOrder: string;
  parents: [string, string];
  instagram?: string;
  visual: Visual;
};

type Event = { title: string; startsAt: string; endsAt: string };

export type Attendance = "Hadir" | "Tidak Hadir";
export type LirihWish = { name: string; attendance: Attendance; message: string };

export type LirihData = {
  groom: Person;
  bride: Person;
  date: string;
  timeZone: string;
  zoneLabel: string;
  city: string;
  opening: Visual;
  hero: [Visual, ...Visual[]];
  quote: { arabic: string; translation: string; source: string };
  story: [
    { year: string; title: string; description: string; visual: Visual },
    ...{ year: string; title: string; description: string; visual: Visual }[],
  ];
  countdown: Visual;
  events: [Event, ...Event[]];
  venue: { name: string; address: string; mapsUrl: string; visual: Visual };
  rsvp: { visual: Visual; wishes: LirihWish[] };
  gifts: { visual: Visual; accounts: { bank: string; number: string; owner: string }[] };
  gallery: [Visual, ...Visual[]];
  film: { visual: Visual; src?: string; poster?: string };
  closing: { visual: Visual; message: string; salam: string };
  audio?: InvitationAudio;
};

export const demo: LirihData = {
  groom: {
    name: "Raka",
    fullName: "Raka Pradipta",
    childOrder: "Putra pertama",
    parents: ["Bapak H. Ahmad Pradipta", "Ibu Siti Rahmawati"],
    instagram: "rakapradipta",
    visual: "mono:21:R",
  },
  bride: {
    name: "Nadia",
    fullName: "Nadia Az-Zahra",
    childOrder: "Putri kedua",
    parents: ["Bapak Ir. Hendra Wijaya", "Ibu Nurul Hidayah"],
    instagram: "nadiazahra",
    visual: "mono:33:N",
  },
  date: "2027-03-14",
  timeZone: "Asia/Jakarta",
  zoneLabel: "WIB",
  city: "Bandung",
  opening: "dusk:11",
  hero: ["dusk:3", "rings:4", "bloom:12"],
  quote: {
    arabic:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    translation:
      "Di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa cinta dan kasih sayang.",
    source: "QS. Ar-Rum: 21",
  },
  story: [
    {
      year: "2019",
      title: "Awal bertemu",
      description:
        "Kami dipertemukan di sebuah kajian kampus. Sapaan singkat hari itu menjadi awal percakapan yang tidak pernah benar-benar selesai.",
      visual: "night:5",
    },
    {
      year: "2025",
      title: "Lamaran",
      description:
        "Dengan restu kedua keluarga, {groom} datang meminang {bride} dalam suasana sederhana dan penuh doa.",
      visual: "bloom:9",
    },
    {
      year: "2027",
      title: "Menuju halal",
      description:
        "Kini kami melangkah ke babak baru, menyempurnakan separuh agama dengan niat ibadah.",
      visual: "veil:17",
    },
  ],
  countdown: "night:8",
  events: [
    {
      title: "Akad Nikah",
      startsAt: "2027-03-14T08:00:00+07:00",
      endsAt: "2027-03-14T10:00:00+07:00",
    },
    {
      title: "Resepsi",
      startsAt: "2027-03-14T11:00:00+07:00",
      endsAt: "2027-03-14T14:00:00+07:00",
    },
  ],
  venue: {
    name: "Masjid Raya Al-Ikhlas",
    address:
      "Jl. Merdeka No. 21, Kel. Citarum, Kec. Bandung Wetan, Kota Bandung",
    mapsUrl: "https://maps.google.com/?q=Masjid+Raya+Bandung",
    visual: "arch:2",
  },
  rsvp: {
    visual: "veil:6",
    wishes: [
      {
        name: "Fajar & Keluarga",
        attendance: "Hadir",
        message:
          "Barakallahu lakuma wa baraka ‘alaikuma. Semoga sakinah, mawaddah, warahmah.",
      },
      {
        name: "Dewi Lestari",
        attendance: "Tidak Hadir",
        message: "Mohon maaf belum bisa hadir. Selamat menempuh hidup baru!",
      },
    ],
  },
  gifts: {
    visual: "bloom:14",
    accounts: [
      { bank: "BCA", number: "1234567890", owner: "Raka Pradipta" },
      { bank: "Mandiri", number: "1300012345678", owner: "Nadia Az-Zahra" },
      { bank: "DANA", number: "081234567890", owner: "Nadia Az-Zahra" },
    ],
  },
  gallery: [
    "bloom:51",
    "dusk:52",
    "veil:53",
    "rings:54",
    "night:55",
    "arch:56",
    "mono:57:R",
    "bloom:58",
    "veil:59",
    "dusk:60",
    "mono:61:N",
    "night:62",
  ],
  film: { visual: "veil:41" },
  closing: {
    visual: "dusk:27",
    message:
      "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.",
    salam: "Wassalamu’alaikum Wr. Wb.",
  },
};
