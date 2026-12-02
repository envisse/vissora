"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { isAttendance } from "@/src/features/invitations/validation";
import type { SakuraData } from "../demo";

type Wish = SakuraData["wishes"][number];
const storageKey = "vissora-under-the-sakura-rsvp";
const labels: Record<Wish["attendance"], string> = {
  attending: "Akan hadir",
  "not-attending": "Berhalangan hadir",
};

function readWishes(): Wish[] {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    if (!Array.isArray(data)) return [];
    return data.flatMap((row) => {
      if (typeof row?.name !== "string" || typeof row.message !== "string")
        return [];
      const attendance =
        row.attendance === "hadir"
          ? "attending"
          : row.attendance === "tidak"
            ? "not-attending"
            : row.attendance;
      return isAttendance(attendance)
        ? [{ name: row.name, message: row.message, attendance }]
        : [];
    });
  } catch {
    return [];
  }
}

export function RsvpSection({
  wishes,
  guestName,
  deadline,
}: {
  wishes: SakuraData["wishes"];
  guestName?: string;
  deadline: string;
}) {
  const [responses, setResponses] = useState<Wish[]>([]);
  const [status, setStatus] = useState("");
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setResponses(readWishes()));
    return () => cancelAnimationFrame(frame);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const attendance = form.get("attendance");
    const message = String(form.get("message") ?? "").trim();
    if (!name || !isAttendance(attendance)) {
      setStatus("Isi nama tamu dan pilih kehadiran.");
      return;
    }
    const normalized = name.toLocaleLowerCase("id-ID");
    const updated = [
      { name, attendance, message },
      ...responses.filter(
        (row) => row.name.toLocaleLowerCase("id-ID") !== normalized,
      ),
    ];
    setResponses(updated);
    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
      setStatus("Terima kasih, RSVP Anda sudah tersimpan.");
    } catch {
      setStatus("RSVP tampil untuk sesi ini.");
    }
    list.current?.scrollTo({ top: 0 });
  }

  return (
    <section className="rsvp section" id="rsvp" aria-labelledby="rsvp-title">
      <div className="wrap" data-reveal="">
        <h2 id="rsvp-title">
          Konfirmasi <i>kehadiran</i>
        </h2>
        <p className="lead">Mohon beri kabar sebelum {deadline}.</p>
        <p className="note" id="rsvp-note">
          RSVP demo tersimpan di browser ini.
        </p>
        <form id="rsvp-form" aria-describedby="rsvp-note" onSubmit={submit}>
          <div>
            <label htmlFor="sakura-guest">Nama tamu</label>
            <input
              id="sakura-guest"
              name="name"
              required
              maxLength={100}
              autoComplete="name"
              defaultValue={guestName}
            />
          </div>
          <div>
            <label htmlFor="sakura-attendance">Kehadiran</label>
            <select
              id="sakura-attendance"
              name="attendance"
              required
              defaultValue=""
            >
              <option value="">Pilih kehadiran</option>
              <option value="attending">Akan hadir</option>
              <option value="not-attending">Berhalangan hadir</option>
            </select>
          </div>
          <div className="wide">
            <label htmlFor="sakura-message">
              Ucapan <span>(opsional)</span>
            </label>
            <textarea
              id="sakura-message"
              name="message"
              rows={2}
              maxLength={400}
            />
          </div>
          <button className="button primary" type="submit">
            Simpan RSVP
          </button>
          <p id="rsvp-status" className="status wide" role="status">
            {status}
          </p>
        </form>
        <h3 id="wishes-title">Ucapan &amp; kehadiran</h3>
        <ul id="wishes" aria-labelledby="wishes-title" tabIndex={0} ref={list}>
          {[...responses, ...wishes].map(
            ({ name, attendance, message }, index) => (
              <li
                key={`${name}-${index < responses.length ? "saved" : "sample"}`}
              >
                <strong>{name}</strong>
                <span>
                  {labels[attendance]}
                  {index >= responses.length && " · Contoh"}
                </span>
                <p>{message || "Tanpa ucapan"}</p>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
