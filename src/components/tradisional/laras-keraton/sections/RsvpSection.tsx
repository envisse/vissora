"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";

import { isAttendance } from "@/src/features/invitations/validation";

import type { LarasKeratonData } from "../demo";

type Wish = LarasKeratonData["wishes"][number];
type Response = Wish & { time: number };
const prefix = "vissora-laras-keraton-rsvp:";
const labels: Record<Wish["attendance"], string> = {
  attending: "Akan hadir",
  "not-attending": "Berhalangan hadir",
};

function responseKey(name: string) {
  return prefix + name.trim().replace(/\s+/g, " ").toLocaleLowerCase("id-ID");
}

function readResponses() {
  const saved = new Map<string, Response>();
  try {
    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index);
      if (!key?.startsWith(prefix)) continue;
      try {
        const row = JSON.parse(localStorage.getItem(key) ?? "null");
        if (
          typeof row?.name === "string" &&
          isAttendance(row.attendance) &&
          typeof row.message === "string" &&
          Number.isFinite(row.time)
        )
          saved.set(key, row);
      } catch {}
    }
  } catch {}
  return saved;
}

export function RsvpSection({
  wishes,
  guestName,
  couple,
}: {
  wishes: LarasKeratonData["wishes"];
  guestName?: string;
  couple: string;
}) {
  const [name, setName] = useState(guestName ?? "");
  const [attendance, setAttendance] = useState<Wish["attendance"] | "">("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [saved, setSaved] = useState(() => new Map<string, Response>());
  const sessionResponses = useRef(new Map<string, Response>());
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const memory = sessionResponses.current;
    function refresh() {
      setSaved(new Map([...readResponses(), ...memory]));
    }

    function onStorage(event: StorageEvent) {
      if (!event.key || event.key.startsWith(prefix)) refresh();
    }
    const frame = window.requestAnimationFrame(() => {
      const responses = readResponses();
      const previous = guestName
        ? responses.get(responseKey(guestName))
        : undefined;
      if (previous) {
        setAttendance(previous.attendance);
        setMessage(previous.message);
      }
      setSaved(new Map([...responses, ...memory]));
    });
    window.addEventListener("storage", onStorage);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("storage", onStorage);
    };
  }, [guestName]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedName = name.trim();
    if (!normalizedName || !isAttendance(attendance)) {
      setStatus("Isi nama tamu dan pilih kehadiran.");
      return;
    }
    const key = responseKey(normalizedName);
    const row = {
      name: normalizedName,
      attendance,
      message: message.trim(),
      time: Date.now(),
    };
    try {
      localStorage.setItem(key, JSON.stringify(row));
      sessionResponses.current.delete(key);
      setStatus(`Terima kasih, ${normalizedName}. RSVP Anda sudah tersimpan.`);
    } catch {
      sessionResponses.current.set(key, row);
      setStatus("RSVP ditampilkan untuk sesi ini.");
    }
    setSaved(new Map([...readResponses(), ...sessionResponses.current]));
    list.current?.scrollTo({ top: 0 });
  }

  const responses = [
    ...Array.from(saved.values())
      .sort((a, b) => b.time - a.time)
      .map((wish) => ({ ...wish, example: false })),
    ...wishes
      .filter((wish) => !saved.has(responseKey(wish.name)))
      .map((wish) => ({ ...wish, example: true })),
  ];

  return (
    <section className="scene rsvp" id="rsvp" aria-labelledby="rsvp-title">
      <div className="content">
        <header className="section-head" data-reveal="">
          <h2 id="rsvp-title">RSVP &amp; ucapan</h2>
          <p id="rsvp-note">
            Ini simulasi. Kiriman baru tersimpan di browser ini.
          </p>
        </header>
        <div className="rsvp-layout">
          <form aria-describedby="rsvp-note" data-reveal="" onSubmit={submit}>
            <div className="fields">
              <div>
                <label htmlFor="guest-name">Nama tamu</label>
                <input
                  id="guest-name"
                  required
                  maxLength={100}
                  autoComplete="name"
                  placeholder="Nama Anda"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </div>
              <div>
                <label htmlFor="attendance">Kehadiran</label>
                <select
                  id="attendance"
                  required
                  value={attendance}
                  onChange={(event) => {
                    const value = event.target.value;
                    setAttendance(isAttendance(value) ? value : "");
                  }}
                >
                  <option value="">Pilih kehadiran</option>
                  <option value="attending">Akan hadir</option>
                  <option value="not-attending">Berhalangan hadir</option>
                </select>
              </div>
              <div className="wide">
                <label htmlFor="message">
                  Pesan atau ucapan <span>(opsional)</span>
                </label>
                <textarea
                  id="message"
                  rows={2}
                  maxLength={400}
                  placeholder={`Tulis ucapan untuk ${couple}`}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                />
              </div>
            </div>
            <button className="button primary" type="submit">
              Simpan RSVP
            </button>
            <p id="rsvp-status" role="status">
              {status}
            </p>
          </form>
          <section
            className="responses"
            aria-labelledby="response-title"
            data-reveal=""
          >
            <h3 id="response-title">Daftar RSVP</h3>
            <ul tabIndex={0} aria-labelledby="response-title" ref={list}>
              {responses.map((wish) => (
                <li key={responseKey(wish.name)}>
                  <header>
                    <strong>
                      {wish.name}
                      {wish.example && <small>Contoh</small>}
                    </strong>
                    <span>{labels[wish.attendance]}</span>
                  </header>
                  <p>{wish.message || "Tanpa ucapan"}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}
