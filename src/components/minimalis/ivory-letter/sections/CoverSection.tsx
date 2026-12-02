"use client";

import { useState } from "react";
import { coverStyles } from "../config";
import type { IvoryLetterData } from "../demo";
import { Botanical } from "./Botanical";

const dateFormat = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function CoverSection({
  data,
  guestName,
  opening,
  onOpen,
}: {
  data: IvoryLetterData;
  guestName?: string;
  opening: boolean;
  onOpen: () => void;
}) {
  const [cover, setCover] = useState(data.cover);

  return (
    <section
      className={`invitation-cover${opening ? " cover-opening" : ""}`}
      id="invitation-cover"
      data-cover={cover}
      aria-labelledby="cover-title"
    >
      <div className="cover-background" aria-hidden="true">
        <img className="cover-floral-photo" src={data.photos.floral} alt="" />
        <img
          className="cover-cinematic-photo"
          src={data.photos.couple}
          alt=""
        />
        <div className="cover-wash" />
      </div>
      <Botanical className="cover-botanical botanical-top" />
      <Botanical className="cover-botanical botanical-bottom" />
      <div className="cover-frame" aria-hidden="true" />
      <a className="cover-brand brand" href="#invitation-cover">
        <span aria-hidden="true">♡</span> vissora
      </a>
      <div className="cover-letter">
        <p className="eyebrow">A WEDDING INVITATION</p>
        <div className="cover-flourish" aria-hidden="true">
          <span />♡<span />
        </div>
        <h1 id="cover-title">
          {data.bride.name} <em>&amp;</em> {data.groom.name}
        </h1>
        <p className="cover-date">
          {dateFormat.format(new Date(data.date)).toUpperCase()} ·{" "}
          {data.city.toUpperCase()}
        </p>
        <span className="cover-divider" aria-hidden="true" />
        <p className="cover-greeting">
          Kepada {guestName || "kamu & orang tersayang"},
        </p>
        <p className="cover-message">
          Ada cerita indah yang ingin
          <br />
          kami bagi bersamamu.
        </p>
        <button
          type="button"
          className="solid-button open-invitation"
          disabled={opening}
          onClick={onOpen}
        >
          Buka undangan <span aria-hidden="true">♡</span>
        </button>
      </div>
      <p className="cover-footnote">
        A LITTLE LETTER ABOUT FOREVER
        <br />
        <span>{coverStyles.find(({ value }) => value === cover)?.label}</span>
      </p>
      <div
        className="cover-chooser"
        role="group"
        aria-label="Pilihan background cover"
      >
        {coverStyles.map(({ value, name }) => (
          <button
            key={value}
            type="button"
            className="cover-choice"
            aria-pressed={cover === value}
            onClick={() => setCover(value)}
          >
            <i className={`choice-${value}`} aria-hidden="true" />
            {name}
          </button>
        ))}
      </div>
    </section>
  );
}
