import { PreviewDialog } from "@/src/components/template/preview-dialog";
import { getTemplatePreviewSlides } from "@/src/components/template/preview-slides";

import { config } from "./config";

export function TeduhPreviewCard() {
  return (
    <PreviewDialog
      name={config.name}
      slug={config.slug}
      thumbnail={config.thumbnail}
      price={config.price}
      description={config.description}
      details="Kisah Bima dan Laras dalam satu nuansa hijau sage: foto penuh, bingkai paspartu tipis, dan tulisan yang tenang."
      styleLabel="Minimalis foto penuh"
      badge="Baru"
      features={[
        {
          label: "Tirai pembuka",
          description: "Sampul foto terbelah dua saat undangan dibuka.",
        },
        {
          label: "Sepuluh bagian",
          description:
            "Gulir per layar, bilah progres, dan bingkai paspartu di setiap halaman.",
        },
        {
          label: "Kisah & mempelai",
          description:
            "Bab kisah berganti otomatis dan inisial besar bergaya garis.",
        },
        {
          label: "Hitung mundur",
          description: "Cincin detik berlatar video dan simpan ke kalender.",
        },
        {
          label: "Galeri 8 foto",
          description: "Foto layar penuh dengan thumbnail dan geser.",
        },
        {
          label: "RSVP & dompet digital",
          description: "Ucapan tamu dan kartu rekening dengan tombol salin.",
        },
      ]}
      colors={[{ name: "Hijau sage", color: "#e3e8d8", isDefault: true }]}
      slides={getTemplatePreviewSlides(config)}
    />
  );
}
