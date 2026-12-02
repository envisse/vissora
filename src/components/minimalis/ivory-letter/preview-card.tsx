import { PreviewDialog } from "@/src/components/template/preview-dialog";
import { getTemplatePreviewSlides } from "@/src/components/template/preview-slides";

import { config, palettes } from "./config";
import { demo } from "./demo";

export function IvoryLetterPreviewCard() {
  return (
    <PreviewDialog
      name={config.name}
      thumbnail={config.thumbnail}
      price={config.price}
      slug={config.slug}
      description={config.description}
      details="Undangan bergaya surat dengan ilustrasi botani, tipografi serif, dan video latar."
      styleLabel="Botani editorial"
      features={[
        {
          label: "Tiga gaya sampul",
          description: "Botanica, Sinematik, dan Editorial.",
        },
        {
          label: "Surat & profil pasangan",
          description: "Sapaan tamu, profil mempelai, dan cerita pasangan.",
        },
        {
          label: "Rangkaian acara",
          description: "Hitung mundur, jadwal acara, dan unduhan kalender.",
        },
        {
          label: "Lokasi acara",
          description: "Tautan petunjuk arah ke lokasi.",
        },
        {
          label: "Galeri foto",
          description: "Kolase foto dengan pratinjau yang bisa diperbesar.",
        },
        {
          label: "RSVP & ucapan",
          description: "Konfirmasi kehadiran, jumlah tamu, dan ucapan.",
        },
      ]}
      colors={palettes.map(({ name, color, value }) => ({
        name,
        color,
        isDefault: value === demo.palette,
      }))}
      slides={getTemplatePreviewSlides(config)}
    />
  );
}
