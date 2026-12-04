"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";

import type { Attendance, LirihData, LirihWish } from "../demo";
import { VisualLayer } from "../Visual";

const storageKey = "vissora:lirih:wishes:v1";

function isWish(value: unknown): value is LirihWish {
  if (!value || typeof value !== "object") return false;
  const { name, attendance, message } = value as Record<string, unknown>;
  return (
    typeof name === "string" &&
    typeof message === "string" &&
    (attendance === "Hadir" || attendance === "Tidak Hadir")
  );
}

export function RsvpSection({
  rsvp,
  guestName,
}: {
  rsvp: LirihData["rsvp"];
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
        message: String(form.get("ucapan") ?? "").trim() || "—",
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
    setAttendance("Hadir");
    setNote("Terima kasih, konfirmasi Anda sudah kami terima.");
  }

  return (
    <section
      className="sec dim tall"
      id="rsvp"
      aria-labelledby="lirih-rsvp-title"
    >
      <div className="bg">
        <VisualLayer visual={rsvp.visual} uid="lirih-rsvp" />
      </div>
      <div className="in">
        <p className="kicker rv">Konfirmasi Kehadiran</p>
        <h2 className="h2 rv" id="lirih-rsvp-title">
          RSVP &amp; Ucapan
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
          <div className="seg" role="radiogroup" aria-label="Kehadiran">
            {(["Hadir", "Tidak Hadir"] as const).map((value, index) => (
              <label key={value}>
                <input
                  type="radio"
                  name="hadir"
                  value={value}
                  checked={attendance === value}
                  onChange={() => setAttendance(value)}
                />
                <span>{index ? "Tidak hadir" : "Hadir"}</span>
              </label>
            ))}
          </div>
          <select
            className="f"
            name="jumlah"
            aria-label="Jumlah tamu"
            disabled={attendance !== "Hadir"}
          >
            <option value="1">1 orang</option>
            <option value="2">2 orang</option>
            <option value="3">3 orang</option>
          </select>
          <textarea
            className="f"
            name="ucapan"
            placeholder="Tulis doa & ucapan"
            aria-label="Doa dan ucapan"
            maxLength={500}
          />
          <button className="btn solid" type="submit">
            Kirim
          </button>
          <p className="note" role="status">
            {note}
          </p>
        </form>
        <ul className="wishes rv" aria-label="Doa dan ucapan tamu">
          {wishes.map((wish, index) => (
            <li key={`${wish.name}-${index}`}>
              <b>{wish.name}</b>
              <em>{wish.attendance}</em>
              <br />
              {wish.message}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
