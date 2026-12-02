import { isInvitationAudio } from "@/src/features/invitations/audio";
import { isAttendance } from "@/src/features/invitations/validation";
import type { TemplateFormSchema } from "@/src/templates/types";

import { tones } from "./config";
import { demo, type LarasKeratonData } from "./demo";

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
          defaultValue: demo.groom.name,
          required: true,
        },
        {
          path: "bride.name",
          label: "Nama panggilan mempelai wanita",
          type: "text",
          defaultValue: demo.bride.name,
          required: true,
        },
      ],
    },
    {
      id: "events",
      label: "Acara",
      fields: [
        {
          path: "city",
          label: "Kota pernikahan",
          type: "text",
          defaultValue: demo.city,
          required: true,
        },
      ],
    },
  ],
} satisfies TemplateFormSchema;

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function https(value: unknown) {
  if (!text(value)) return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function asset(value: unknown) {
  return text(value) && (/^\/(?![\/\\])[^\\\s]+$/.test(value) || https(value));
}

function photo(value: unknown) {
  return record(value) && asset(value.src) && text(value.alt);
}

function person(value: unknown) {
  return record(value) && text(value.name) && photo(value.photo);
}

function isLarasKeraton(value: unknown): value is LarasKeratonData {
  return (
    record(value) &&
    person(value.groom) &&
    person(value.bride) &&
    text(value.date) &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.date) &&
    Number.isFinite(Date.parse(value.date)) &&
    text(value.city) &&
    tones.some(({ id }) => id === value.tone) &&
    record(value.cover) &&
    asset(value.cover.portrait) &&
    asset(value.cover.landscape) &&
    asset(value.cover.corner) &&
    asset(value.eventBackdrop) &&
    photo(value.closing) &&
    record(value.video) &&
    asset(value.video.src) &&
    asset(value.video.poster) &&
    (value.audio === undefined || isInvitationAudio(value.audio)) &&
    Array.isArray(value.events) &&
    value.events.length > 0 &&
    value.events.every(
      (event: unknown) =>
        record(event) &&
        text(event.title) &&
        text(event.startsAt) &&
        Number.isFinite(Date.parse(event.startsAt)) &&
        text(event.venue) &&
        text(event.address) &&
        https(event.mapsUrl) &&
        (event.note === undefined || text(event.note)),
    ) &&
    Array.isArray(value.gallery) &&
    value.gallery.length > 0 &&
    value.gallery.every(
      (item: unknown) => record(item) && photo(item) && text(item.caption),
    ) &&
    Array.isArray(value.gifts) &&
    value.gifts.every(
      (item: unknown) =>
        record(item) && text(item.bank) && text(item.name) && text(item.number),
    ) &&
    Array.isArray(value.wishes) &&
    value.wishes.every(
      (item: unknown) =>
        record(item) &&
        text(item.name) &&
        isAttendance(item.attendance) &&
        typeof item.message === "string",
    )
  );
}

export const schema = {
  parse(value: unknown): LarasKeratonData {
    if (!isLarasKeraton(value))
      throw new TypeError("Data undangan tidak sesuai skema Laras Keraton.");
    return value;
  },
};
