"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { isAttendance } from "@/src/features/invitations/validation";

import type { MidnightData } from "../demo";

type Wish = MidnightData["wishes"][number];
type Response = Wish & { updatedAt: number };
const prefix = "vissora-midnight-rsvp-response:";
const legacyPrefix = "vissora-midnight-rsvp:";
const labels: Record<Wish["attendance"], string> = {
  attending: "Akan hadir",
  "not-attending": "Berhalangan hadir",
};

function keyFor(name: string) {
  return name.trim().replace(/\s+/g, " ").toLocaleLowerCase("id-ID");
}

function readResponses() {
  const responses = new Map<string, Response>();
  const current = new Map<string, Response>();
  try {
    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index);
      if (!key || (!key.startsWith(prefix) && !key.startsWith(legacyPrefix)))
        continue;
      try {
        const row = JSON.parse(localStorage.getItem(key) ?? "null");
        const name =
          typeof row?.name === "string" ? row.name.trim().slice(0, 120) : "";
        const attendance =
          row?.attendance === "hadir"
            ? "attending"
            : row?.attendance === "tidak"
              ? "not-attending"
              : row?.attendance;
        if (name && isAttendance(attendance)) {
          const list = key.startsWith(prefix) ? current : responses;
          list.set(keyFor(name), {
            name,
            attendance,
            message:
              typeof row.message === "string" ? row.message.slice(0, 600) : "",
            updatedAt: Number.isFinite(row.updatedAt) ? row.updatedAt : 0,
          });
        }
      } catch {}
    }
  } catch {}
  return new Map([...responses, ...current]);
}

export function RsvpSection({
  wishes,
  deadline,
  guestName,
}: {
  wishes: MidnightData["wishes"];
  deadline: string;
  guestName?: string;
}) {
  const [name, setName] = useState(guestName ?? "");
  const [attendance, setAttendance] = useState<Wish["attendance"] | "">("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [saved, setSaved] = useState(() => new Map<string, Response>());
  const memory = useRef(new Map<string, Response>());
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const session = memory.current;
    const frame = requestAnimationFrame(() => {
      const responses = new Map([...readResponses(), ...session]);
      const previous = guestName && responses.get(keyFor(guestName));
      if (previous) {
        setName(previous.name);
        setAttendance(previous.attendance);
        setMessage(previous.message);
      }
      setSaved(responses);
    });
    function onStorage(event: StorageEvent) {
      if (
        !event.key ||
        event.key.startsWith(prefix) ||
        event.key.startsWith(legacyPrefix)
      )
        setSaved(new Map([...readResponses(), ...session]));
    }
    window.addEventListener("storage", onStorage);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", onStorage);
    };
  }, [guestName]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const guest = name.trim();
    if (!guest || !isAttendance(attendance)) {
      setStatus("Isi nama tamu dan pilih kehadiran.");
      return;
    }
    const key = keyFor(guest);
    const response = {
      name: guest,
      attendance,
      message: message.trim(),
      updatedAt: Date.now(),
    };
    try {
      localStorage.setItem(prefix + key, JSON.stringify(response));
      memory.current.delete(key);
      setStatus(`Terima kasih, ${guest}. RSVP Anda sudah tercatat.`);
    } catch {
      memory.current.set(key, response);
      setStatus("RSVP ditampilkan untuk sesi ini.");
    }
    setSaved(new Map([...readResponses(), ...memory.current]));
    list.current?.scrollTo({ top: 0 });
  }

  const responses = [
    ...Array.from(saved.values())
      .sort(
        (a, b) =>
          b.updatedAt - a.updatedAt || a.name.localeCompare(b.name, "id-ID"),
      )
      .map((wish) => ({ ...wish, example: false })),
    ...wishes
      .filter((wish) => !saved.has(keyFor(wish.name)))
      .map((wish) => ({ ...wish, example: true })),
  ];

  return (
    <section className="section rsvp" id="rsvp" aria-labelledby="rsvp-title">
      <div className="section-inner rsvp-layout">
        <div data-reveal="">
          <p className="kicker">RSVP</p>
          <h2 id="rsvp-title">
            Konfirmasi <em>kehadiran.</em>
          </h2>
          <p>Mohon konfirmasi sebelum {deadline}.</p>
          <p className="demo-note" id="rsvp-note">
            RSVP demo tersimpan di browser ini.
          </p>
        </div>
        <div className="rsvp-panel" data-reveal="">
          <form aria-describedby="rsvp-note" onSubmit={submit}>
            <div>
              <label htmlFor="rsvp-name">Nama tamu</label>
              <input
                id="rsvp-name"
                required
                maxLength={120}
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
            <div>
              <label htmlFor="rsvp-message">
                Pesan atau ucapan <span>(opsional)</span>
              </label>
              <textarea
                id="rsvp-message"
                rows={2}
                maxLength={600}
                placeholder="Tulis ucapan Anda untuk kedua mempelai"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              />
            </div>
            <button className="button button-primary" type="submit">
              Simpan RSVP
            </button>
            <p id="rsvp-status" role="status">
              {status}
            </p>
          </form>
          <section className="rsvp-responses" aria-labelledby="rsvp-list-title">
            <h3 id="rsvp-list-title">Daftar RSVP</h3>
            {responses.length ? (
              <ul
                id="rsvp-list"
                tabIndex={0}
                aria-labelledby="rsvp-list-title"
                ref={list}
              >
                {responses.map(({ name, attendance, message, example }) => (
                  <li key={keyFor(name)}>
                    <div className="rsvp-response-heading">
                      <strong>
                        {name}
                        {example && (
                          <small className="rsvp-example">Contoh</small>
                        )}
                      </strong>
                      <span
                        className="rsvp-attendance"
                        data-attendance={
                          attendance === "attending" ? "hadir" : "tidak"
                        }
                      >
                        {labels[attendance]}
                      </span>
                    </div>
                    <p>{message || "Tanpa ucapan"}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p id="rsvp-empty">Belum ada konfirmasi kehadiran.</p>
            )}
          </section>
        </div>
      </div>
    </section>
  );
}
