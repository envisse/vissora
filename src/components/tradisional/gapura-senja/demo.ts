import type { InvitationAudio } from "@/src/features/invitations/audio";
import type { Rsvp } from "@/src/features/invitations/types";

import { assetBase, type GapuraTone } from "./config";

type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  full?: string;
};
type Person = { name: string; fullName: string; family: string; photo: Photo };
type Event = {
  startsAt: string;
  title: string;
  venue: string;
  address: string;
  mapsUrl: string;
  photo: Photo;
};

export type GapuraData = {
  tone: GapuraTone;
  bride: Person;
  groom: Person;
  cover: Photo & { mobile: string; desktop: string };
  closingPhoto: Photo;
  quote: string;
  closing: string;
  date: string;
  city: string;
  region: string;
  events: [Event, ...Event[]];
  gallery: [Photo, ...Photo[]];
  video: { src: string; poster: Photo };
  story: { year: string; title: string; description: string }[];
  gifts: { provider: string; owner: string; number: string }[];
  wishes: Pick<Rsvp, "name" | "attendance" | "message">[];
  audio?: InvitationAudio;
};

const asset = (name: string) => `${assetBase}/${name}`;

function photo(
  name: string,
  alt: string,
  width: number,
  height: number,
  full?: string,
): Photo {
  return {
    src: asset(`${name}.webp`),
    alt,
    width,
    height,
    ...(full ? { full: asset(`${full}.webp`) } : {}),
  };
}

const cover = photo(
  "cover",
  "Pasangan dalam busana adat Bali",
  1060,
  1590,
  "cover-hd",
);

export const demo: GapuraData = {
  tone: "bara",
  bride: {
    name: "Ayu",
    fullName: "Ni Putu Ayu Kirana",
    family: "Putri Bapak I Wayan Santika dan Ibu Ni Ketut Lestari.",
    photo: photo("ayu", "Potret mempelai wanita", 630, 1005),
  },
  groom: {
    name: "Surya",
    fullName: "I Made Surya Pratama",
    family: "Putra Bapak I Ketut Darma dan Ibu Ni Made Sri Dewi.",
    photo: photo("surya", "Potret mempelai pria", 630, 1089),
  },
  cover: {
    ...cover,
    mobile: asset("cover-mobile.webp"),
    desktop: asset("cover-hd.webp"),
  },
  closingPhoto: photo("galeri-2", "", 1380, 2070),
  quote:
    "Semoga setiap langkah yang kami pilih bersama selalu membawa kami pulang.",
  closing:
    "Kehadiran Bapak, Ibu, dan Saudara/i akan menjadi kebahagiaan bagi kami dan keluarga. Dengan hangat kami menantikan kesempatan untuk merayakan hari ini bersama Anda.",
  date: "2028-06-18",
  city: "Ubud",
  region: "Ubud, Bali",
  events: [
    {
      startsAt: "2028-06-18T10:00:00+08:00",
      title: "Upacara pernikahan",
      venue: "Pelataran Taman Senja",
      address: "Ubud, Gianyar, Bali",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Ubud%2C+Gianyar%2C+Bali",
      photo: photo("galeri-5-thumb", "Pasangan di pelataran berukir", 373, 560),
    },
    {
      startsAt: "2028-06-18T17:00:00+08:00",
      title: "Jamuan resepsi",
      venue: "Paviliun Taman Rona",
      address: "Sanur, Denpasar, Bali",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Sanur%2C+Denpasar%2C+Bali",
      photo: photo(
        "galeri-3-thumb",
        "Pasangan di taman dengan pepohonan",
        373,
        560,
      ),
    },
  ],
  gallery: [
    { ...cover, alt: "Potret pasangan di pelataran" },
    photo(
      "galeri-2-thumb",
      "Pasangan dalam busana upacara",
      373,
      560,
      "galeri-2",
    ),
    photo(
      "galeri-3-thumb",
      "Momen bersama di ruang terbuka",
      373,
      560,
      "galeri-3",
    ),
    photo(
      "galeri-4-thumb",
      "Potret pasangan dalam busana tradisional",
      373,
      560,
      "galeri-4",
    ),
    photo("galeri-5", "Momen pernikahan adat", 1380, 2070),
    photo(
      "galeri-6-thumb",
      "Potret pasangan saat perayaan",
      380,
      253,
      "galeri-6",
    ),
  ],
  video: { src: asset("film.mp4"), poster: photo("film", "", 1000, 562) },
  story: [
    {
      year: "2022",
      title: "Awal pertemuan",
      description:
        "Kami bertemu di rumah seorang teman. Obrolan singkat malam itu berlanjut hingga semua orang pulang.",
    },
    {
      year: "2024",
      title: "Mulai menjalin",
      description:
        "Jalan sore dan mampir ke rumah keluarga menjadi bagian dari hari-hari kami.",
    },
    {
      year: "2027",
      title: "Akhirnya berkomitmen",
      description:
        "Kami mempertemukan keluarga dan menyampaikan niat untuk menikah.",
    },
  ],
  gifts: [
    { provider: "BCA", owner: "I Made Surya Pratama", number: "0000 000 286" },
    {
      provider: "GoPay",
      owner: "Ni Putu Ayu Kirana",
      number: "0800 0000 0286",
    },
  ],
  wishes: [
    {
      name: "Kadek Mila",
      attendance: "attending",
      message: "Selamat, Surya dan Ayu. Sampai bertemu di Ubud!",
    },
    {
      name: "Dewa Raka",
      attendance: "not-attending",
      message: "Semoga acaranya lancar dan penuh kebahagiaan.",
    },
  ],
};
