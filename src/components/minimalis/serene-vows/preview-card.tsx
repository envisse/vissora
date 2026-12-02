import { PreviewDialog } from "@/src/components/template/preview-dialog";
import { getTemplatePreviewSlides } from "@/src/components/template/preview-slides";

import { config } from "./config";

export function SereneVowsPreviewCard() {
  return (
    <PreviewDialog
      name={config.name}
      thumbnail={config.thumbnail}
      price={config.price}
      slug={config.slug}
      description="Undangan foto bernuansa krem dan emas."
      details="Undangan dengan sampul foto, kaligrafi lembut, dan aksen emas."
      styleLabel="Klasik romantis"
      features={[
        {
          label: "Sampul personal",
          description: "Foto pasangan, nama tamu, dan musik latar.",
        },
        {
          label: "Profil mempelai",
          description: "Nama orang tua dan daftar turut mengundang.",
        },
        {
          label: "Rangkaian acara",
          description: "Hitung mundur, akad nikah, dan resepsi.",
        },
        {
          label: "Lokasi acara",
          description: "Tautan petunjuk arah Google Maps.",
        },
        {
          label: "Galeri foto",
          description: "Foto pranikah yang bisa dibuka lebih besar.",
        },
        {
          label: "RSVP & ucapan",
          description: "Konfirmasi kehadiran, ucapan, dan doa.",
        },
      ]}
      colors={[{ name: "Krem & emas", color: "#d4b78d", isDefault: true }]}
      badge="Baru"
      slides={getTemplatePreviewSlides(config, [
        "cover",
        "countdown",
        "gallery",
        "rsvp",
      ])}
    />
  );
}
