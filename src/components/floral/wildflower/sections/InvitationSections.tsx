import Image from "next/image";

import type { WildflowerData } from "../demo";
import { formatEventDate, formatEventTime } from "./event-format";

export function QuoteSection({
  quote,
  couple,
}: {
  quote: string;
  couple: string;
}) {
  return (
    <section className="quote" id="quote" aria-labelledby="quote-title">
      <div className="wrap quote-inner" data-reveal="">
        <span className="quote-flower" aria-hidden="true">
          ✿
        </span>
        <h2 id="quote-title" className="sr-only">
          Kutipan
        </h2>
        <blockquote>“{quote}”</blockquote>
        <p>{couple}</p>
      </div>
    </section>
  );
}

export function CoupleSection({
  groom,
  bride,
}: Pick<WildflowerData, "groom" | "bride">) {
  return (
    <section
      className="section people"
      id="mempelai"
      aria-labelledby="mempelai-title"
    >
      <div className="wrap">
        <header className="heading" data-reveal="">
          <h2 id="mempelai-title">
            Kedua <em>mempelai</em>
          </h2>
        </header>
        <div className="people-grid">
          {[
            { person: groom, label: "Mempelai pria", child: "Putra" },
            { person: bride, label: "Mempelai wanita", child: "Putri" },
          ].map(({ person, label, child }) => (
            <figure className="person" key={label} data-reveal="">
              <Image {...person.photo} alt={person.photo.alt} unoptimized />
              <figcaption>
                <p className="eyebrow">{label}</p>
                <h3>{person.fullName}</h3>
                <p>
                  {child} dari Bapak {person.father}
                  <br />
                  dan Ibu {person.mother}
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
  decoration,
}: Pick<WildflowerData, "ceremony" | "reception" | "date" | "decoration">) {
  return (
    <section
      className="section events"
      id="acara"
      aria-labelledby="acara-title"
    >
      <div className="wrap event-sheet" data-reveal="">
        <header>
          <h2 id="acara-title">
            Hari <em>pernikahan</em>
          </h2>
          <p className="event-date">
            <time dateTime={date}>{formatEventDate(date)}</time>
          </p>
          <Image
            className="event-sprig"
            src={decoration}
            width={400}
            height={600}
            unoptimized
            alt=""
          />
        </header>
        <div className="event-list">
          {[ceremony, reception].map(
            ({ title, startsAt, endsAt, venue, address, mapsUrl }) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>
                  <time dateTime={startsAt}>{formatEventTime(startsAt)}</time>
                  {endsAt && (
                    <>
                      –<time dateTime={endsAt}>{formatEventTime(endsAt)}</time>
                    </>
                  )}{" "}
                  WITA
                </p>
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
                  aria-label={`Buka peta tempat ${title.toLowerCase()}`}
                >
                  Buka Peta
                </a>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

export function StorySection({
  story,
  closingPhoto,
}: Pick<WildflowerData, "story" | "closingPhoto">) {
  return (
    <section className="section story" id="kisah" aria-labelledby="story-title">
      <div className="wrap story-layout">
        <div data-reveal="">
          <h2 id="story-title">
            Kisah <em>perjalanan</em>
          </h2>
          <ol className="timeline">
            {story.map(({ year, title, description }) => (
              <li key={year + title}>
                <time dateTime={year}>{year}</time>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <figure className="story-photo" data-reveal="">
          <Image {...closingPhoto} alt={closingPhoto.alt} unoptimized />
        </figure>
      </div>
    </section>
  );
}

export function ClosingSection({
  closingPhoto,
  decoration,
  couple,
}: Pick<WildflowerData, "closingPhoto" | "decoration"> & { couple: string }) {
  return (
    <section
      className="section closing"
      id="penutup"
      aria-labelledby="closing-title"
    >
      <div className="closing-flowers" aria-hidden="true">
        <Image src={decoration} width={400} height={600} unoptimized alt="" />
        <Image src={decoration} width={400} height={600} unoptimized alt="" />
      </div>
      <footer className="wrap closing-message" data-reveal="">
        <figure className="closing-photo">
          <Image {...closingPhoto} alt={closingPhoto.alt} unoptimized />
        </figure>
        <div>
          <h2 id="closing-title">
            Terima <em>kasih</em>
          </h2>
          <p>
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak,
            Ibu, dan Saudara/i berkenan hadir, berbagi sukacita, serta
            memberikan doa restu pada hari pernikahan kami.
          </p>
          <p>
            Terima kasih telah menjadi bagian dari perjalanan kami. Sampai
            bertemu di hari bahagia nanti.
          </p>
          <p className="closing-signature">
            Dengan kasih,
            <br />
            <strong>{couple}</strong>
          </p>
          <a className="button outline" href="#awal">
            Kembali ke awal
          </a>
        </div>
      </footer>
    </section>
  );
}
