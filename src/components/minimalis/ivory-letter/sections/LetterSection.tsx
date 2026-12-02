import type { IvoryLetterData } from "../demo";

export function LetterSection({
  data,
  guestName,
}: {
  data: IvoryLetterData;
  guestName?: string;
}) {
  return (
    <section className="letter section-pad" id="letter">
      <div className="narrow">
        <p className="eyebrow">UNTUK KAMU YANG KAMI SAYANG</p>
        <span className="small-flower" aria-hidden="true">
          ✳
        </span>
        <h2>
          Ada hari yang ingin
          <br />
          kami bagi <em>bersamamu.</em>
        </h2>
        <p>
          Di antara banyak hal baik dalam hidup, menemukan satu sama lain adalah
          yang paling kami syukuri. Kini, kami ingin memulai bab baru, ditemani
          doa dan orang-orang tersayang.
        </p>
        <div className="guest-note">
          <span>Dengan hangat, kami mengundang</span>
          <strong>{guestName || "Kamu & orang tersayang"}</strong>
          <small>Kehadiranmu akan membuat hari ini lebih berarti.</small>
        </div>
        <p className="signature">
          With love, {data.bride.name} &amp; {data.groom.name}
        </p>
      </div>
    </section>
  );
}
