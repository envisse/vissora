import { Fragment } from "react";

import { MapPinIcon } from "@/src/components/ui/heroicons";

import type { LirihData } from "../demo";
import { VisualLayer } from "../Visual";

export function EventsSection({
  events,
  venue,
  date,
  zoneLabel,
  timeZone,
}: Pick<LirihData, "events" | "venue" | "zoneLabel" | "timeZone"> & {
  date: string;
}) {
  const clock = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone,
  });

  return (
    <section className="sec dim" id="acara" aria-labelledby="lirih-event-title">
      <div className="bg">
        <VisualLayer visual={venue.visual} uid="lirih-events" />
      </div>
      <div className="in">
        <p className="kicker rv" id="lirih-event-title">
          Waktu &amp; Tempat
        </p>
        <p className="date rv">{date}</p>
        <div className="ev rv">
          {events.map(({ title, startsAt, endsAt }, index) => (
            <Fragment key={startsAt}>
              {index > 0 && <span className="sep" />}
              <div>
                <h3>{title}</h3>
                <p className="t">
                  <time dateTime={startsAt}>
                    {clock.format(new Date(startsAt))}
                  </time>{" "}
                  –{" "}
                  <time dateTime={endsAt}>{clock.format(new Date(endsAt))}</time>
                  <small>{zoneLabel}</small>
                </p>
              </div>
            </Fragment>
          ))}
        </div>
        <div className="venue rv">
          <h4>{venue.name}</h4>
          <p className="p">{venue.address}</p>
        </div>
        <div className="row rv">
          <a
            className="btn"
            href={venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPinIcon />
            Lihat Lokasi
          </a>
        </div>
      </div>
    </section>
  );
}
