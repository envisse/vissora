export type AudioClip = {
  src: string;
  startAt?: number;
  endAt?: number;
};

export type InvitationAudio =
  | ({ enabled: true } & AudioClip)
  | ({ enabled: false } & Partial<AudioClip>);

export const demoInvitationAudio = {
  enabled: true,
  src: "/templates/serene-vows/backsound.mp3",
} satisfies InvitationAudio;

export function isInvitationAudio(value: unknown): value is InvitationAudio {
  if (typeof value !== "object" || value === null || Array.isArray(value))
    return false;

  const { enabled, src, startAt, endAt } = value as Record<string, unknown>;
  if (typeof enabled !== "boolean") return false;
  if (src === undefined) {
    return !enabled && startAt === undefined && endAt === undefined;
  }
  if (typeof src !== "string") return false;

  const isRelative = /^\/(?![\/\\])[^\\\s]+$/.test(src);
  if (!isRelative) {
    try {
      if (new URL(src).protocol !== "https:") return false;
    } catch {
      return false;
    }
  }

  const start = startAt === undefined ? 0 : startAt;
  return (
    typeof start === "number" &&
    Number.isFinite(start) &&
    start >= 0 &&
    (endAt === undefined ||
      (typeof endAt === "number" && Number.isFinite(endAt) && endAt > start))
  );
}

export function getInvitationAudio(
  audio?: InvitationAudio,
  legacySource?: string,
): AudioClip | undefined {
  if (audio) return audio.enabled ? audio : undefined;
  return legacySource ? { src: legacySource } : undefined;
}
