import { PreviewDialog } from "@/src/components/template/preview-dialog";
import { getTemplatePreviewSlides } from "@/src/components/template/preview-slides";

import { config, tones } from "./config";
import { demo } from "./demo";

export function MidnightPreviewCard() {
  return (
    <PreviewDialog
      name={config.name}
      slug={config.slug}
      thumbnail={config.thumbnail}
      price={config.price}
      description={config.description}
      details="Album pernikahan Zaki dan Naya dengan foto tepi laut, tiga nuansa, dan navigasi antarbab."
      styleLabel="Album editorial"
      badge="Baru"
      features={[
        {
          label: "Sampul album",
          description: "Foto tepi laut, sapaan personal, dan musik latar.",
        },
        {
          label: "Mempelai dan cerita",
          description:
            "Potret pasangan, nama orang tua, dan perjalanan hubungan.",
        },
        {
          label: "Rangkaian acara",
          description:
            "Akad, resepsi, hitung mundur, peta, dan unduhan kalender.",
        },
        {
          label: "Galeri dan video",
          description:
            "Galeri layar penuh dengan navigasi geser dan video prewedding.",
        },
        {
          label: "RSVP dan ucapan",
          description: "Konfirmasi kehadiran dan ucapan tamu.",
        },
        {
          label: "Amplop digital",
          description: "Pilihan rekening dengan tombol salin.",
        },
      ]}
      colors={tones.map(({ id, label, color }) => ({
        name: label,
        color,
        isDefault: id === demo.tone,
      }))}
      slides={getTemplatePreviewSlides(config)}
    />
  );
}
