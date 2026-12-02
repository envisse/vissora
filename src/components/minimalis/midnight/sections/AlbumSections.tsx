import Image from "next/image";

import type { MidnightData } from "../demo";
import { ReceptionCountdown } from "./ReceptionCountdown";

const timeZone = "Asia/Makassar";
const fullDate = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "full",
  timeZone,
});
const eventTime = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone,
});

export function CoupleSection({
  groom,
  bride,
}: Pick<MidnightData, "groom" | "bride">) {
  return (
    <section
      className="section portraits"
      id="mempelai"
      aria-labelledby="portrait-title"
    >
      <div className="section-inner">
        <div className="section-heading portrait-heading" data-reveal="">
          <div>
            <p className="kicker">Kedua mempelai</p>
            <h2 id="portrait-title">
              {groom.name} <em>&amp;</em> {bride.name}
            </h2>
          </div>
          <p className="demo-note">Nama orang tua menggunakan data contoh.</p>
        </div>
        <div className="portrait-grid">
          {[
            { person: groom, label: "Mempelai pria" },
            { person: bride, label: "Mempelai wanita" },
          ].map(({ person, label }) => (
            <figure key={label} className="portrait" data-reveal="">
              <Image
                src={person.photo.src}
                alt={person.photo.alt}
                width={530}
                height={530}
                unoptimized
              />
              <figcaption>
                <span className="kicker">{label}</span>
                <h3>{person.fullName ?? person.name}</h3>
                <p>{person.family}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StorySection({
  story,
  storyPhoto,
}: Pick<MidnightData, "story" | "storyPhoto">) {
  return (
    <section
      className="section story"
      id="cerita"
      aria-labelledby="story-title"
    >
      <div className="section-inner story-layout">
        <figure data-reveal="">
          <Image
            src={storyPhoto.src}
            width={412}
            height={412}
            unoptimized
            alt={storyPhoto.alt}
          />
        </figure>
        <div>
          <h2 id="story-title" data-reveal="">
            Cerita <em>kami.</em>
          </h2>
          <ol className="story-list">
            {story.map(({ title, text }) => (
              <li key={title} data-reveal="">
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function EventsSection({
  ceremony,
  reception,
  calendar,
  guestInfo,
}: Pick<MidnightData, "ceremony" | "reception" | "calendar" | "guestInfo">) {
  return (
    <section
      className="section events"
      id="acara"
      aria-labelledby="events-title"
    >
      <div className="section-inner events-layout">
        <h2 id="events-title" data-reveal="">
          Hari pernikahan
        </h2>
        <ReceptionCountdown target={reception.startsAt} />
        <div className="event-list">
          {[ceremony, reception].map(
            ({
              title,
              startsAt,
              endsAt,
              venue,
              address,
              mapsUrl,
              note,
            }: MidnightData["ceremony"]) => (
              <article className="event-card" key={title} data-reveal="">
                <h3>
                  {title} {note && <small>{note}</small>}
                </h3>
                <p className="event-date">
                  <time dateTime={startsAt}>
                    {fullDate.format(new Date(startsAt))}
                  </time>
                  <span aria-hidden="true">·</span>
                  <time dateTime={startsAt}>
                    {eventTime.format(new Date(startsAt))}
                  </time>
                  –
                  <time dateTime={endsAt}>
                    {eventTime.format(new Date(endsAt))}
                  </time>{" "}
                  WITA
                </p>
                <p className="venue">
                  <strong>{venue}</strong>
                  <br />
                  {address}
                </p>
                {mapsUrl && (
                  <a
                    className="button button-outline"
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Buka peta lokasi ${title.toLowerCase()}`}
                  >
                    Buka Peta
                  </a>
                )}
              </article>
            ),
          )}
        </div>
        <div className="event-actions" data-reveal="">
          <a className="button button-outline" href={calendar} download>
            Simpan Jadwal
          </a>
          <details className="guest-details">
            <summary>Informasi tamu</summary>
            {guestInfo.map((info) => (
              <p key={info}>{info}</p>
            ))}
          </details>
        </div>
      </div>
    </section>
  );
}

export function ClosingSection({
  closing,
  city,
  couple,
}: Pick<MidnightData, "closing" | "city"> & { couple: string }) {
  return (
    <section className="closing" id="penutup" aria-labelledby="closing-title">
      <Image
        src={closing.src}
        width={530}
        height={530}
        unoptimized
        alt={closing.alt}
      />
      <div className="closing-copy" data-reveal="">
        <h2 id="closing-title">Terima kasih.</h2>
        <p>
          Kehadiran dan doa Anda berarti banyak bagi kami. Kami menantikan
          pertemuan kita di {city}.
        </p>
        <p className="signature">{couple}</p>
      </div>
      <footer>
        <a className="brand" href="#awal">
          Vissora<span>.</span>
        </a>
        <small>Midnight Album · Demo katalog</small>
        <a href="#awal">Kembali ke atas</a>
      </footer>
    </section>
  );
}
