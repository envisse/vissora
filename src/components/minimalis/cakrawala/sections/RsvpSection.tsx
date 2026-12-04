"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";

import type { CakrawalaData, CakrawalaWish } from "../demo";
import { VisualLayer } from "../Visual";

const storageKey = "vissora:cakrawala:wishes:v1";
const options = ["Hadir", "Berhalangan"] as const;

function isWish(value: unknown): value is CakrawalaWish {
  if (!value || typeof value !== "object") return false;
  const { name, message } = value as Record<string, unknown>;
  return typeof name === "string" && typeof message === "string";
}

export function RsvpSection({
  rsvp,
  guestName,
}: {
  rsvp: CakrawalaData["rsvp"];
  guestName?: string;
}) {
  const nameField = useRef<HTMLInputElement>(null);
  const [stored, setStored] = useState<CakrawalaWish[]>([]);
  const [current, setCurrent] = useState(0);
  const [note, setNote] = useState("");
  const wishes = [...stored, ...rsvp.wishes];
  const count = wishes.length;

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved: unknown = JSON.parse(
          localStorage.getItem(storageKey) || "[]",
        );
        if (Array.isArray(saved)) setStored(saved.filter(isWish));
      } catch {
        // Ucapan contoh tetap tampil bila penyimpanan tidak tersedia.
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (count < 2) return;
    const timer = window.setInterval(
      () => setCurrent((value) => (value + 1) % count),
      5000,
    );
    return () => window.clearInterval(timer);
  }, [count]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("nama") ?? "").trim();
    const attendance = String(form.get("att") ?? "Hadir");
    if (!name) {
      setNote("Mohon isi nama Anda.");
      nameField.current?.focus();
      return;
    }
    const message =
      String(form.get("ucapan") ?? "").trim() ||
      (attendance === "Hadir"
        ? "Insya Allah hadir."
        : "Mohon maaf berhalangan hadir, doa terbaik untuk kalian.");
    const next = [{ name, message }, ...stored].slice(0, 50);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Tetap tampil selama halaman terbuka.
    }
    setStored(next);
    setCurrent(0);
    event.currentTarget.reset();
    setNote(
      `Terima kasih, ${name}. Konfirmasi Anda (${attendance}) sudah kami terima.`,
    );
  }

  return (
    <section
      className="sec dim tall"
      id="rsvp"
      aria-labelledby="cakrawala-rsvp-title"
    >
      <VisualLayer visual={rsvp.visual} uid="cakrawala-rsvp" className="bg" />
      <div className="in">
        <div className="head rv">
          <p className="lbl">RSVP</p>
          <h2 className="h2" id="cakrawala-rsvp-title">
            Konfirmasi kehadiran
          </h2>
          <p className="p deadline">Mohon kabari kami sebelum {rsvp.deadline}.</p>
        </div>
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
          <fieldset className="att">
            <legend className="lbl">Kehadiran</legend>
            {options.map((option, index) => (
              <label key={option}>
                <input
                  type="radio"
                  name="att"
                  value={option}
                  defaultChecked={index === 0}
                />
                <span>{option}</span>
              </label>
            ))}
          </fieldset>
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
        <div className="wbox rv">
          <p className="wh">{count} doa &amp; ucapan</p>
          <div className="wishes" aria-live="polite">
            {wishes.map((wish, index) => (
              <div
                key={`${wish.name}-${index}`}
                className="wish"
                data-active={index === current % count || undefined}
              >
                <q>{wish.message}</q>
                <b>{wish.name}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
