export function QuoteSection({ image }: { image: string }) {
  return (
    <section className="scenery" aria-label="Kutipan">
      <img
        src={image}
        alt="Suasana jalan tradisional di Kyoto sebagai inspirasi visual Jepang"
        loading="lazy"
      />
      <div className="scenery-shade" />
      <div className="scenery-text">
        <p className="eyebrow">SMALL MOMENTS. ENDLESS MEANING.</p>
        <blockquote>
          Yang sederhana,
          <br />
          yang tinggal <em>selamanya.</em>
        </blockquote>
        <span>ONE DAY, A LIFETIME OF MEMORIES.</span>
      </div>
      <span className="scenery-mark" lang="ja" aria-hidden="true">
        結び
      </span>
    </section>
  );
}
