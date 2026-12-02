import { PreviewDialog } from "@/src/components/template/preview-dialog";
import { getTemplatePreviewSlides } from "@/src/components/template/preview-slides";

import { config } from "./config";

export function RedSilkVowPreviewCard() {
  return (
    <PreviewDialog
      name={config.name}
      slug={config.slug}
      thumbnail={config.thumbnail}
      price={config.price}
      description={config.description}
      details="Undangan Mei Lin dan Adrian dengan suasana sutra merah, bingkai emas, dan ornamen adat Tionghoa."
      styleLabel="Tradisional Tionghoa"
      badge="Baru"
      features={[
        {
          label: "Sampul video",
          description:
            "Pembuka layar penuh dengan transisi tirai dan latar sutra yang bergerak.",
        },
        {
          label: "Navigasi sembilan bab",
          description:
            "Geser layar, gunakan tombol panah, atau pilih bab dari daftar.",
        },
        {
          label: "Upacara teh dan resepsi",
          description: "Hitung mundur, rincian acara, dan tautan peta.",
        },
        {
          label: "Foto dan video",
          description:
            "Delapan foto dengan tampilan layar penuh serta pemutar video.",
        },
        {
          label: "RSVP dan ucapan",
          description: "Pilihan kehadiran dan daftar ucapan demo.",
        },
        {
          label: "Dompet digital",
          description: "Kartu GoPay dan DANA dengan tombol salin nomor.",
        },
      ]}
      colors={[{ name: "Merah sutra", color: "#74182c", isDefault: true }]}
      slides={getTemplatePreviewSlides(config)}
    />
  );
}
