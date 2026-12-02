"use client";

import { type FormEvent, useContext, useEffect, useState } from "react";
import {
  RSVP_MAX_GUESTS,
  RSVP_MAX_NAME,
} from "@/src/features/invitations/validation";

import type { KitetsuData } from "../demo";
import { NoticeContext } from "../notice";

type Wish = { name: string; message: string; count: number };
const storageKey = "vissora-kitetsu-demo-wishes";
const maxWishes = 20;
const maxMessage = 600;

function isWish(value: unknown): value is Wish {
  return (
    !!value &&
    typeof value === "object" &&
    "name" in value &&
    typeof value.name === "string" &&
    "message" in value &&
    typeof value.message === "string" &&
    "count" in value &&
    typeof value.count === "number" &&
    Number.isInteger(value.count) &&
    value.count >= 0 &&
    value.count <= RSVP_MAX_GUESTS
  );
}

export function RsvpSection({
  data,
  guestName,
}: {
  data: KitetsuData;
  guestName?: string;
}) {
  const [attending, setAttending] = useState(true);
  const [status, setStatus] = useState("");
  const [wishes, setWishes] = useState<Wish[]>([]);
  const notify = useContext(NoticeContext);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const stored: unknown = JSON.parse(
          localStorage.getItem(storageKey) ?? "[]",
        );
        if (Array.isArray(stored))
          setWishes(stored.filter(isWish).slice(0, maxWishes));
      } catch {}
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get("name") ?? "").trim();
    const message = String(fields.get("message") ?? "").trim();
    const count = attending ? Number(fields.get("count")) : 0;

    if (
      !name ||
      name.length > RSVP_MAX_NAME ||
      !message ||
      message.length > maxMessage
    ) {
      setStatus("Isi nama dan ucapanmu dulu, ya.");
      return;
    }
    if (
      attending &&
      (!Number.isInteger(count) || count < 1 || count > RSVP_MAX_GUESTS)
    ) {
      setStatus("Pilih jumlah tamu yang hadir.");
      return;
    }

    const next = [{ name, message, count }, ...wishes].slice(0, maxWishes);
    setWishes(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setStatus(
        "Terima kasih! Contoh jawaban tersimpan di perangkat ini saja.",
      );
    } catch {
      setStatus("Terima kasih! Contoh jawaban tampil, tetapi tidak tersimpan.");
    }
    form.reset();
    setAttending(true);
    notify("Ucapanmu muncul di bagian Doa. Ini hanya demo lokal.");
  }

  return (
    <>
      <section className="rsvp wood pad" id="rsvp">
        <div className="rsvp-photo">
          <img
            src={data.photos.rsvp}
            alt="Detail bunga dan kayu pada perayaan"
            loading="lazy"
          />
          <div>
            <p className="eyebrow">WE SAVED A PLACE FOR YOU</p>
            <h2>
              Hari ini lebih indah
              <br />
              kalau ada <em>kamu.</em>
            </h2>
          </div>
        </div>
        <div className="rsvp-form paper">
          <p className="eyebrow">A LITTLE NOTE BACK</p>
          <h2>
            Kabari kami, <em>ya.</em>
          </h2>
          <p>Biar kami bisa menyambutmu dengan hangat.</p>
          <form id="rsvp-form" onSubmit={submit}>
            <label htmlFor="kitetsu-name">Nama kamu</label>
            <input
              id="kitetsu-name"
              name="name"
              defaultValue={guestName}
              placeholder="Nama yang ingin kami sapa"
              required
              maxLength={RSVP_MAX_NAME}
              autoComplete="name"
            />
            <fieldset>
              <legend>Bisa ikut merayakan?</legend>
              <label>
                <input
                  type="radio"
                  name="attendance"
                  value="Hadir"
                  checked={attending}
                  onChange={() => setAttending(true)}
                />
                <span>Aku datang</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="attendance"
                  value="Tidak hadir"
                  checked={!attending}
                  onChange={() => setAttending(false)}
                />
                <span>Belum bisa hadir</span>
              </label>
            </fieldset>
            <div id="count-field" hidden={!attending}>
              <label htmlFor="kitetsu-count">Jumlah yang hadir</label>
              <select
                id="kitetsu-count"
                name="count"
                defaultValue="1"
                disabled={!attending}
              >
                {Array.from(
                  { length: RSVP_MAX_GUESTS },
                  (_, index) => index + 1,
                ).map((count) => (
                  <option value={count} key={count}>
                    {count} orang
                  </option>
                ))}
              </select>
            </div>
            <label htmlFor="kitetsu-message">
              Titip doa &amp; cerita kecil
            </label>
            <textarea
              id="kitetsu-message"
              name="message"
              placeholder="Sesuatu yang ingin kami kenang…"
              rows={3}
              maxLength={maxMessage}
              required
            />
            <button className="button button-dark" type="submit">
              Kirim ucapan <span aria-hidden="true">＋</span>
            </button>
            <p className="form-status" role="status">
              {status}
            </p>
            <small>
              Demo interaksi. Jawaban tersimpan di perangkat ini saja.
            </small>
          </form>
        </div>
      </section>
      <section className="wishes pad paper" aria-label="Doa dan ucapan">
        <div className="section-top">
          <p className="eyebrow">WORDS WE WILL KEEP</p>
          <span>DOA &amp; UCAPAN</span>
        </div>
        <h2>
          Kata-kata kecil.
          <br />
          Artinya <em>besar.</em>
        </h2>
        <p className="demo-note">
          Contoh tampilan ucapan, bukan testimoni pengguna.
        </p>
        <div id="wishes">
          {[...wishes, { ...data.wish, count: null }].map((wish, index) => (
            <article className="wish" key={`${wish.name}-${index}`}>
              <span aria-hidden="true">“</span>
              <p>{wish.message}</p>
              <footer>
                <strong>{wish.name}</strong>
                <small>
                  {wish.count === null
                    ? "Contoh ucapan"
                    : wish.count
                      ? `Hadir · ${wish.count} orang`
                      : "Belum bisa hadir"}
                </small>
              </footer>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
