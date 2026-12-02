import { PreviewDialog } from "@/src/components/template/preview-dialog";
import { getTemplatePreviewSlides } from "@/src/components/template/preview-slides";

import { config, tones } from "./config";

export function GapuraSenjaPreviewCard() {
  return (
    <PreviewDialog
      name={config.name}
      slug={config.slug}
      thumbnail={config.thumbnail}
      price={config.price}
      description={config.description}
      details="Undangan Surya dan Ayu dengan relief pintu Bali, cahaya senja, serta foto mempelai dalam busana adat."
      styleLabel="Tradisional Bali"
      badge="Baru"
      features={[
        {
          label: "Sampul gapura",
          description:
            "Relief bergerak saat sampul muncul, dengan foto yang bisa dicoba langsung di demo.",
        },
        {
          label: "Sepuluh bagian",
          description:
            "Navigasi dengan gestur, tombol panah, atau daftar bagian.",
        },
        {
          label: "Jadwal dan lokasi",
          description:
            "Hitung mundur, jadwal upacara dan resepsi, serta tautan peta.",
        },
        {
          label: "Galeri dan video",
          description:
            "Galeri bento dengan enam foto layar penuh dan pemutar video.",
        },
        {
          label: "RSVP dan ucapan",
          description:
            "Konfirmasi kehadiran dan ucapan tamu di perangkat demo.",
        },
        {
          label: "Dompet digital",
          description: "Kartu BCA dan GoPay dengan tombol salin nomor.",
        },
      ]}
      colors={tones.map(({ name, color, id }) => ({
        name,
        color,
        isDefault: id === "bara",
      }))}
      slides={getTemplatePreviewSlides(config)}
    />
  );
}
