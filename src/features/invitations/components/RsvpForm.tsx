"use client";

import { type FormEvent, useId, useState } from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/src/components/ui/button";
import { TextField } from "@/src/components/ui/text-field";
import type { Rsvp } from "../types";
import {
  RSVP_MAX_GUESTS,
  RSVP_MAX_MESSAGE,
  RSVP_MAX_NAME,
  validateRsvp,
} from "../validation";

const control =
  "w-full rounded-md border border-yellow-900/30 bg-white px-3 py-2 text-stone-900";

export function RsvpForm({
  defaultName = "",
  onSubmit,
  className,
}: {
  defaultName?: string;
  className?: string;
  onSubmit: (rsvp: Rsvp) => void;
}) {
  const id = useId();
  const [attendance, setAttendance] = useState("");
  const [feedback, setFeedback] = useState<{
    error: boolean;
    text: string;
  } | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const result = validateRsvp(new FormData(form));
    if (!result.ok) {
      setFeedback({ error: true, text: result.error });
      return;
    }
    onSubmit(result.value);
    form.reset();
    setAttendance("");
    setFeedback({
      error: false,
      text: "Konfirmasi ditambahkan pada pratinjau ini.",
    });
  }

  return (
    <form onSubmit={submit} className={cn("grid gap-4 text-left", className)}>
      <TextField
        label="Nama"
        name="name"
        placeholder="Masukkan nama anda"
        defaultValue={defaultName}
        required
        maxLength={RSVP_MAX_NAME}
        className="border-yellow-900/30 bg-white text-stone-900"
      />
      <div className="grid gap-2">
        <label htmlFor={`${id}-message`} className="text-sm font-medium">
          Ucapan
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={3}
          maxLength={RSVP_MAX_MESSAGE}
          className={control}
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor={`${id}-attendance`} className="text-sm font-medium">
          Kehadiran
        </label>
        <select
          id={`${id}-attendance`}
          name="attendance"
          value={attendance}
          onChange={(event) => setAttendance(event.target.value)}
          required
          className={control}
        >
          <option value="">Pilih kehadiran</option>
          <option value="attending">Saya Hadir</option>
          <option value="not-attending">Saya Tidak Hadir</option>
        </select>
      </div>
      {attendance === "attending" && (
        <div className="grid gap-2">
          <label htmlFor={`${id}-count`} className="text-sm font-medium">
            Jumlah tamu
          </label>
          <select id={`${id}-count`} name="guestCount" className={control}>
            {Array.from(
              { length: RSVP_MAX_GUESTS },
              (_, index) => index + 1,
            ).map((count) => (
              <option key={count} value={count}>
                {count}
              </option>
            ))}
          </select>
        </div>
      )}
      <Button
        type="submit"
        className="w-fit rounded-full bg-yellow-900 px-6 text-white hover:bg-yellow-800"
      >
        Kirim konfirmasi
      </Button>
      {feedback && (
        <p role={feedback.error ? "alert" : "status"} className="text-sm">
          {feedback.text}
        </p>
      )}
    </form>
  );
}
