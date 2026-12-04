import { isInvitationAudio } from "@/src/features/invitations/audio";
import type { TemplateFormSchema } from "@/src/templates/types";

import { galleryLimit } from "./config";
import { type CakrawalaData, demo } from "./demo";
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

function optionalAsset(value: unknown) {
  return value === undefined || asset(value);
}

function color(value: unknown) {
  return value === undefined || (text(value) && /^#[0-9a-f]{3,8}$/i.test(value));
}

function visual(value: unknown): value is Record<string, unknown> {
  return (
    record(value) &&
    text(value.scene) &&
    isScene(value.scene) &&
    optionalAsset(value.photo) &&
    optionalAsset(value.photoWide)
  );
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

function isCakrawalaData(value: unknown): value is CakrawalaData {
  return (
    texts(value, "timeZone", "zoneLabel") &&
    person(value.groom) &&
    person(value.bride) &&
    visual(value.opening) &&
    list(value.hero, visual) &&
    texts(value.quote, "arabic", "translation", "source") &&
    list(
      value.story,
      (item) =>
        texts(item, "year", "title", "description") && visual(item.visual),
    ) &&
    record(value.countdown) &&
    visual(value.countdown.visual) &&
    optionalAsset(value.countdown.video) &&
    list(
      value.events,
      (item) =>
        texts(item, "title") && time(item.startsAt) && time(item.endsAt),
    ) &&
    texts(value.venue, "name", "address") &&
    https(value.venue.mapsUrl) &&
    visual(value.venue.visual) &&
    texts(value.rsvp, "deadline") &&
    visual(value.rsvp.visual) &&
    Array.isArray(value.rsvp.wishes) &&
    value.rsvp.wishes.every((item: unknown) =>
      texts(item, "name", "message"),
    ) &&
    record(value.gifts) &&
    visual(value.gifts.visual) &&
    Array.isArray(value.gifts.accounts) &&
    value.gifts.accounts.every(
      (item: unknown) =>
        texts(item, "bank", "number", "owner") &&
        color(item.color) &&
        color(item.dot),
    ) &&
    list(value.gallery, (item) => visual(item) && optionalAsset(item.thumb)) &&
    (value.gallery as unknown[]).length <= galleryLimit &&
    texts(value.closing, "message") &&
    visual(value.closing.visual) &&
    (value.audio === undefined || isInvitationAudio(value.audio))
  );
}

export const schema = {
  parse(value: unknown): CakrawalaData {
    if (!isCakrawalaData(value))
      throw new TypeError("Data undangan tidak sesuai skema Cakrawala.");
    return value;
  },
};
