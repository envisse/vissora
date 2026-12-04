import { isInvitationAudio } from "@/src/features/invitations/audio";
import type { TemplateFormSchema } from "@/src/templates/types";

import { demo, type LirihData } from "./demo";
import { isScene } from "./scenes";

export const formSchema = {
  groups: [
    {
      id: "couple",
      label: "Mempelai",
      fields: [
        {
          path: "groom.name",
          label: "Nama panggilan mempelai pria",
          type: "text",
          required: true,
          defaultValue: demo.groom.name,
        },
        {
          path: "bride.name",
          label: "Nama panggilan mempelai wanita",
          type: "text",
          required: true,
          defaultValue: demo.bride.name,
        },
      ],
    },
    {
      id: "text",
      label: "Teks",
      fields: [
        {
          path: "closing.message",
          label: "Teks penutup",
          type: "textarea",
          required: true,
          defaultValue: demo.closing.message,
        },
      ],
    },
  ],
} satisfies TemplateFormSchema;

function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function text(value: unknown): value is string {
  return typeof value === "string" && Boolean(value.trim());
}

function texts(
  value: unknown,
  ...keys: string[]
): value is Record<string, unknown> {
  return record(value) && keys.every((key) => text(value[key]));
}

function asset(value: unknown): value is string {
  return text(value) && /^\/(?![/\\])[^\\\s"<>]+$/.test(value);
}

function visual(value: unknown) {
  return text(value) && (isScene(value) || asset(value));
}

function https(value: unknown) {
  if (!text(value)) return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function time(value: unknown) {
  return text(value) && Number.isFinite(Date.parse(value));
}

function list(value: unknown, check: (item: unknown) => boolean) {
  return Array.isArray(value) && value.length > 0 && value.every(check);
}

function person(value: unknown) {
  return (
    texts(value, "name", "fullName", "childOrder") &&
    visual(value.visual) &&
    Array.isArray(value.parents) &&
    value.parents.length === 2 &&
    value.parents.every(text) &&
    (value.instagram === undefined || text(value.instagram))
  );
}

function isLirihData(value: unknown): value is LirihData {
  return (
    texts(value, "date", "timeZone", "zoneLabel", "city") &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.date as string) &&
    time(value.date) &&
    person(value.groom) &&
    person(value.bride) &&
    visual(value.opening) &&
    visual(value.countdown) &&
    list(value.hero, visual) &&
    list(value.gallery, visual) &&
    texts(value.quote, "arabic", "translation", "source") &&
    list(
      value.story,
      (item) =>
        texts(item, "year", "title", "description") && visual(item.visual),
    ) &&
    list(
      value.events,
      (item) =>
        texts(item, "title") && time(item.startsAt) && time(item.endsAt),
    ) &&
    texts(value.venue, "name", "address") &&
    https(value.venue.mapsUrl) &&
    visual(value.venue.visual) &&
    record(value.rsvp) &&
    visual(value.rsvp.visual) &&
    Array.isArray(value.rsvp.wishes) &&
    value.rsvp.wishes.every(
      (item: unknown) =>
        texts(item, "name", "message") &&
        (item.attendance === "Hadir" || item.attendance === "Tidak Hadir"),
    ) &&
    record(value.gifts) &&
    visual(value.gifts.visual) &&
    Array.isArray(value.gifts.accounts) &&
    value.gifts.accounts.every((item: unknown) =>
      texts(item, "bank", "number", "owner"),
    ) &&
    record(value.film) &&
    visual(value.film.visual) &&
    (value.film.src === undefined || asset(value.film.src)) &&
    (value.film.poster === undefined || asset(value.film.poster)) &&
    texts(value.closing, "message", "salam") &&
    visual(value.closing.visual) &&
    (value.audio === undefined || isInvitationAudio(value.audio))
  );
}

export const schema = {
  parse(value: unknown): LirihData {
    if (!isLirihData(value))
      throw new TypeError("Data undangan tidak sesuai skema Lirih.");
    return value;
  },
};
