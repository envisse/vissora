import { PreviewDialog } from "@/src/components/template/preview-dialog";
import { getTemplatePreviewSlides } from "@/src/components/template/preview-slides";

import { config } from "./config";

export function LirihPreviewCard() {
  return (
    <PreviewDialog
      name={config.name}
      slug={config.slug}
      thumbnail={config.thumbnail}
      price={config.price}
      description={config.description}
      details="Kisah Raka dan Nadia dalam satu nuansa gading, dengan visual senja, kutipan Ar-Rum 21, dan tata letak layar penuh."
      styleLabel="Minimalis layar penuh"
      badge="Baru"
      features={[
        {
          label: "Sampul bercahaya",
          description:
            "Partikel cahaya melayang dan tiga latar yang berganti perlahan.",
        },
        {
          label: "Sepuluh bagian",
          description:
            "Gulir per layar dengan navigasi titik dan animasi masuk.",
        },
        {
          label: "Kisah geser",
          description: "Perjalanan cinta per tahun dengan latar yang ikut berganti.",
        },
        {
          label: "Hitung mundur",
          description: "Penghitung waktu dan tombol simpan ke Google Calendar.",
        },
        {
          label: "Galeri & video",
          description: "Dua belas visual, lightbox geser, dan slot video.",
        },
        {
          label: "RSVP & dompet digital",
          description: "Konfirmasi kehadiran, ucapan tamu, dan tombol salin rekening.",
        },
      ]}
      colors={[{ name: "Gading", color: "#efe6d6", isDefault: true }]}
      slides={getTemplatePreviewSlides(config)}
    />
  );
}
