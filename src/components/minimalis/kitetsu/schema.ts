import { isInvitationAudio } from "@/src/features/invitations/audio";
import type { TemplateFormSchema } from "@/src/templates/types";

import { palettes } from "./config";
import { demo, type KitetsuData } from "./demo";

export const formSchema = {
  groups: [
    {
      id: "couple",
      label: "Mempelai",
      fields: [
        {
          path: "bride.name",
          label: "Nama panggilan mempelai perempuan",
          type: "text",
          defaultValue: demo.bride.name,
          required: true,
        },
        {
          path: "groom.name",
          label: "Nama panggilan mempelai pria",
          type: "text",
          defaultValue: demo.groom.name,
          required: true,
        },
      ],
    },
    {
      id: "appearance",
      label: "Tampilan",
      fields: [
        {
          path: "palette",
          label: "Nuansa warna",
          type: "select",
          options: palettes.map(({ value }) => value),
          defaultValue: demo.palette,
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

function fields(value: unknown, names: string[]) {
  return record(value) && names.every((name) => text(value[name]));
}

function asset(value: unknown): value is string {
  return (
    text(value) &&
    (/^\/(?![\/\\])[^\\\s]+$/.test(value) || /^https:\/\//i.test(value))
  );
}

function isKitetsu(value: unknown): value is KitetsuData {
  if (!record(value)) return false;
  const { photos } = value;

  return (
    fields(value.bride, ["name", "surname", "family"]) &&
    fields(value.groom, ["name", "surname", "family"]) &&
    text(value.date) &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.date) &&
    Number.isFinite(Date.parse(value.date)) &&
    text(value.city) &&
    (value.audio === undefined || isInvitationAudio(value.audio)) &&
    palettes.some(({ value: palette }) => palette === value.palette) &&
    record(photos) &&
    ["cover", "portrait", "scenery", "story", "rsvp", "closing"].every((key) =>
      asset(photos[key]),
    ) &&
    Array.isArray(value.events) &&
    value.events.length > 0 &&
    value.events.every(
      (event: unknown) =>
        record(event) &&
        fields(event, ["title", "venue", "address"]) &&
        text(event.startsAt) &&
        text(event.endsAt) &&
        Date.parse(event.startsAt) < Date.parse(event.endsAt) &&
        (event.mapsUrl === undefined ||
          (text(event.mapsUrl) && /^https:\/\//i.test(event.mapsUrl))),
    ) &&
    Array.isArray(value.story) &&
    value.story.every((item: unknown) =>
      fields(item, ["date", "title", "description"]),
    ) &&
    Array.isArray(value.gallery) &&
    value.gallery.every(
      (photo: unknown) =>
        record(photo) &&
        fields(photo, ["alt", "label"]) &&
        asset(photo.src) &&
        (photo.layout === undefined ||
          ["feature", "vertical", "wide"].some(
            (layout) => layout === photo.layout,
          )) &&
        (photo.caption === undefined || text(photo.caption)),
    ) &&
    fields(value.wish, ["name", "message"])
  );
}

export const schema = {
  parse(value: unknown): KitetsuData {
    if (!isKitetsu(value))
      throw new TypeError("Data undangan tidak sesuai skema Kitetsu.");
    return value;
  },
};
