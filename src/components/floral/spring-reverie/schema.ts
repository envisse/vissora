import { isInvitationAudio } from "@/src/features/invitations/audio";
import { isAttendance } from "@/src/features/invitations/validation";
import type { TemplateFormSchema } from "@/src/templates/types";

import { isSpringTheme } from "./config";
import { demo, type SpringData } from "./demo";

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
      id: "text",
      label: "Teks",
      fields: [
        {
          path: "quote",
          label: "Kutipan undangan",
          type: "textarea",
          defaultValue: demo.quote,
          required: true,
        },
      ],
    },
  ],
} satisfies TemplateFormSchema;

function text(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function fields(
  value: unknown,
  ...keys: string[]
): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value))
    return false;
  const record = value as Record<string, unknown>;
  return keys.every((key) => text(record[key]));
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
  return (
    text(value) && (/^\/(?![/\\])[^\\\s"<>]+$/.test(value) || https(value))
  );
}

function photo(value: unknown) {
  return fields(value, "alt") && asset(value.src);
}

function background(value: unknown) {
  return fields(value) && asset(value.src) && asset(value.mobile);
}

function event(value: unknown) {
  return (
    fields(value, "title", "venue", "address") &&
    text(value.startsAt) &&
    Number.isFinite(Date.parse(value.startsAt)) &&
    https(value.mapsUrl)
  );
}

function isSpringData(value: unknown): value is SpringData {
  return (
    fields(value, "city", "quote", "rsvpDeadline") &&
    isSpringTheme(value.theme) &&
    text(value.date) &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.date) &&
    Number.isFinite(Date.parse(value.date)) &&
    fields(value.groom, "name", "fullName", "family") &&
    fields(value.bride, "name", "fullName", "family") &&
    photo(value.cover) &&
    background(value.cover) &&
    asset(value.field) &&
    photo(value.quotePhoto) &&
    photo(value.couplePhoto) &&
    photo(value.storyPhoto) &&
    background(value.countdownPhoto) &&
    background(value.closingPhoto) &&
    event(value.ceremony) &&
    event(value.reception) &&
    fields(value.video) &&
    asset(value.video.src) &&
    asset(value.video.poster) &&
    Array.isArray(value.gallery) &&
    value.gallery.length > 0 &&
    value.gallery.every(
      (item: unknown) => fields(item, "caption") && photo(item),
    ) &&
    Array.isArray(value.story) &&
    value.story.every((item: unknown) =>
      fields(item, "year", "title", "description"),
    ) &&
    Array.isArray(value.gifts) &&
    value.gifts.every((item: unknown) =>
      fields(item, "provider", "owner", "number"),
    ) &&
    Array.isArray(value.wishes) &&
    value.wishes.every(
      (item: unknown) =>
        fields(item, "name") &&
        isAttendance(item.attendance) &&
        typeof item.message === "string",
    ) &&
    (value.audio === undefined || isInvitationAudio(value.audio))
  );
}

export const schema = {
  parse(value: unknown): SpringData {
    if (!isSpringData(value))
      throw new TypeError("Data undangan tidak sesuai skema Spring Reverie.");
    return value;
  },
};
