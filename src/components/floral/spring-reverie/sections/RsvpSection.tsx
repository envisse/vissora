"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";

import { isAttendance } from "@/src/features/invitations/validation";

import type { SpringData } from "../demo";

type Wish = SpringData["wishes"][number];
const storageKey = "vissora-spring-reverie-rsvp";
const labels = {
  attending: "Akan hadir",
  "not-attending": "Berhalangan hadir",
};

function readWishes(): Wish[] {
  try {
    const stored: unknown = JSON.parse(
      localStorage.getItem(storageKey) ?? "[]",
    );
    if (!Array.isArray(stored)) return [];
    return stored.flatMap((row) => {
      if (typeof row?.name !== "string" || typeof row.message !== "string")
        return [];
      const attendance =
        row.attendance === "hadir"
          ? "attending"
          : row.attendance === "tidak"
            ? "not-attending"
            : row.attendance;
      return isAttendance(attendance)
        ? [{ name: row.name, attendance, message: row.message }]
        : [];
    });
  } catch {
    return [];
  }
}

export function RsvpSection({
  wishes,
  deadline,
  guestName,
}: {
  wishes: Wish[];
  deadline: string;
  guestName?: string;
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
    const message = String(form.get("message") ?? "").trim();
    const attendance = form.get("attendance");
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
      setStatus("RSVP ditampilkan untuk sesi ini.");
    }
    list.current?.scrollTo({ top: 0 });
  }

  return (
    <section className="rsvp section" id="rsvp" aria-labelledby="rsvp-title">
      <div className="wrap rsvp-layout">
        <div data-reveal="">
          <h2 id="rsvp-title">
            Konfirmasi <i>kehadiran</i>
          </h2>
          <p className="lead">Mohon beri kabar sebelum {deadline}.</p>
          <p className="note" id="rsvp-note">
            RSVP demo tersimpan di browser ini.
          </p>
          <form id="rsvp-form" aria-describedby="rsvp-note" onSubmit={submit}>
            <label>
              Nama tamu
              <input
                name="name"
                maxLength={100}
                autoComplete="name"
                required
                defaultValue={guestName}
              />
            </label>
            <label>
              Kehadiran
              <select name="attendance" required defaultValue="">
                <option value="">Pilih kehadiran</option>
                <option value="attending">Akan hadir</option>
                <option value="not-attending">Berhalangan hadir</option>
              </select>
            </label>
            <label className="wide">
              <span>
                <strong>Ucapan</strong> (opsional)
              </span>
              <textarea name="message" maxLength={400} rows={2} />
            </label>
            <button className="button primary" type="submit">
              Simpan RSVP
            </button>
            <p className="status wide" role="status">
              {status}
            </p>
          </form>
        </div>
        <aside className="wishes" data-reveal="">
          <h3 id="wishes-title">Ucapan &amp; kehadiran</h3>
          <ul
            id="wishes"
            aria-labelledby="wishes-title"
            tabIndex={0}
            ref={list}
          >
            {[...responses, ...wishes].map(
              ({ name, attendance, message }, index) => {
                const sample = index >= responses.length;
                return (
                  <li key={`${sample ? "demo" : "guest"}-${name}`}>
                    <strong>{name}</strong>
                    <span>
                      {labels[attendance]}
                      {sample && " · Contoh"}
                    </span>
                    <p>{message || "Tanpa ucapan"}</p>
                  </li>
                );
              },
            )}
          </ul>
        </aside>
      </div>
    </section>
  );
}
