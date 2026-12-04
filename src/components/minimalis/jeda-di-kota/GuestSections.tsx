"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";

import { ChapterEyebrow } from "./ChapterEyebrow";

type Response = {
  name: string;
  attendance: "hadir" | "tidak";
  party: "1" | "2";
  wishes: string;
};

export function Rsvp({
  date,
  guestName,
}: {
  date: string;
  guestName?: string;
}) {
  const [response, setResponse] = useState<Response | null>(null);
  const [editing, setEditing] = useState(false);
  const [attendance, setAttendance] = useState<Response["attendance"]>();
  const [saved, setSaved] = useState(true);
  const [status, setStatus] = useState("");
  const nameField = useRef<HTMLInputElement>(null);
  const editButton = useRef<HTMLButtonElement>(null);
  const storageKey =
    "vissora:jeda-di-kota:rsvp:v1:" + (guestName ?? "").toLowerCase();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const stored = JSON.parse(localStorage.getItem(storageKey) || "null");
        if (
          typeof stored?.name !== "string" ||
          !["hadir", "tidak"].includes(stored.attendance)
        )
          return;
        setResponse({
          name: stored.name,
          attendance: stored.attendance,
          party: stored.party === "2" ? "2" : "1",
          wishes: typeof stored.wishes === "string" ? stored.wishes : "",
        });
        setAttendance(stored.attendance);
      } catch {
        // RSVP still works for the current session.
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [storageKey]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    if (!name) {
      nameField.current?.setCustomValidity("Tulis nama Anda.");
      nameField.current?.reportValidity();
      return;
    }
    if (!attendance) return;
    const next: Response = {
      name,
      attendance,
      party: attendance === "hadir" && form.get("party") === "2" ? "2" : "1",
      wishes: String(form.get("wishes") ?? "").trim(),
    };
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setSaved(true);
    } catch {
      setSaved(false);
    }
    setResponse(next);
    setEditing(false);
    setStatus("RSVP berhasil disimpan.");
    requestAnimationFrame(() => editButton.current?.focus());
  }

  return (
    <div className="contained form-wrap" data-fade="">
      <div className="section-heading">
        <ChapterEyebrow id="rsvp" label="Konfirmasi" />
        <h2 id="rsvp-title">RSVP</h2>
        <p>Mohon konfirmasi sebelum {date}.</p>
      </div>
      {response && !editing ? (
        <div className="rsvp-receipt">
          <p className="eyebrow">RSVP tersimpan</p>
          <p className="receipt-name">{response.name}</p>
          <p>
            {response.attendance === "hadir"
              ? `Hadir · ${response.party} orang`
              : "Berhalangan hadir"}
          </p>
          {response.wishes && <p className="receipt-wish">{response.wishes}</p>}
          <button
            className="btn ink-button"
            type="button"
            ref={editButton}
            onClick={() => {
              setEditing(true);
              setStatus("");
              requestAnimationFrame(() => nameField.current?.focus());
            }}
          >
            Ubah RSVP
          </button>
          <p className="demo-note">
            {saved
              ? "Demo RSVP tersimpan di perangkat ini."
              : "Demo RSVP tersedia sampai halaman ditutup."}
          </p>
        </div>
      ) : (
        <form id="rsvp-form" onSubmit={submit}>
          <label htmlFor="rsvp-name">Nama tamu</label>
          <input
            ref={nameField}
            id="rsvp-name"
            name="name"
            placeholder="Tulis nama Anda"
            autoComplete="name"
            required
            maxLength={80}
            defaultValue={response?.name ?? guestName}
            onChange={(event) => event.currentTarget.setCustomValidity("")}
          />
          <fieldset className="attendance">
            <legend>Kehadiran</legend>
            <div className="attendance-options">
              <label>
                <input
                  type="radio"
                  name="attendance"
                  value="hadir"
                  required
                  checked={attendance === "hadir"}
                  onChange={() => setAttendance("hadir")}
                />
                <span>Hadir</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="attendance"
                  value="tidak"
                  checked={attendance === "tidak"}
                  onChange={() => setAttendance("tidak")}
                />
                <span>Berhalangan hadir</span>
              </label>
            </div>
          </fieldset>
          <div className="plus-one" hidden={attendance !== "hadir"}>
            <label htmlFor="party-size">Jumlah tamu</label>
            <select
              id="party-size"
              name="party"
              defaultValue={response?.party ?? "1"}
            >
              <option value="1">1 orang</option>
              <option value="2">2 orang</option>
            </select>
          </div>
          <label htmlFor="wishes">
            Ucapan <span className="muted">(opsional)</span>
          </label>
          <textarea
            id="wishes"
            name="wishes"
            rows={2}
            maxLength={280}
            placeholder="Tulis doa atau ucapan"
            defaultValue={response?.wishes}
          />
          <button className="btn ink-button" type="submit">
            Simpan RSVP
          </button>
          <p className="demo-note">Demo RSVP tersimpan di perangkat ini.</p>
        </form>
      )}
      <p className="sr-only" role="status">
        {status}
      </p>
    </div>
  );
}

export function Account({
  bank,
  name,
  number,
}: {
  bank: string;
  name: string;
  number: string;
}) {
  const [label, setLabel] = useState("Salin nomor");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(number.replace(/\s+/g, ""));
      setLabel("Tersalin");
    } catch {
      setLabel("Salin manual");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setLabel("Salin nomor"), 2600);
  }

  return (
    <article className="account" data-fade="">
      <div className="account-top">
        <h3>{bank}</h3>
        <span aria-hidden="true">{bank.slice(0, 1)}</span>
      </div>
      <p className="account-number">{number}</p>
      <div className="account-bottom">
        <p>{name}</p>
        <button className="copy-button" type="button" onClick={copy}>
          {label}
        </button>
      </div>
      <span className="sr-only" role="status">
        {label === "Tersalin"
          ? "Nomor rekening disalin."
          : label === "Salin manual"
            ? "Pilih nomor rekening untuk menyalinnya."
            : ""}
      </span>
    </article>
  );
}

export function VenueMap({ title, src }: { title: string; src: string }) {
  const map = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const region = map.current?.closest(".chapter");
    if (!region) return;
    const update = () => {
      if (region.hasAttribute("inert")) setActive(false);
      else setLoaded(true);
    };
    const observer = new MutationObserver(update);
    observer.observe(region, { attributes: true, attributeFilter: ["inert"] });
    const frame = requestAnimationFrame(update);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={map}
      className="venue-map"
      data-interactive={active || undefined}
      data-fade=""
    >
      <iframe
        className="venue-map__surface"
        title={title}
        src={loaded ? src : undefined}
        tabIndex={active ? 0 : -1}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
      <button
        className="map-toggle"
        type="button"
        aria-pressed={active}
        onClick={() => setActive(!active)}
      >
        {active ? "Kunci peta" : "Aktifkan peta"}
      </button>
    </div>
  );
}
