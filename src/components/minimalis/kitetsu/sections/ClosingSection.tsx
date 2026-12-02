import type { KitetsuData } from "../demo";

export function ClosingSection({ data }: { data: KitetsuData }) {
  return (
    <section className="closing">
      <img
        src={data.photos.closing}
        alt="Suasana tenang Jepang sebagai penutup undangan"
        loading="lazy"
      />
      <div className="closing-shade" />
      <div className="closing-copy">
        <p className="eyebrow">A NEW SEASON BEGINS</p>
        <h2>
          Sampai bertemu
          <br />
          di awal <em>cerita.</em>
        </h2>
        <p>
          Terima kasih sudah menjadi bagian dari perjalanan kami.
          <br />
          Doa dan kehadiranmu akan selalu kami ingat.
        </p>
        <span className="closing-name">
          {data.bride.name} &amp; {data.groom.name}
        </span>
        <span className="closing-date">
          {data.date.split("-").reverse().join(" / ")}
        </span>
        <a href="#home" className="button">
          Kembali ke awal
        </a>
      </div>
    </section>
  );
}
