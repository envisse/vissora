import { Countdown } from "@/src/features/invitations/components/Countdown";

import type { KitetsuData } from "../demo";
import { EventAction } from "./EventAction";

const timeZone = "Asia/Makassar";
const timeFormat = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone,
});
const monthFormat = new Intl.DateTimeFormat("id-ID", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const dayFormat = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  timeZone: "UTC",
});
const calendarDate = (date: string) =>
  new Date(date).toISOString().replace(/[-:]|\.\d{3}/g, "");
const escapeCalendar = (text: string) =>
  text
    .replaceAll("\\", "\\\\")
    .replace(/[\r\n]+/g, "\\n")
    .replace(/[;,]/g, "\\$&");

export function EventsSection({ data }: { data: KitetsuData }) {
  const first = data.events[0];
  const last = data.events.at(-1) ?? first;
  const eventDate = new Date(data.date);
  const calendar = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Vissora//Kitetsu Demo//ID",
    "BEGIN:VEVENT",
    `UID:kitetsu-demo-${data.date}@vissora.example`,
    `DTSTAMP:${calendarDate(first.startsAt)}`,
    `DTSTART:${calendarDate(first.startsAt)}`,
    `DTEND:${calendarDate(last.endsAt)}`,
    `SUMMARY:${escapeCalendar(`Contoh Undangan ${data.bride.name} & ${data.groom.name} — Demo Vissora`)}`,
    `LOCATION:${escapeCalendar(data.city)} (lokasi ilustrasi)`,
    "DESCRIPTION:Acara fiktif untuk pratinjau desain. Bukan acara sungguhan.",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");

  return (
    <section className="events pad paper" id="events">
      <div className="section-top">
        <p className="eyebrow">SAVE THE DATE</p>
        <span>{data.city.toUpperCase()} / WITA</span>
      </div>
      <div className="event-intro">
        <h2>
          Satu hari.
          <br />
          Awal <em>segalanya.</em>
        </h2>
        <div className="event-date">
          <strong>{eventDate.getUTCDate()}</strong>
          <div>
            <span>{monthFormat.format(eventDate).toUpperCase()}</span>
            <p>
              {dayFormat.format(eventDate)}
              <br />
              Waktu Indonesia Tengah
            </p>
          </div>
        </div>
      </div>
      <div className="countdown">
        <Countdown target={first.startsAt} />
      </div>
      <div className="event-grid">
        {data.events.map((event, index) => (
          <article key={event.startsAt}>
            <span className="eyebrow">
              {index === 0 ? "THE PROMISE" : "THE CELEBRATION"}
            </span>
            <h3>{event.title}</h3>
            <p className="event-time">
              {timeFormat.format(new Date(event.startsAt))} –{" "}
              {timeFormat.format(new Date(event.endsAt))} WITA
            </p>
            <hr />
            <h4>{event.venue}</h4>
            <p>{event.address}</p>
            <small>Nama tempat ilustrasi untuk demo.</small>
            {event.mapsUrl && (
              <EventAction
                href={event.mapsUrl}
                message={`Lokasi acara ini ilustrasi. Peta menampilkan area ${data.city}.`}
              >
                Lihat area di peta
              </EventAction>
            )}
          </article>
        ))}
      </div>
      <div className="event-footer">
        <EventAction
          href={`data:text/calendar;charset=utf-8,${encodeURIComponent(calendar)}`}
          download="kitetsu-contoh-acara.ics"
          message="File kalender contoh siap dibuka."
        >
          Simpan tanggal <span aria-hidden="true">＋</span>
        </EventAction>
        <p>
          DRESS CODE <span>Earth tones, jika berkenan.</span>
          <i />
          <i />
          <i />
        </p>
      </div>
    </section>
  );
}
