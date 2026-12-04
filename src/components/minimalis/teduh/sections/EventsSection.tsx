import { Fragment } from "react";

import { MapPinIcon } from "@/src/components/ui/heroicons";

import type { TeduhData } from "../demo";
import { VisualLayer } from "../Visual";

export function EventsSection({
  events,
  venue,
  date,
  zoneLabel,
  timeZone,
}: Pick<TeduhData, "events" | "venue" | "zoneLabel" | "timeZone"> & {
  date: string;
}) {
  const clock = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone,
  });

  return (
    <section className="sec dim" id="acara" aria-labelledby="teduh-event-title">
      <VisualLayer visual={venue.visual} uid="teduh-events" className="bg" />
      <div className="in">
        <div className="gate rv">
          <p className="day" id="teduh-event-title">
            {date}
          </p>
          {events.map(({ title, startsAt, endsAt }, index) => (
            <Fragment key={startsAt}>
              {index > 0 && <div className="dot" aria-hidden="true" />}
              <div className="ev">
                <h3>{title}</h3>
                <p className="tm">
                  <time dateTime={startsAt}>
                    {clock.format(new Date(startsAt))}
                  </time>{" "}
                  –{" "}
                  <time dateTime={endsAt}>
                    {clock.format(new Date(endsAt))}
                  </time>{" "}
                  {zoneLabel}
                </p>
              </div>
            </Fragment>
          ))}
          <div className="venue">
            <h4>{venue.name}</h4>
            <p className="p">{venue.address}</p>
          </div>
        </div>
        <a
          className="btn soft rv maps"
          href={venue.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MapPinIcon className="i" />
          Petunjuk lokasi
        </a>
      </div>
    </section>
  );
}
