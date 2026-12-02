import { isInvitationAudio } from "@/src/features/invitations/audio";
import type { TemplateFormSchema } from "@/src/templates/types";

import { coverStyles, palettes } from "./config";
import { demo, type IvoryLetterData } from "./demo";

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
          path: "cover",
          label: "Model sampul",
          type: "select",
          options: coverStyles.map(({ value }) => value),
          defaultValue: demo.cover,
        },
      ],
    },
  ],
} satisfies TemplateFormSchema;

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function text(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function fields(value: unknown, names: string[]) {
  return record(value) && names.every((name) => text(value[name]));
}

function isIvoryLetter(value: unknown): value is IvoryLetterData {
  if (!record(value)) return false;

  return (
    fields(value.bride, ["name", "surname", "family", "caption"]) &&
    fields(value.groom, ["name", "surname", "family", "caption"]) &&
    text(value.date) &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.date) &&
    Number.isFinite(Date.parse(value.date)) &&
    text(value.city) &&
    text(value.quote) &&
    text(value.video) &&
    (value.audio === undefined || isInvitationAudio(value.audio)) &&
    palettes.some(({ value: palette }) => value.palette === palette) &&
    coverStyles.some(({ value: cover }) => value.cover === cover) &&
    fields(value.photos, ["floral", "couple", "portrait", "story", "poster"]) &&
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
    value.gallery.every((photo: unknown) =>
      fields(photo, ["src", "alt", "caption"]),
    ) &&
    fields(value.wish, ["name", "message"])
  );
}

export const schema = {
  parse(value: unknown): IvoryLetterData {
    if (!isIvoryLetter(value))
      throw new TypeError("Data undangan tidak sesuai skema Ivory Letter.");
    return value;
  },
};
