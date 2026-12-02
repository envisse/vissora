import { PreviewDialog } from "@/src/components/template/preview-dialog";
import { getTemplatePreviewSlides } from "@/src/components/template/preview-slides";

import { config, tones } from "./config";
import { demo } from "./demo";

export function LarasKeratonPreviewCard() {
  return (
    <PreviewDialog
      name={config.name}
      slug={config.slug}
      thumbnail={config.thumbnail}
      price={config.price}
      description={config.description}
      details="Undangan Ryan dan Fitri dengan ornamen ukir, foto pendopo, dan transisi antarbab."
      styleLabel="Tradisional Jawa"
      badge="Baru"
      features={[
        {
          label: "Sampul keraton",
          description: "Ornamen ukir, sapaan tamu, dan musik latar.",
        },
        {
          label: "Profil mempelai",
          description: "Potret beskap, blangkon, dan kebaya.",
        },
        {
          label: "Jadwal pernikahan",
          description: "Akad, resepsi, dan tautan Google Maps.",
        },
        {
          label: "Galeri dan video",
          description: "Galeri layar penuh dan montase prewedding.",
        },
        {
          label: "RSVP dan ucapan",
          description: "Konfirmasi kehadiran dan daftar ucapan.",
        },
        {
          label: "Amplop digital",
          description: "Daftar rekening dengan tombol salin.",
        },
      ]}
      colors={tones.map(({ id, name, color }) => ({
        name,
        color,
        isDefault: id === demo.tone,
      }))}
      slides={getTemplatePreviewSlides(config)}
    />
  );
}
