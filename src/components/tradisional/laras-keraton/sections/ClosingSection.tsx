import Image from "next/image";

import type { InvitationPhoto } from "@/src/features/invitations/types";

export function ClosingSection({
  photo,
  couple,
}: {
  photo: InvitationPhoto;
  couple: string;
}) {
  return (
    <section
      className="scene closing"
      id="penutup"
      aria-labelledby="closing-title"
    >
      <Image
        src={photo.src}
        width={600}
        height={600}
        unoptimized
        alt={photo.alt}
      />
      <div className="frame" aria-hidden="true" />
      <div className="closing-copy" data-reveal="">
        <h2 id="closing-title">Terima kasih.</h2>
        <p>
          Kehadiran dan doa Anda begitu berarti bagi kami. Sampai bertemu di
          hari bahagia kami.
        </p>
        <p className="signature">{couple}</p>
        <a href="#sampul">Kembali ke sampul</a>
      </div>
    </section>
  );
}
