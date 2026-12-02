import { isInvitationAudio } from "@/src/features/invitations/audio";
import type { InvitationData } from "@/src/features/invitations/types";
import { isAttendance } from "@/src/features/invitations/validation";
import type { TemplateFormSchema } from "@/src/templates/types";

import { demo } from "./demo";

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
      id: "text",
      label: "Teks",
      fields: [
        {
          path: "quote.text",
          label: "Kutipan undangan",
          type: "textarea",
          defaultValue: demo.quote.text,
          required: true,
        },
      ],
    },
  ],
} satisfies TemplateFormSchema;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isText(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isHttps(value: unknown): value is string {
  if (!isText(value)) return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function isAsset(value: unknown): value is string {
  return (
    isText(value) && (/^\/(?![\/\\])[^\\\s]+$/.test(value) || isHttps(value))
  );
}

function isDate(value: unknown): value is string {
  return (
    isText(value) &&
    Number.isFinite(Date.parse(value)) &&
    /(?:Z|[+-]\d{2}:\d{2})$/.test(value)
  );
}

function isPerson(value: unknown) {
  return (
    isRecord(value) &&
    isText(value.name) &&
    isText(value.fullName) &&
    isText(value.family) &&
    isAsset(value.photo) &&
    (value.profileUrl === undefined || isHttps(value.profileUrl))
  );
}

function isBackdrop(value: unknown) {
  return isRecord(value) && isAsset(value.portrait) && isAsset(value.landscape);
}

function isEvent(value: unknown) {
  return (
    isRecord(value) &&
    isText(value.title) &&
    isDate(value.startsAt) &&
    isDate(value.endsAt) &&
    Date.parse(value.endsAt) > Date.parse(value.startsAt) &&
    isText(value.venue) &&
    isText(value.address) &&
    (value.mapsUrl === undefined || isHttps(value.mapsUrl))
  );
}

function isInvitation(value: unknown): value is InvitationData {
  return (
    isRecord(value) &&
    isPerson(value.bride) &&
    isPerson(value.groom) &&
    isBackdrop(value.cover) &&
    isBackdrop(value.closing) &&
    isAsset(value.decoration) &&
    (value.audio === undefined || isInvitationAudio(value.audio)) &&
    (value.music === undefined || isAsset(value.music)) &&
    isRecord(value.quote) &&
    isText(value.quote.text) &&
    isText(value.quote.attribution) &&
    Array.isArray(value.events) &&
    value.events.length > 0 &&
    value.events.every(isEvent) &&
    isRecord(value.hosts) &&
    Array.isArray(value.hosts.bride) &&
    value.hosts.bride.every(isText) &&
    Array.isArray(value.hosts.groom) &&
    value.hosts.groom.every(isText) &&
    Array.isArray(value.gallery) &&
    value.gallery.every(
      (photo: unknown) =>
        isRecord(photo) && isAsset(photo.src) && isText(photo.alt),
    ) &&
    Array.isArray(value.wishes) &&
    value.wishes.every(
      (wish: unknown) =>
        isRecord(wish) &&
        isText(wish.id) &&
        isText(wish.name) &&
        isText(wish.message) &&
        isAttendance(wish.attendance),
    )
  );
}

export const schema = {
  parse(input: unknown): InvitationData {
    if (!isInvitation(input)) {
      throw new TypeError("Data undangan tidak sesuai skema Serene Vows.");
    }
    return input;
  },
};
