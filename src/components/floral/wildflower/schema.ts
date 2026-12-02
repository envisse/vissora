import { isInvitationAudio } from "@/src/features/invitations/audio";
import { isAttendance } from "@/src/features/invitations/validation";
import type { TemplateFormSchema } from "@/src/templates/types";

import { demo, type WildflowerData } from "./demo";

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

function object(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function fields(
  value: unknown,
  names: string[],
): value is Record<string, unknown> {
  return object(value) && names.every((name) => text(value[name]));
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

function dimension(value: unknown) {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}

function photo(value: unknown) {
  return (
    fields(value, ["alt"]) &&
    asset(value.src) &&
    dimension(value.width) &&
    dimension(value.height)
  );
}

function person(value: unknown) {
  return (
    fields(value, ["name", "fullName", "father", "mother"]) &&
    photo(value.photo)
  );
}

function event(value: unknown) {
  if (!fields(value, ["title", "venue", "address"]) || !text(value.startsAt))
    return false;
  const start = Date.parse(value.startsAt);
  return (
    Number.isFinite(start) &&
    https(value.mapsUrl) &&
    (value.endsAt === undefined ||
      (text(value.endsAt) && Date.parse(value.endsAt) > start))
  );
}

function isWildflower(value: unknown): value is WildflowerData {
  return (
    fields(value, ["quote", "city", "rsvpDeadline"]) &&
    person(value.groom) &&
    person(value.bride) &&
    text(value.date) &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.date) &&
    Number.isFinite(Date.parse(value.date)) &&
    photo(value.cover) &&
    photo(value.closingPhoto) &&
    asset(value.decoration) &&
    asset(value.video) &&
    event(value.ceremony) &&
    event(value.reception) &&
    Array.isArray(value.gallery) &&
    value.gallery.length > 0 &&
    value.gallery.every(
      (item: unknown) => fields(item, ["caption"]) && photo(item),
    ) &&
    Array.isArray(value.wishes) &&
    value.wishes.every(
      (item: unknown) =>
        fields(item, ["name"]) &&
        isAttendance(item.attendance) &&
        typeof item.message === "string",
    ) &&
    Array.isArray(value.gifts) &&
    value.gifts.every((item: unknown) =>
      fields(item, ["provider", "owner", "number"]),
    ) &&
    Array.isArray(value.story) &&
    value.story.every((item: unknown) =>
      fields(item, ["year", "title", "description"]),
    ) &&
    (value.audio === undefined || isInvitationAudio(value.audio))
  );
}

export const schema = {
  parse(value: unknown): WildflowerData {
    if (!isWildflower(value))
      throw new TypeError("Data undangan tidak sesuai skema Wildflower.");
    return value;
  },
};
