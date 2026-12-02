import { PreviewDialog } from "@/src/components/template/preview-dialog";
import { getTemplatePreviewSlides } from "@/src/components/template/preview-slides";

import { config } from "./config";

export function JedaDiKotaPreviewCard() {
  return (
    <PreviewDialog
      name={config.name}
      slug={config.slug}
      thumbnail={config.thumbnail}
      price={config.price}
      description={config.description}
      details="Kisah Adrian dan Clara dalam suasana kota, dengan palet hangat dan foto bergaya editorial."
      styleLabel="Minimalis sinematik"
      badge="Baru"
      features={[
        {
          label: "Sampul sinematik",
          description:
            "Video pembuka, tiga foto bergantian, dan kontrol jeda animasi.",
        },
        {
          label: "Sepuluh bagian",
          description:
            "Transisi horizontal dengan gestur, tombol, dan daftar bagian.",
        },
        {
          label: "Jadwal dan peta",
          description:
            "Hitung mundur berlatar video serta peta lokasi interaktif.",
        },
        {
          label: "Galeri bento",
          description: "Delapan foto layar penuh dan klip pernikahan.",
        },
        {
          label: "RSVP",
          description: "Konfirmasi kehadiran, jumlah tamu, dan ucapan.",
        },
        {
          label: "Dompet digital",
          description: "Informasi rekening dengan tombol salin.",
        },
      ]}
      colors={[{ name: "Krem hangat", color: "#dfc7a7", isDefault: true }]}
      slides={getTemplatePreviewSlides(config)}
    />
  );
}
