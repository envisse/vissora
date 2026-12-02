import type { ReactNode } from "react";

import type { KitetsuData } from "../demo";

const dateFormat = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "full",
  timeZone: "UTC",
});

export function CoverSection({
  data,
  guestName,
  opening = false,
  onOpen,
  palette,
}: {
  data: KitetsuData;
  guestName?: string;
  opening?: boolean;
  onOpen?: () => void;
  palette?: ReactNode;
}) {
  return (
    <section
      className={`cover wood${opening ? " cover-opening" : ""}`}
      id={onOpen ? "cover" : undefined}
      aria-label="Sampul undangan"
    >
      <div className="cover-shoji" aria-hidden="true">
        <img src={data.photos.cover} alt="" />
        <div className="shoji-grid" />
      </div>
      {onOpen && (
        <div className="cover-top">
          <a href="#cover" className="brand">
            vissora<span> / KITETSU</span>
          </a>
          <span className="cover-edition">A WEDDING INVITATION</span>
        </div>
      )}
      <div className="cover-note">
        <span className="kanji-seal" lang="ja" aria-hidden="true">
          結
        </span>
        <p className="eyebrow">IN EVERY SEASON, WITH YOU.</p>
        <h1>
          {data.bride.name} <em>&amp;</em> {data.groom.name}
        </h1>
        <p className="cover-date">
          {dateFormat.format(new Date(data.date)).toUpperCase()} ·{" "}
          {data.city.toUpperCase()}
        </p>
        {onOpen && (
          <>
            <div className="cover-line" />
            <p className="cover-for">
              Untuk {guestName || "kamu & orang tersayang"},
            </p>
            <p className="cover-caption">
              Mari jadi bagian
              <br />
              dari cerita kecil kami.
            </p>
            <button
              type="button"
              className="button button-dark"
              id="open-invitation"
              disabled={opening}
              onClick={onOpen}
            >
              Buka undangan <span aria-hidden="true">＋</span>
            </button>
          </>
        )}
      </div>
      {onOpen && (
        <div className="cover-bottom">
          <p>
            KITETSU <span>Japanese-inspired wedding collection</span>
          </p>
          {palette}
        </div>
      )}
    </section>
  );
}
