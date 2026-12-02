import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";
import { CalendarIcon } from "@/src/components/ui/heroicons";

import type { Draft, EditorTheme, Section } from "./demo";
import { Portrait } from "./fields";

const fullDate = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "full",
  timeZone: "UTC",
});
const dateOnly = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "long",
  timeZone: "UTC",
});
const weekday = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  timeZone: "UTC",
});

function formatDate(value: string, formatter: Intl.DateTimeFormat) {
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) ? formatter.format(timestamp) : "";
}

function locationLink(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  } catch {
    return undefined;
  }
}

const locationStyle =
  "mt-4 block rounded-full bg-(--accent) px-4 py-2.5 text-xs text-white";

export function coupleName(draft: Draft) {
  return (
    [
      draft.bride.nickname.trim() || draft.bride.name.trim(),
      draft.groom.nickname.trim() || draft.groom.name.trim(),
    ]
      .filter(Boolean)
      .join(" & ") || "Undangan kalian"
  );
}

export function PreviewSection({
  draft,
  theme,
  section,
  selectedEvent,
  onSection,
  onEvent,
  onJumpToEvents,
}: {
  draft: Draft;
  theme: EditorTheme;
  section: Exclude<Section, "audio">;
  selectedEvent?: string;
  onSection?: (section: Section) => void;
  onEvent?: (id: string) => void;
  onJumpToEvents?: () => void;
}) {
  const couple = coupleName(draft);
  const firstDate = formatDate(draft.events[0]?.date ?? "", fullDate);
  const style = {
    "--paper": theme.paper,
    "--ink": theme.ink,
    "--accent": theme.accent,
  } as CSSProperties;
  const intro = {
    couple: {
      eyebrow: `THE WEDDING OF ${couple}`,
      title: draft.text.title,
      description: draft.text.introduction,
    },
    events: {
      eyebrow: "Hari yang kami nantikan",
      title: draft.text.eventTitle,
      description: draft.text.eventDescription,
    },
    text: {
      eyebrow: `THE WEDDING OF ${couple}`,
      title: draft.text.title,
      description: draft.text.introduction,
    },
    gallery: {
      eyebrow: couple,
      title: draft.gallery.title,
      description: draft.gallery.description,
    },
  }[section];

  return (
    <article
      style={style}
      className="relative isolate @container min-h-full overflow-hidden bg-(--paper) px-5 py-10 text-center text-(--ink) @lg:px-10 @lg:py-12"
    >
      <header className="relative mx-auto max-w-xl">
        {onSection && !onEvent && (
          <button
            type="button"
            onClick={() => onSection(section === "couple" ? "text" : section)}
            aria-label="Edit judul dan teks bagian ini"
            className="absolute inset-0 z-10 cursor-pointer rounded-lg focus-visible:ring-2 focus-visible:ring-brand-primary"
          />
        )}
        <p className="text-[11px] font-semibold tracking-wide text-(--accent) uppercase">
          {intro.eyebrow}
        </p>
        <h2 className="mt-4 text-3xl leading-tight wrap-break-word @lg:text-4xl">
          {intro.title || "Judul undangan"}
        </h2>
        {intro.description && (
          <p className="mt-4 text-sm leading-relaxed whitespace-pre-line text-(--accent)">
            {intro.description}
          </p>
        )}
      </header>

      {section === "couple" && "thumbnail" in theme && (
        <img
          src={theme.thumbnail}
          alt=""
          className="mx-auto mt-7 aspect-[3/1] w-full max-w-2xl rounded-xl object-cover"
        />
      )}

      {section === "couple" && (
        <>
          <div className="relative mx-auto mt-9 grid max-w-2xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 @lg:mt-12 @lg:gap-10">
            {[draft.bride, draft.groom].map((person, index) => {
              const parents = [person.father, person.mother]
                .filter(Boolean)
                .join(" & ");
              return (
                <div
                  key={index}
                  className={cn(
                    "relative min-w-0",
                    index === 1 && "col-start-3 row-start-1",
                  )}
                >
                  {onSection && (
                    <button
                      type="button"
                      aria-label={
                        index === 0
                          ? "Edit mempelai perempuan"
                          : "Edit mempelai laki-laki"
                      }
                      onClick={() => onSection("couple")}
                      className="absolute inset-0 z-10 cursor-pointer rounded-xl focus-visible:ring-2 focus-visible:ring-brand-primary"
                    />
                  )}
                  <Portrait
                    person={person}
                    groom={index === 1}
                    className="mx-auto w-full max-w-28 text-xl @lg:max-w-40 @lg:text-4xl"
                  />
                  <p className="mt-5 text-lg wrap-break-word @lg:text-3xl">
                    {person.name || "Nama mempelai"}
                  </p>
                  {person.nickname && (
                    <p className="mt-2 text-sm text-(--accent)">
                      {person.nickname}
                    </p>
                  )}
                  {parents && (
                    <div className="mt-4 text-xs @lg:mt-6">
                      <p className="text-(--accent)">
                        {index === 0 ? "Putri dari" : "Putra dari"}
                      </p>
                      <p className="mt-1.5 text-sm wrap-break-word">
                        {parents}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
            <span
              aria-hidden="true"
              className="col-start-2 row-start-1 text-2xl text-(--accent) @lg:text-3xl"
            >
              &amp;
            </span>
          </div>
          <div className="mx-auto mt-8 w-full max-w-xs border-t border-(--accent)/25 pt-6 @lg:mt-12 @lg:pt-8">
            {firstDate && (
              <p className="mb-5 text-xs font-semibold text-(--accent) uppercase">
                {firstDate}
              </p>
            )}
            <button
              type="button"
              onClick={onJumpToEvents ?? (() => onSection?.("events"))}
              className="w-full max-w-52 cursor-pointer rounded-full bg-(--accent) px-5 py-3 text-xs text-white hover:brightness-95 focus-visible:outline-2 focus-visible:outline-brand-primary"
            >
              Lihat detail acara
            </button>
          </div>
        </>
      )}

      {section === "events" && (
        <>
          <div className="mx-auto mt-8 grid max-w-5xl gap-5 @lg:grid-cols-2">
            {draft.events.map((event) => {
              const href = locationLink(event.mapsUrl);
              return (
                <div
                  key={event.id}
                  className={cn(
                    "relative min-w-0 rounded-3xl border border-(--accent)/25 bg-white/45 p-5 @lg:p-7",
                    onEvent &&
                      event.id === selectedEvent &&
                      "ring-2 ring-brand-primary",
                  )}
                >
                  {onEvent && (
                    <button
                      type="button"
                      aria-label={`Edit ${event.title || "acara"}`}
                      onClick={() => onEvent(event.id)}
                      className="absolute inset-0 z-10 cursor-pointer rounded-3xl focus-visible:ring-2 focus-visible:ring-brand-primary"
                    />
                  )}
                  <CalendarIcon className="mx-auto mb-3 size-6 text-(--accent)" />
                  <h3 className="text-2xl wrap-break-word">
                    {event.title || "Acara baru"}
                  </h3>
                  {event.date && (
                    <div className="mt-6">
                      <p className="text-xs text-(--accent)">
                        {formatDate(event.date, weekday)}
                      </p>
                      <p className="mt-2 text-xl">
                        {formatDate(event.date, dateOnly)}
                      </p>
                    </div>
                  )}
                  {event.start && (
                    <p className="mt-4 text-sm text-(--accent)">
                      {event.start.replace(":", ".")}
                      {event.end && ` – ${event.end.replace(":", ".")}`}{" "}
                      {event.timezone}
                    </p>
                  )}
                  <div className="mx-auto mt-5 max-w-52 border-t border-(--accent)/25 pt-4">
                    <p className="wrap-break-word">
                      {event.venue || "Nama tempat"}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed wrap-break-word text-(--accent)">
                      {event.address}
                    </p>
                    {href && !onEvent ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className={locationStyle}
                      >
                        Lihat lokasi
                      </a>
                    ) : (
                      <span className={locationStyle}>Lihat lokasi</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-9 text-xl text-(--accent)">{couple}</p>
        </>
      )}

      {section === "text" && (
        <div className="mx-auto mt-8 max-w-2xl space-y-3">
          {onSection && (
            <div className="rounded-2xl border border-(--accent)/20 bg-white/40 p-5">
              <p className="text-xs tracking-wide text-(--accent) uppercase">
                Pengantar acara
              </p>
              <h3 className="mt-2 text-xl wrap-break-word">
                {draft.text.eventTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed whitespace-pre-line wrap-break-word text-(--accent)">
                {draft.text.eventDescription}
              </p>
            </div>
          )}
          <div className="rounded-2xl border border-(--accent)/20 bg-white/40 p-5">
            <p className="text-xs tracking-wide text-(--accent) uppercase">
              Penutup
            </p>
            <p className="mt-3 text-lg leading-relaxed whitespace-pre-line wrap-break-word">
              {draft.text.closing}
            </p>
            <p className="mt-4 text-sm font-semibold text-(--accent)">
              {couple}
            </p>
          </div>
        </div>
      )}

      {section === "gallery" && (
        <div className="relative mx-auto mt-7 grid max-w-2xl grid-cols-2 gap-3">
          {onSection && (
            <button
              type="button"
              onClick={() => onSection("gallery")}
              aria-label="Edit galeri"
              className="absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:ring-2 focus-visible:ring-brand-primary"
            />
          )}
          {draft.gallery.enabled && draft.gallery.photos.length ? (
            draft.gallery.photos.map((photo, index) => (
              <img
                key={photo.id}
                src={photo.src}
                alt={photo.name}
                className={cn(
                  "aspect-square w-full rounded-xl object-cover",
                  (index === 0 || index === 3) && "col-span-2 aspect-[1.65]",
                )}
              />
            ))
          ) : (
            <p className="col-span-2 rounded-xl border border-dashed border-(--accent)/40 p-6 text-sm text-(--accent)">
              {draft.gallery.enabled
                ? "Belum ada foto di galeri."
                : "Galeri disembunyikan."}
            </p>
          )}
        </div>
      )}
    </article>
  );
}
