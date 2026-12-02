import { isInvitationAudio } from "@/src/features/invitations/audio";
import type { TemplateFormSchema } from "@/src/templates/types";

import { demo, type JedaData } from "./demo";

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
          path: "closingMessage",
          label: "Teks penutup",
          type: "textarea",
          required: true,
          defaultValue: demo.closingMessage,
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

function asset(value: unknown) {
  return text(value) && /^\/(?![/\\])[^\\\s"<>]+$/.test(value);
}

function photo(value: unknown): value is Record<string, unknown> {
  return (
    record(value) &&
    asset(value.src) &&
    typeof value.alt === "string" &&
    [value.width, value.height].every(
      (size) =>
        typeof size === "number" && Number.isSafeInteger(size) && size > 0,
    )
  );
}

function person(value: unknown) {
  return (
    texts(value, "name", "fullName") &&
    photo(value.photo) &&
    Array.isArray(value.family) &&
    value.family.length === 2 &&
    value.family.every(text)
  );
}

function video(value: unknown) {
  return record(value) && asset(value.src) && asset(value.poster);
}

function https(value: unknown) {
  if (!text(value)) return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function pictures(value: unknown, key: "wide" | "full") {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every((item: unknown) => photo(item) && asset(item[key]))
  );
}

function isJedaData(value: unknown): value is JedaData {
  return (
    texts(value, "date", "city", "closingMessage", "rsvpBy") &&
    typeof value.date === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.date) &&
    Number.isFinite(Date.parse(value.date)) &&
    person(value.bride) &&
    person(value.groom) &&
    video(value.intro) &&
    video(value.countdown) &&
    video(value.film) &&
    pictures(value.hero, "wide") &&
    pictures(value.gallery, "full") &&
    photo(value.closing) &&
    asset(value.closing.wide) &&
    photo(value.storyPhoto) &&
    texts(value.quote, "text", "source") &&
    Array.isArray(value.story) &&
    value.story.every((item: unknown) =>
      texts(item, "year", "title", "description"),
    ) &&
    Array.isArray(value.events) &&
    value.events.length > 0 &&
    value.events.every(
      (item: unknown) =>
        texts(item, "title") &&
        text(item.startsAt) &&
        Number.isFinite(Date.parse(item.startsAt)) &&
        photo(item.photo),
    ) &&
    texts(value.venue, "name", "address") &&
    https(value.venue.href) &&
    https(value.venue.embed) &&
    Array.isArray(value.gifts) &&
    value.gifts.every(
      (item: unknown) =>
        texts(item, "bank", "number") &&
        (item.owner === "bride" || item.owner === "groom"),
    ) &&
    (value.audio === undefined || isInvitationAudio(value.audio))
  );
}

export const schema = {
  parse(value: unknown): JedaData {
    if (!isJedaData(value))
      throw new TypeError("Data undangan tidak sesuai skema Jeda di Kota.");
    return value;
  },
};
