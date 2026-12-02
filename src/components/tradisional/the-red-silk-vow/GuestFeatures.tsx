"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";

import { isAttendance } from "@/src/features/invitations/validation";

import type { SilkData } from "./demo";

const storageKey = "vissora-red-silk-rsvp";
const statuses = {
  attending: "Akan hadir",
  "not-attending": "Berhalangan hadir",
};
type Wish = SilkData["wishes"][number];

function storedWishes(): Wish[] {
  try {
    const stored: unknown = JSON.parse(
      localStorage.getItem(storageKey) ?? "[]",
    );
    if (!Array.isArray(stored)) return [];
    return stored.flatMap((row) => {
      if (typeof row?.name !== "string" || typeof row.message !== "string")
        return [];
      const attendance =
        row.attendance === "yes"
          ? "attending"
          : row.attendance === "no"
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

export function RsvpContent({
  wishes,
  guestName,
}: {
  wishes: Wish[];
  guestName?: string;
}) {
  const [responses, setResponses] = useState<Wish[]>([]);
  const [status, setStatus] = useState("");
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setResponses(storedWishes()));
    return () => cancelAnimationFrame(frame);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const attendance = form.get("attendance");
    if (!name || !isAttendance(attendance)) {
      setStatus("Isi nama tamu dan pilih kehadiran.");
      return;
    }
    const nameKey = name.toLocaleLowerCase("id");
    const next = [
      { name, attendance, message: String(form.get("message") ?? "").trim() },
      ...responses.filter(
        (wish) => wish.name.toLocaleLowerCase("id") !== nameKey,
      ),
    ].slice(0, 40);
    setResponses(next);
    list.current?.scrollTo({ top: 0 });
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setStatus("Terima kasih. RSVP Anda sudah tersimpan.");
    } catch {
      setStatus("RSVP Anda ditampilkan selama sesi ini.");
    }
  }

  return (
    <div className="wrap rsvp-wrap reveal">
      <h2 id="rsvp-title">RSVP dan kehadiran</h2>
      <div className="rsvp-columns">
        <div className="rsvp-entry" data-fade="">
          <p className="quiet" id="rsvp-note">
            RSVP demo · tersimpan di perangkat ini.
          </p>
          <form id="rsvp-form" aria-describedby="rsvp-note" onSubmit={submit}>
            <div className="rsvp-fields">
              <label>
                Nama
                <input
                  name="name"
                  autoComplete="name"
                  maxLength={100}
                  defaultValue={guestName}
                  required
                />
              </label>
              <label>
                Kehadiran
                <select name="attendance" defaultValue="" required>
                  <option value="">Pilih status</option>
                  <option value="attending">Akan hadir</option>
                  <option value="not-attending">Berhalangan hadir</option>
                </select>
              </label>
            </div>
            <label>
              Ucapan <span>(opsional)</span>
              <textarea name="message" rows={2} maxLength={300} />
            </label>
            <div className="form-actions">
              <button type="submit" className="button gold">
                Simpan RSVP
              </button>
              <p id="rsvp-status" role="status">
                {status}
              </p>
            </div>
          </form>
        </div>
        <aside
          className="wishes-panel"
          aria-labelledby="wishes-title"
          data-fade=""
        >
          <h3 id="wishes-title">Ucapan tamu</h3>
          <ul
            id="wishes-list"
            aria-labelledby="wishes-title"
            tabIndex={0}
            ref={list}
          >
            {[...responses, ...wishes].map(
              ({ name, attendance, message }, i) => (
                <li key={`${i < responses.length ? "tamu" : "contoh"}-${name}`}>
                  <strong>{name}</strong>
                  <small>
                    {statuses[attendance]}
                    {i >= responses.length && " · Contoh"}
                  </small>
                  <p>{message}</p>
                </li>
              ),
            )}
          </ul>
        </aside>
      </div>
    </div>
  );
}

export function GiftCard({
  provider,
  owner,
  number,
}: SilkData["gifts"][number]) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(number.replace(/\s+/g, ""));
      setStatus("Nomor disalin.");
    } catch {
      setStatus("Tekan lama nomor untuk menyalinnya.");
    }
  }

  return (
    <article className="gift-card" data-fade="">
      <span className="gift-stamp" aria-hidden="true">
        <i className="embroidered-knot" />
      </span>
      <h3>{provider}</h3>
      <p>{owner}</p>
      <p className="wallet-number">{number}</p>
      <button
        className="button copy"
        type="button"
        aria-label={`Salin nomor ${provider}`}
        onClick={copy}
      >
        Salin nomor
      </button>
      <p className="copy-status" role="status">
        {status}
      </p>
    </article>
  );
}
