"use client";

import { type FormEvent, useEffect, useState } from "react";
import { RSVP_MAX_NAME } from "@/src/features/invitations/validation";
import type { IvoryLetterData } from "../demo";

type Wish = { name: string; message: string; count: number };
const wishesKey = "vissora-ivory-letter-wishes";
const wishLimit = 20;

function isWish(wish: unknown): wish is Wish {
  return (
    !!wish &&
    typeof wish === "object" &&
    "name" in wish &&
    typeof wish.name === "string" &&
    "message" in wish &&
    typeof wish.message === "string" &&
    "count" in wish &&
    typeof wish.count === "number" &&
    Number.isInteger(wish.count) &&
    wish.count >= 0 &&
    wish.count <= 4
  );
}

export function RsvpSection({
  data,
  guestName,
}: {
  data: IvoryLetterData;
  guestName?: string;
}) {
  const [attending, setAttending] = useState(true);
  const [status, setStatus] = useState("");
  const [wishes, setWishes] = useState<Wish[]>([]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const stored: unknown = JSON.parse(
          localStorage.getItem(wishesKey) || "[]",
        );
        if (Array.isArray(stored))
          setWishes(stored.filter(isWish).slice(0, wishLimit));
      } catch {}
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const name = String(values.get("name") ?? "").trim();
    const message = String(values.get("message") ?? "").trim();
    const count = attending ? Number(values.get("count")) : 0;

    if (
      !name ||
      name.length > RSVP_MAX_NAME ||
      !message ||
      message.length > 600 ||
      !Number.isInteger(count) ||
      (attending && (count < 1 || count > 4))
    ) {
      setStatus("Isi nama, jumlah tamu, dan ucapan dengan benar, ya.");
      return;
    }

    const next = [{ name, message, count }, ...wishes].slice(0, wishLimit);
    setWishes(next);
    try {
      localStorage.setItem(wishesKey, JSON.stringify(next));
      setStatus(
        "Terima kasih! Contoh jawaban tersimpan di perangkat ini saja.",
      );
    } catch {
      setStatus(
        "Terima kasih! Contoh jawaban tampil di halaman ini, tetapi tidak tersimpan.",
      );
    }
    form.reset();
    setAttending(true);
  }

  return (
    <>
      <section className="rsvp section-pad" id="rsvp">
        <div className="rsvp-intro">
          <p className="eyebrow">WE SAVED YOU A SEAT</p>
          <h2>
            Jadi,
            <br />
            <em>kamu datang?</em>
          </h2>
          <p>
            Kabari kami, ya. Biar kami bisa menyiapkan tempat dan menyambutmu
            dengan hangat.
          </p>
          <span className="rsvp-monogram" aria-hidden="true">
            {data.bride.name[0].toLowerCase()}
            <span>&amp;</span>
            {data.groom.name[0].toLowerCase()}
          </span>
          <small>
            Form ini contoh interaksi.
            <br />
            Jawaban hanya tersimpan di perangkatmu.
          </small>
        </div>
        <form id="rsvp-form" onSubmit={submit}>
          <label htmlFor="ivory-guest-name">Nama kamu</label>
          <input
            id="ivory-guest-name"
            name="name"
            defaultValue={guestName}
            placeholder="Nama yang ingin kami sapa"
            maxLength={RSVP_MAX_NAME}
            required
            autoComplete="name"
          />
          <fieldset>
            <legend>Bisa ikut merayakan?</legend>
            <div className="attendance-options">
              <label>
                <input
                  type="radio"
                  name="attendance"
                  checked={attending}
                  onChange={() => setAttending(true)}
                />
                <span>♡ Aku datang</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="attendance"
                  checked={!attending}
                  onChange={() => setAttending(false)}
                />
                <span>Belum bisa hadir</span>
              </label>
            </div>
          </fieldset>
          <div hidden={!attending}>
            <label htmlFor="ivory-guest-count">Jumlah yang hadir</label>
            <select
              id="ivory-guest-count"
              name="count"
              defaultValue="1"
              disabled={!attending}
            >
              <option value="1">1 orang · aku sendiri</option>
              <option value="2">2 orang · bersama pasangan</option>
              <option value="3">3 orang</option>
              <option value="4">4 orang</option>
            </select>
          </div>
          <label htmlFor="ivory-guest-message">
            Titip doa &amp; cerita kecil
          </label>
          <textarea
            id="ivory-guest-message"
            name="message"
            rows={4}
            maxLength={600}
            placeholder="Tulis sesuatu yang ingin kami kenang…"
            required
          />
          <button className="solid-button" type="submit">
            Kirim kabar baik
          </button>
          <p className="form-status" role="status">
            {status}
          </p>
        </form>
      </section>
      <section className="wishes section-pad">
        <div className="section-heading">
          <p className="eyebrow">WORDS TO KEEP</p>
          <h2>
            Doa yang akan
            <br />
            kami <em>simpan.</em>
          </h2>
          <p className="demo-caption">
            Contoh tampilan ucapan · bukan testimoni pengguna
          </p>
        </div>
        <div className="wishes-list">
          {[...wishes, { ...data.wish, count: null }].map((wish, index) => (
            <article className="wish" key={`${wish.name}-${index}`}>
              <span className="wish-heart" aria-hidden="true">
                ♡
              </span>
              <p>{wish.message}</p>
              <footer>
                <strong>{wish.name}</strong>
                <span>
                  {wish.count === null
                    ? "Contoh ucapan"
                    : wish.count
                      ? `Hadir · ${wish.count} orang`
                      : "Belum bisa hadir"}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
