import { PreviewDialog } from "@/src/components/template/preview-dialog";
import { getTemplatePreviewSlides } from "@/src/components/template/preview-slides";

import { config } from "./config";

export function SakuraPreviewCard() {
  return (
    <PreviewDialog
      name={config.name}
      slug={config.slug}
      thumbnail={config.thumbnail}
      price={config.price}
      description={config.description}
      details="Undangan Damar dan Kirana dengan potret taman, ranting bunga, serta kelopak sakura yang melayang."
      styleLabel="Floral Jepang"
      badge="Baru"
      features={[
        {
          label: "Sakura bergerak",
          description:
            "Ranting berayun, kelopak melayang, dan tombol jeda animasi.",
        },
        {
          label: "Profil mempelai",
          description:
            "Potret berbingkai organik, kutipan, dan kisah pasangan.",
        },
        {
          label: "Jadwal pernikahan",
          description: "Hitung mundur akad, resepsi, dan tautan Google Maps.",
        },
        {
          label: "Galeri dan video",
          description: "Foto layar penuh dan montase prewedding.",
        },
        {
          label: "RSVP dan ucapan",
          description: "Formulir kehadiran dan daftar ucapan demo.",
        },
        {
          label: "Dompet digital",
          description: "GoPay dan DANA dengan tombol salin nomor.",
        },
      ]}
      colors={[{ name: "Sakura", color: "#8d505e", isDefault: true }]}
      slides={getTemplatePreviewSlides(config)}
    />
  );
}
