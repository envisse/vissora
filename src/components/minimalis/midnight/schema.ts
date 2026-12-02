import { isInvitationAudio } from "@/src/features/invitations/audio";
import { isAttendance } from "@/src/features/invitations/validation";
import type { TemplateFormSchema } from "@/src/templates/types";

import { tones } from "./config";
import { demo, type MidnightData } from "./demo";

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
      id: "event",
      label: "Acara",
      fields: [
        {
          path: "venue",
          label: "Nama tempat",
          type: "text",
          defaultValue: demo.venue,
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
  return (
    record(value) &&
    text(value.name) &&
    text(value.family) &&
    photo(value.photo)
  );
}

function event(value: unknown) {
  return (
    record(value) &&
    text(value.title) &&
    text(value.venue) &&
    text(value.address) &&
    text(value.startsAt) &&
    text(value.endsAt) &&
    Date.parse(value.startsAt) < Date.parse(value.endsAt) &&
    (value.mapsUrl === undefined || https(value.mapsUrl)) &&
    (value.note === undefined || text(value.note))
  );
}

function isMidnight(value: unknown): value is MidnightData {
  return (
    record(value) &&
    person(value.groom) &&
    person(value.bride) &&
    text(value.date) &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.date) &&
    Number.isFinite(Date.parse(value.date)) &&
    text(value.city) &&
    text(value.venue) &&
    tones.some(({ id }) => id === value.tone) &&
    photo(value.cover) &&
    photo(value.closing) &&
    photo(value.storyPhoto) &&
    event(value.ceremony) &&
    event(value.reception) &&
    asset(value.calendar) &&
    asset(value.video) &&
    text(value.rsvpDeadline) &&
    (value.audio === undefined || isInvitationAudio(value.audio)) &&
    Array.isArray(value.guestInfo) &&
    value.guestInfo.every(text) &&
    Array.isArray(value.story) &&
    value.story.every(
      (item: unknown) => record(item) && text(item.title) && text(item.text),
    ) &&
    Array.isArray(value.gallery) &&
    value.gallery.length > 0 &&
    value.gallery.every(
      (item: unknown) => record(item) && photo(item) && text(item.caption),
    ) &&
    Array.isArray(value.gifts) &&
    value.gifts.every(
      (item: unknown) =>
        record(item) &&
        text(item.bank) &&
        text(item.owner) &&
        text(item.number),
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
  parse(value: unknown): MidnightData {
    if (!isMidnight(value))
      throw new TypeError("Data undangan tidak sesuai skema Midnight.");
    return value;
  },
};
