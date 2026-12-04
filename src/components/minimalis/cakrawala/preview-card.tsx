import { PreviewDialog } from "@/src/components/template/preview-dialog";
import { getTemplatePreviewSlides } from "@/src/components/template/preview-slides";

import { config } from "./config";

export function CakrawalaPreviewCard() {
  return (
    <PreviewDialog
      name={config.name}
      slug={config.slug}
      thumbnail={config.thumbnail}
      price={config.price}
      description={config.description}
      details="Kisah Raka dan Alya di bawah langit biru: foto penuh, garis cakrawala bermatahari kecil, dan tulisan yang lapang."
      styleLabel="Elegan foto penuh"
      badge="Baru"
      features={[
        {
          label: "Sampul menembus awan",
          description: "Sampul terangkat ke atas, lapisan awan berpencar saat dibuka.",
        },
        {
          label: "Navigasi altimeter",
          description:
            "Penanda bagian di sisi kiri dengan matahari kecil yang ikut bergerak.",
        },
        {
          label: "Kisah & mempelai",
          description:
            "Penggaris cakrawala per tahun dan inisial besar bergaya garis.",
        },
        {
          label: "Hitung mundur",
          description: "Empat cincin waktu berlatar video awan bergerak.",
        },
        {
          label: "Galeri 8 foto",
          description: "Foto layar penuh berganti otomatis dengan strip film.",
        },
        {
          label: "RSVP & dompet digital",
          description: "Ucapan bergantian dan kartu rekening yang bisa digeser.",
        },
      ]}
      colors={[{ name: "Biru langit", color: "#a9d0ee", isDefault: true }]}
      slides={getTemplatePreviewSlides(config)}
    />
  );
}
