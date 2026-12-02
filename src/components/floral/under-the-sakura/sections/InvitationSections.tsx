import Image from "next/image";

import type { SakuraData } from "../demo";
import { formatEventDate, formatEventTime } from "./event-format";

export function QuoteSection({
  quote,
  couple,
}: {
  quote: string;
  couple: string;
}) {
  return (
    <section className="quote section" id="quote" aria-label="Kutipan">
      <div className="wrap" data-reveal="">
        <blockquote>“{quote}”</blockquote>
        <p>{couple}</p>
      </div>
    </section>
  );
}

export function CoupleSection({
  groom,
  bride,
  decoration,
}: Pick<SakuraData, "groom" | "bride" | "decoration">) {
  return (
    <section
      className="people section"
      id="mempelai"
      aria-labelledby="people-title"
    >
      <div className="wrap">
        <h2 id="people-title" data-reveal="">
          Kedua <i>mempelai</i>
        </h2>
        <div className="portraits">
          <Image
            className="branch portrait-branch"
            src={decoration}
            width={780}
            height={266}
            unoptimized
            alt=""
          />
          {(
            [
              {
                person: groom,
                label: "Mempelai pria",
                child: "Putra",
                role: "groom",
              },
              {
                person: bride,
                label: "Mempelai wanita",
                child: "Putri",
                role: "bride",
              },
            ] as const
          ).map(({ person, label, child, role }) => (
            <figure className={`person ${role}`} key={role} data-reveal="">
              <div className="portrait-window">
                <Image {...person.photo} alt={person.photo.alt} unoptimized />
              </div>
              <figcaption>
                <p className="eyebrow">{label}</p>
                <h3>{person.fullName}</h3>
                <p>
                  {child} dari Bapak {person.father} dan Ibu {person.mother}.
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EventsSection({
  ceremony,
  reception,
  date,
}: Pick<SakuraData, "ceremony" | "reception" | "date">) {
  return (
    <section
      className="events section"
      id="acara"
      aria-labelledby="events-title"
    >
      <div className="wrap">
        <header data-reveal="">
          <h2 id="events-title">
            Hari <i>pernikahan</i>
          </h2>
          <p className="event-date">
            <time dateTime={date}>{formatEventDate(date)}</time>
          </p>
        </header>
        <div className="event-list">
          {[ceremony, reception].map(
            ({ title, startsAt, venue, address, mapsUrl }) => (
              <article key={title} data-reveal="">
                <p className="event-hour">
                  <time dateTime={startsAt}>
                    {formatEventTime(startsAt)} WITA
                  </time>
                </p>
                <div>
                  <h3>{title}</h3>
                  <p>
                    <strong>{venue}</strong>
                    <br />
                    {address}
                  </p>
                  <a
                    className="button outline"
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Buka peta lokasi ${title.toLowerCase()}`}
                  >
                    Buka Peta
                  </a>
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

export function StorySection({ story }: Pick<SakuraData, "story">) {
  return (
    <section className="story section" id="kisah" aria-labelledby="story-title">
      <div className="wrap">
        <h2 id="story-title" data-reveal="">
          Kisah <i>perjalanan</i>
        </h2>
        <ol className="timeline">
          {story.map(({ year, title, description }) => (
            <li key={year + title} data-reveal="">
              <time dateTime={year}>{year}</time>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ClosingSection({
  decoration,
  couple,
}: {
  decoration: string;
  couple: string;
}) {
  return (
    <section
      className="closing section"
      id="penutup"
      aria-labelledby="closing-title"
    >
      <Image
        className="branch closing-branch"
        src={decoration}
        width={780}
        height={266}
        unoptimized
        alt=""
      />
      <div className="wrap" data-reveal="">
        <h2 id="closing-title">
          Terima <i>kasih</i>
        </h2>
        <p>
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak,
          Ibu, dan Saudara/i berkenan hadir dan memberikan doa restu pada hari
          pernikahan kami.
        </p>
        <p>
          Terima kasih telah meluangkan waktu membaca undangan ini. Sampai
          bertemu di hari bahagia kami.
        </p>
        <p className="signature">{couple}</p>
        <a className="button outline" href="#awal">
          Kembali ke awal
        </a>
        <small>Under the Sakura · Demo Vissora</small>
      </div>
    </section>
  );
}
