import type { IvoryLetterData } from "../demo";

export function ClosingSection({ data }: { data: IvoryLetterData }) {
  return (
    <section className="closing section-pad">
      <p className="eyebrow">SOME THINGS ARE BETTER TOGETHER</p>
      <h2>
        Sampai bertemu
        <br />
        di hari <em>bahagia.</em>
      </h2>
      <p>
        Terima kasih sudah menjadi bagian dari cerita kami.
        <br />
        Doa dan kehadiranmu berarti lebih dari yang bisa kami tuliskan.
      </p>
      <div className="closing-names">
        {data.bride.name} <em>&amp;</em> {data.groom.name}
      </div>
      <span className="closing-date">
        {data.date.split("-").reverse().join(" · ")}
      </span>
      <a className="back-top" href="#home">
        Kembali ke awal
      </a>
    </section>
  );
}
