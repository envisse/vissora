import { Countdown } from "@/src/features/invitations/components/Countdown";
import type { IvoryLetterData } from "../demo";

const dateFormat = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "full",
  timeZone: "Asia/Makassar",
});
const timeFormat = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Makassar",
});
const calendarDate = (date: string) =>
  new Date(date).toISOString().replace(/[-:]|\.\d{3}/g, "");
const escapeCalendar = (value: string) =>
  value
    .replaceAll("\\", "\\\\")
    .replace(/[\r\n]+/g, "\\n")
    .replace(/[;,]/g, "\\$&");

export function EventsSection({ data }: { data: IvoryLetterData }) {
  const first = data.events[0];
  const last = data.events.at(-1) ?? first;
  const calendar = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Vissora//Ivory Letter//ID",
    "BEGIN:VEVENT",
    `UID:ivory-letter-${data.date}@vissora.example`,
    `DTSTAMP:${calendarDate(first.startsAt)}`,
    `DTSTART:${calendarDate(first.startsAt)}`,
    `DTEND:${calendarDate(last.endsAt)}`,
    `SUMMARY:${escapeCalendar(`Contoh Undangan ${data.bride.name} & ${data.groom.name}`)}`,
    `LOCATION:${escapeCalendar(data.city)} (lokasi ilustrasi)`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");

  return (
    <section className="events section-pad" id="events">
      <div className="section-heading">
        <p className="eyebrow">SAVE A LITTLE SPACE IN YOUR CALENDAR</p>
        <h2>
          Hari yang
          <br />
          kami <em>nantikan.</em>
        </h2>
        <p>
          {dateFormat.format(new Date(first.startsAt))} · Waktu Indonesia Tengah
        </p>
      </div>
      <div className="ivory-countdown">
        <Countdown target={first.startsAt} />
      </div>
      <div className="event-grid">
        {data.events.map((event, index) => (
          <article className="event-card" key={event.startsAt}>
            <span className="line-icon" aria-hidden="true">
              {index === 0 ? "◇" : "♧"}
            </span>
            <p className="eyebrow">
              {index === 0 ? "THE BEGINNING" : "THE CELEBRATION"}
            </p>
            <h3>{event.title}</h3>
            <p className="event-time">
              {timeFormat.format(new Date(event.startsAt))} –{" "}
              {timeFormat.format(new Date(event.endsAt))} WITA
            </p>
            <div className="thin-rule" />
            <h4>{event.venue}</h4>
            <p>{event.address}</p>
            <p className="demo-address">
              Lokasi ilustrasi untuk pratinjau template
            </p>
            {event.mapsUrl && (
              <a
                className="outline-button map-button"
                href={event.mapsUrl}
                target="_blank"
                rel="noreferrer"
              >
                Lihat area di peta
              </a>
            )}
          </article>
        ))}
      </div>
      <a
        className="solid-button"
        id="calendar-button"
        href={`data:text/calendar;charset=utf-8,${encodeURIComponent(calendar)}`}
        download="contoh-acara-vissora.ics"
      >
        Simpan tanggalnya
      </a>
      <p className="dresscode">
        DRESS CODE <span>Earth tones, kalau kamu berkenan.</span>
        <i style={{ background: "#d4c4ac" }} />
        <i style={{ background: "#9a9b86" }} />
        <i style={{ background: "#715e4f" }} />
      </p>
    </section>
  );
}
