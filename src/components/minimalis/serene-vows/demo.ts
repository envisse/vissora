import { demoInvitationAudio } from "@/src/features/invitations/audio";
import type { InvitationData } from "@/src/features/invitations/types";

import { assetBase } from "./config";

export const demo = {
  bride: {
    name: "Nova",
    fullName: "Nova Rahayu",
    family: "Bapak & Ibu Wijaya",
    photo: `${assetBase}/bride.webp`,
  },
  groom: {
    name: "Raka",
    fullName: "Muhammad Raka",
    family: "Bapak & Ibu Rahman",
    photo: `${assetBase}/groom.webp`,
  },
  cover: {
    portrait: `${assetBase}/cover.webp`,
    landscape: `${assetBase}/cover-landscape.webp`,
  },
  closing: {
    portrait: `${assetBase}/closing.webp`,
    landscape: `${assetBase}/closing-landscape.webp`,
  },
  decoration: `${assetBase}/decoration.webp`,
  audio: demoInvitationAudio,
  quote: {
    attribution: "QS Ar-Rum 21",
    text: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.",
  },
  events: [
    {
      title: "Akad Nikah",
      startsAt: "2027-02-21T09:00:00+08:00",
      endsAt: "2027-02-21T10:30:00+08:00",
      venue: "Paviliun Serene",
      address: "Makassar, Sulawesi Selatan",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Makassar%2C%20Sulawesi%20Selatan",
    },
    {
      title: "Resepsi",
      startsAt: "2027-02-21T11:00:00+08:00",
      endsAt: "2027-02-21T14:00:00+08:00",
      venue: "Paviliun Serene",
      address: "Makassar, Sulawesi Selatan",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Makassar%2C%20Sulawesi%20Selatan",
    },
  ],
  hosts: { bride: ["Keluarga besar Wijaya"], groom: ["Keluarga besar Rahman"] },
  gallery: [1, 2, 3, 4, 5, 12, 6, 11, 7, 8, 9, 10].map((index, position) => ({
    src: `${assetBase}/gallery-${index}.webp`,
    alt: `Foto pranikah Nova dan Raka ${position + 1}`,
  })),
  wishes: [
    {
      id: "demo-1",
      name: "Tamu contoh",
      message:
        "Selamat menempuh hidup baru. Semoga selalu dilimpahi kebahagiaan.",
      attendance: "attending",
    },
  ],
} satisfies InvitationData;
