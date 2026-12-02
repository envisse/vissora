import { isInvitationAudio } from "@/src/features/invitations/audio";
import { isAttendance } from "@/src/features/invitations/validation";
import type { TemplateFormSchema } from "@/src/templates/types";

import { isGapuraTone } from "./config";
import { demo, type GapuraData } from "./demo";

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
          path: "quote",
          label: "Kutipan undangan",
          type: "textarea",
          required: true,
          defaultValue: demo.quote,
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
  ...names: string[]
): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value))
    return false;
  const record = value as Record<string, unknown>;
  return names.every((name) => text(record[name]));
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
  return (
    fields(value) &&
    asset(value.src) &&
    typeof value.alt === "string" &&
    [value.width, value.height].every(
      (size) =>
        typeof size === "number" && Number.isSafeInteger(size) && size > 0,
    ) &&
    (value.full === undefined || asset(value.full))
  );
}

function person(value: unknown) {
  return fields(value, "name", "fullName", "family") && photo(value.photo);
}

function isGapura(value: unknown): value is GapuraData {
  return (
    fields(value, "quote", "closing", "city", "region") &&
    isGapuraTone(value.tone) &&
    fields(value.cover) &&
    photo(value.cover) &&
    asset(value.cover.mobile) &&
    asset(value.cover.desktop) &&
    photo(value.closingPhoto) &&
    text(value.date) &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.date) &&
    Number.isFinite(Date.parse(value.date)) &&
    person(value.bride) &&
    person(value.groom) &&
    Array.isArray(value.events) &&
    value.events.length > 0 &&
    value.events.every(
      (item: unknown) =>
        fields(item, "title", "venue", "address") &&
        text(item.startsAt) &&
        Number.isFinite(Date.parse(item.startsAt)) &&
        https(item.mapsUrl) &&
        photo(item.photo),
    ) &&
    Array.isArray(value.gallery) &&
    value.gallery.length > 0 &&
    value.gallery.every(photo) &&
    fields(value.video) &&
    asset(value.video.src) &&
    photo(value.video.poster) &&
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
  parse(value: unknown): GapuraData {
    if (!isGapura(value))
      throw new TypeError("Data undangan tidak sesuai skema Gapura Senja.");
    return value;
  },
};
