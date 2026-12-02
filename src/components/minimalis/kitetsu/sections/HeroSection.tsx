import type { KitetsuData } from "../demo";

export function HeroSection({
  data,
  preview = false,
}: {
  data: KitetsuData;
  preview?: boolean;
}) {
  return (
    <section className="hero" id={preview ? undefined : "home"}>
      <div className="hero-photo">
        <img
          src={data.photos.cover}
          alt="Ilustrasi momen romantis pasangan pengantin"
          fetchPriority={preview ? "auto" : "high"}
        />
        <div className="hero-overlay" />
        <div className="hero-photo-top">
          <span>THE WEDDING OF</span>
          <span>{data.date.split("-").reverse().join(" / ")}</span>
        </div>
        <div className="hero-photo-bottom">
          <p>OUR NEXT CHAPTER</p>
          <h1>
            {data.bride.name} <em>&amp;</em> {data.groom.name}
          </h1>
          <span>Di musim mana pun, tetap kamu.</span>
        </div>
      </div>
      {!preview && (
        <div className="hero-side wood">
          <span className="side-kanji" lang="ja" aria-hidden="true">
            季<br />節
          </span>
          <div className="side-message">
            <p className="eyebrow">A QUIET KIND OF FOREVER</p>
            <p>
              Dua langkah.
              <br />
              Satu arah.
              <br />
              <em>Selamanya.</em>
            </p>
          </div>
          <a href="#letter" className="hero-scroll">
            Mulai cerita kami <span aria-hidden="true">＋</span>
          </a>
        </div>
      )}
    </section>
  );
}
