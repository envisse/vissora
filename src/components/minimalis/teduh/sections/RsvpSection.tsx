"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";

import type { Attendance, TeduhData, TeduhWish } from "../demo";
import { VisualLayer } from "../Visual";

const storageKey = "vissora:teduh:wishes:v1";
const options: Attendance[] = ["Hadir", "Tidak hadir"];

function isWish(value: unknown): value is TeduhWish {
  if (!value || typeof value !== "object") return false;
  const { name, attendance, message } = value as Record<string, unknown>;
  return (
    typeof name === "string" &&
    typeof message === "string" &&
    options.includes(attendance as Attendance)
  );
}

export function RsvpSection({
  rsvp,
  guestName,
}: {
  rsvp: TeduhData["rsvp"];
  guestName?: string;
}) {
  const nameField = useRef<HTMLInputElement>(null);
  const [wishes, setWishes] = useState(rsvp.wishes);
  const [attendance, setAttendance] = useState<Attendance>("Hadir");
  const [note, setNote] = useState("");

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const stored: unknown = JSON.parse(
          localStorage.getItem(storageKey) || "null",
        );
        if (Array.isArray(stored) && stored.length)
          setWishes(stored.filter(isWish));
      } catch {
        // Ucapan contoh tetap tampil bila penyimpanan tidak tersedia.
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("nama") ?? "").trim();
    if (!name) {
      setNote("Mohon isi nama Anda.");
      nameField.current?.focus();
      return;
    }
    const next = [
      {
        name,
        attendance,
        message: String(form.get("ucapan") ?? "").trim() || "Turut berbahagia.",
      },
      ...wishes,
    ].slice(0, 50);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Tetap tampil selama halaman terbuka.
    }
    setWishes(next);
    event.currentTarget.reset();
    setNote("Terima kasih, konfirmasi Anda sudah kami catat.");
  }

  return (
    <section
      className="sec dim tall"
      id="rsvp"
      aria-labelledby="teduh-rsvp-title"
    >
      <VisualLayer visual={rsvp.visual} uid="teduh-rsvp" className="bg" />
      <div className="in">
        <h2 className="h2 rv" id="teduh-rsvp-title">
          Konfirmasi Kehadiran
        </h2>
        <form className="rv" noValidate onSubmit={submit}>
          <input
            ref={nameField}
            className="f"
            name="nama"
            placeholder="Nama Anda"
            aria-label="Nama Anda"
            autoComplete="name"
            maxLength={80}
            defaultValue={guestName}
            required
          />
          <div className="pick" role="group" aria-label="Kehadiran">
            {options.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={attendance === option}
                onClick={() => setAttendance(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <textarea
            className="f"
            name="ucapan"
            placeholder="Doa & ucapan untuk kami"
            aria-label="Doa dan ucapan"
            maxLength={500}
          />
          <button className="btn" type="submit">
            Kirim konfirmasi
          </button>
          <p className="note" role="status">
            {note}
          </p>
        </form>
        <ul className="wishes rv" aria-label="Doa dan ucapan tamu">
          {wishes.slice(0, 20).map((wish, index) => (
            <li key={`${wish.name}-${index}`}>
              <b>{wish.name}</b> <em>· {wish.attendance}</em>
              <br />
              {wish.message}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
