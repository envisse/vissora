import { PreviewDialog } from "@/src/components/template/preview-dialog";
import { getTemplatePreviewSlides } from "@/src/components/template/preview-slides";

import { config, palettes, type Palette } from "./config";
import { demo } from "./demo";

const paletteColors: Record<Palette, string> = {
  hinoki: "#ad916b",
  sumi: "#403c31",
  aizome: "#425b62",
};

export function KitetsuPreviewCard() {
  return (
    <PreviewDialog
      name={config.name}
      thumbnail={config.thumbnail}
      price={config.price}
      slug={config.slug}
      description={config.description}
      details="Undangan bernuansa Jepang dengan sampul shoji, tekstur kayu, dan kertas washi."
      styleLabel="Minimalis Jepang"
      features={[
        {
          label: "Sampul shoji",
          description: "Pintu sampul beranimasi saat undangan dibuka.",
        },
        {
          label: "Surat & profil pasangan",
          description: "Sapaan tamu, profil mempelai, dan lini masa cerita.",
        },
        {
          label: "Rangkaian acara",
          description: "Hitung mundur, akad, resepsi, dan unduhan kalender.",
        },
        {
          label: "Lokasi acara",
          description: "Tautan petunjuk arah Google Maps.",
        },
        {
          label: "Galeri foto",
          description:
            "Foto pernikahan dan suasana Jepang yang bisa diperbesar.",
        },
        {
          label: "RSVP & ucapan",
          description: "Konfirmasi kehadiran, jumlah tamu, dan papan ucapan.",
        },
      ]}
      colors={palettes.map(({ name, value }) => ({
        name,
        color: paletteColors[value],
        isDefault: value === demo.palette,
      }))}
      badge="Baru"
      slides={getTemplatePreviewSlides(config)}
    />
  );
}
