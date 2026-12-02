import { PreviewDialog } from "@/src/components/template/preview-dialog";
import { getTemplatePreviewSlides } from "@/src/components/template/preview-slides";

import { config, themes } from "./config";
import { demo } from "./demo";

export function SpringReveriePreviewCard() {
  return (
    <PreviewDialog
      name={config.name}
      slug={config.slug}
      thumbnail={config.thumbnail}
      price={config.price}
      description={config.description}
      details="Undangan Alya dan Raka dengan sampul taman, jurnal perjalanan, dan foto latar layar penuh."
      styleLabel="Floral & natural"
      badge="Baru"
      features={[
        {
          label: "Sampul bergerak",
          description:
            "Foto taman bergerak pelan dengan serbuk bunga dan tombol jeda.",
        },
        {
          label: "Tiga nuansa warna",
          description: "Meadow, Rose Petal, dan Lavender Mist.",
        },
        {
          label: "Jadwal dan hitung mundur",
          description: "Cap tanggal akad, jadwal resepsi, dan tautan peta.",
        },
        {
          label: "Galeri dan video",
          description:
            "Enam foto yang bisa diperbesar dan video pengantin di taman.",
        },
        {
          label: "RSVP dan ucapan",
          description: "Konfirmasi kehadiran dan daftar ucapan demo.",
        },
        {
          label: "Dompet digital",
          description: "Kartu GoPay dan DANA dengan tombol salin nomor.",
        },
      ]}
      colors={themes.map(({ id, name, color }) => ({
        name,
        color,
        isDefault: id === demo.theme,
      }))}
      slides={getTemplatePreviewSlides(config, [
        "cover",
        "countdown",
        "events",
        "gallery",
      ])}
    />
  );
}
