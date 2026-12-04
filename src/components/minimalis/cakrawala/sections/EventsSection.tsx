import { MapPinIcon } from "@/src/components/ui/heroicons";

import type { CakrawalaData } from "../demo";
import { VisualLayer } from "../Visual";

export function EventsSection({
  events,
  venue,
  zoneLabel,
  timeZone,
}: Pick<CakrawalaData, "events" | "venue" | "zoneLabel" | "timeZone">) {
  const start = new Date(events[0].startsAt);
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("id-ID", { ...options, timeZone }).format(start);
  const clock = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone,
  });

  return (
    <section
      className="sec dim"
      id="acara"
      aria-labelledby="cakrawala-event-title"
    >
      <VisualLayer visual={venue.visual} uid="cakrawala-events" className="bg" />
      <div className="in">
        <div className="gate rv">
          <span className="sunrise" aria-hidden="true" />
          <p className="dn" id="cakrawala-event-title">
            {part({ weekday: "long" })}
          </p>
          <p className="dd">{part({ day: "numeric" })}</p>
          <p className="dm">{part({ month: "long", year: "numeric" })}</p>
          <div className="evs">
            {events.map(({ title, startsAt, endsAt }) => (
              <div className="ev" key={startsAt}>
                <h3>{title}</h3>
                <p>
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
            ))}
          </div>
          <div className="venue">
            <h4>{venue.name}</h4>
            <p className="p">{venue.address}</p>
          </div>
        </div>
        <a
          className="btn ghost rv maps"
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
