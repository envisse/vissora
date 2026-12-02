/* eslint-disable @next/next/no-img-element -- The cover uses the preloaded template assets and responsive picture source. */

import type { LarasKeratonData } from "../demo";

const dateFormat = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "long",
  timeZone: "Asia/Makassar",
});

export function CoverSection({
  data,
  guestName,
}: {
  data: LarasKeratonData;
  guestName?: string;
}) {
  const { cover, date, city, groom, bride } = data;

  return (
    <>
      <picture className="cover-art">
        <source media="(min-width: 721px)" srcSet={cover.landscape} />
        <img
          className="cover-photo"
          src={cover.portrait}
          width={412}
          height={412}
          alt=""
          fetchPriority="high"
        />
      </picture>
      <div className="frame" aria-hidden="true">
        <img
          className="frame-corner frame-corner-top"
          src={cover.corner}
          width={404}
          height={404}
          alt=""
        />
        <img
          className="frame-corner frame-corner-bottom"
          src={cover.corner}
          width={404}
          height={404}
          alt=""
        />
      </div>
      <div className="cover-copy" data-reveal="">
        <p className="kicker">Undangan pernikahan</p>
        <h1 id="names">
          <span>{groom.name}</span> <em>&amp;</em> <span>{bride.name}</span>
        </h1>
        <p className="cover-date">
          <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
          <span aria-hidden="true" />
          {city}
        </p>
      </div>
      <div className="recipient" data-reveal="">
        <p>
          Kepada Yth.
          <strong>{guestName || "Bapak / Ibu / Saudara/i"}</strong>
        </p>
        <a className="button primary" href="#mempelai" data-open-invitation="">
          Buka Undangan
        </a>
      </div>
    </>
  );
}
