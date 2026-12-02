import type { KitetsuData } from "../demo";

export function LetterSection({
  data,
  guestName,
}: {
  data: KitetsuData;
  guestName?: string;
}) {
  return (
    <section className="letter paper pad" id="letter">
      <div className="margin-label">
        <span>KITETSU</span>
        <span>THE INVITATION</span>
      </div>
      <div className="letter-content">
        <p className="eyebrow">UNTUK KAMU YANG KAMI SAYANG</p>
        <h2>
          Seperti rumah.
          <br />
          Seperti <em>pulang.</em>
        </h2>
        <p>
          Di tengah dunia yang terus bergerak, kami menemukan ketenangan dalam
          satu sama lain. Kini, kami ingin merayakan langkah baru ini bersama
          orang-orang yang membuat perjalanan kami berarti.
        </p>
        <div className="guest-block">
          <span>Kepada yang terkasih,</span>
          <strong>{guestName || "Kamu & orang tersayang"}</strong>
          <p>Doa dan kehadiranmu adalah bagian terindah dari hari ini.</p>
        </div>
        <span className="handwritten">
          With love, {data.bride.name} &amp; {data.groom.name}
        </span>
      </div>
      <div className="letter-flower" aria-hidden="true">
        <svg viewBox="0 0 120 280" fill="none">
          <path
            d="M30 280C90 190 24 106 87 10M45 219C8 194 12 170 20 148M51 151C91 131 105 106 101 85M59 80C28 60 30 33 36 18"
            stroke="currentColor"
          />
          <path
            d="M45 219C10 222 0 202 10 183C34 186 49 200 45 219ZM51 151C81 158 103 144 102 124C78 119 58 134 51 151ZM59 80C33 89 19 72 23 53C45 48 58 60 59 80Z"
            fill="currentColor"
            fillOpacity=".1"
            stroke="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}
