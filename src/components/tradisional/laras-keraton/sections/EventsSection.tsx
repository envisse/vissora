import type { CSSProperties } from "react";

import type { LarasKeratonData } from "../demo";

const dateFormat = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "full",
  timeZone: "Asia/Makassar",
});
const timeFormat = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "Asia/Makassar",
});

export function EventsSection({
  events,
  eventBackdrop,
}: Pick<LarasKeratonData, "events" | "eventBackdrop">) {
  return (
    <section
      className="scene events"
      id="acara"
      aria-labelledby="event-title"
      style={
        {
          "--event-photo": `url(${JSON.stringify(eventBackdrop)})`,
        } as CSSProperties
      }
    >
      <div className="content">
        <header className="section-head" data-reveal="">
          <h2 id="event-title">Hari pernikahan</h2>
          <p>Kami menantikan kehadiran Anda di hari bahagia kami.</p>
        </header>
        <div className="event-grid">
          {events.map(
            ({ title, startsAt, venue, address, note, mapsUrl }, index) => {
              const date = new Date(startsAt);
              const titleId = `laras-event-${index}`;
              return (
                <article
                  className="event-details"
                  aria-labelledby={titleId}
                  key={titleId}
                  data-reveal=""
                >
                  <h3 id={titleId}>{title}</h3>
                  <p className="event-date">
                    <time dateTime={startsAt}>{dateFormat.format(date)}</time>
                    <span aria-hidden="true">·</span>
                    <time dateTime={startsAt}>
                      {timeFormat.format(date)} WITA
                    </time>
                  </p>
                  <p className="venue">
                    <strong>{venue}</strong>
                    <br />
                    {address}
                  </p>
                  {note && <p className="event-demo">{note}</p>}
                  <a
                    className="button outline"
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Buka peta lokasi ${title.toLowerCase()}`}
                  >
                    Buka Peta
                  </a>
                </article>
              );
            },
          )}
        </div>
      </div>
    </section>
  );
}
