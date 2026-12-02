import { PreviewDialog } from "@/src/components/template/preview-dialog";
import { getTemplatePreviewSlides } from "@/src/components/template/preview-slides";

import { config } from "./config";

export function WildflowerPreviewCard() {
  return (
    <PreviewDialog
      name={config.name}
      slug={config.slug}
      thumbnail={config.thumbnail}
      price={config.price}
      description={config.description}
      details="Undangan Ardi dan Rania dengan dekorasi bunga berayun, kelopak melayang, dan satu layar untuk tiap bagian."
      styleLabel="Floral & natural"
      badge="Baru"
      features={[
        {
          label: "Dekorasi floral",
          description: "Bunga liar bergerak dan kelopak melayang di sampul.",
        },
        {
          label: "Kutipan dan profil",
          description: "Sapaan tamu, potret melengkung, dan kisah pasangan.",
        },
        {
          label: "Galeri mosaik",
          description: "Foto layar penuh dan video prewedding.",
        },
        {
          label: "Hitung mundur",
          description: "Foto latar acak, jadwal akad dan resepsi, serta peta.",
        },
        {
          label: "RSVP dan ucapan",
          description: "Formulir kehadiran dan daftar ucapan demo.",
        },
        {
          label: "Dompet digital",
          description: "GoPay dan OVO dengan tombol salin nomor.",
        },
      ]}
      colors={[{ name: "Hijau zaitun", color: "#354b30", isDefault: true }]}
      slides={getTemplatePreviewSlides(config)}
    />
  );
}
