import type { Rsvp } from "./types";

export const RSVP_MAX_GUESTS = 4;
export const RSVP_MAX_NAME = 80;
export const RSVP_MAX_MESSAGE = 360;

export function isAttendance(value: unknown): value is Rsvp["attendance"] {
  return value === "attending" || value === "not-attending";
}

export function validateRsvp(
  data: FormData,
): { ok: true; value: Rsvp } | { ok: false; error: string } {
  const name = data.get("name");
  const attendance = data.get("attendance");
  const message = data.get("message");

  if (
    typeof name !== "string" ||
    !name.trim() ||
    name.trim().length > RSVP_MAX_NAME
  ) {
    return { ok: false, error: "Isi nama dengan 1–80 karakter." };
  }
  if (!isAttendance(attendance)) {
    return { ok: false, error: "Pilih konfirmasi kehadiran." };
  }

  const guestCount =
    attendance === "attending" ? Number(data.get("guestCount")) : 0;

  if (
    attendance === "attending" &&
    (!Number.isInteger(guestCount) ||
      guestCount < 1 ||
      guestCount > RSVP_MAX_GUESTS)
  ) {
    return { ok: false, error: "Pilih jumlah tamu antara 1 dan 4." };
  }
  if (typeof message !== "string" || message.trim().length > RSVP_MAX_MESSAGE) {
    return { ok: false, error: "Ucapan maksimal 360 karakter." };
  }

  return {
    ok: true,
    value: {
      name: name.trim(),
      attendance,
      guestCount,
      message: message.trim(),
    },
  };
}
