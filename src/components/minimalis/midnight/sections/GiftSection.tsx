"use client";

import { useState } from "react";
import type { MidnightData } from "../demo";

export function GiftSection({ gifts }: { gifts: MidnightData["gifts"] }) {
  const [selected, setSelected] = useState(0);
  const [status, setStatus] = useState("");
  const account = gifts[selected];

  if (!account) return null;

  async function copy(number: string) {
    try {
      await navigator.clipboard.writeText(number.replace(/\s+/g, ""));
      setStatus("Nomor rekening disalin.");
    } catch {
      setStatus("Pilih lalu salin nomor rekening secara manual.");
    }
  }

  return (
    <section className="section gifts" id="amplop" aria-labelledby="gift-title">
      <div className="section-inner gift-layout">
        <header data-reveal="">
          <h2 id="gift-title">
            Amplop <em>digital.</em>
          </h2>
          <p>
            Doa Anda sudah sangat berarti bagi kami. Jika ingin mengirim hadiah,
            silakan pilih rekening di bawah ini.
          </p>
          <p className="demo-note">Nomor rekening fiktif untuk demo.</p>
        </header>
        <div className="gift-envelope" data-reveal="">
          <div className="gift-picker">
            <label htmlFor="gift-account">Pilih rekening</label>
            <select
              id="gift-account"
              value={selected}
              onChange={(event) => {
                setSelected(Number(event.target.value));
                setStatus("");
              }}
            >
              {gifts.map(({ bank, owner }, index) => (
                <option key={bank + owner} value={index}>
                  {bank} · {owner}
                </option>
              ))}
            </select>
          </div>
          <div className="gift-account">
            <p className="kicker">{account.bank}</p>
            <p className="gift-number">{account.number}</p>
            <p className="gift-owner">Atas nama {account.owner}</p>
            <button
              className="button button-primary"
              type="button"
              aria-label={`Salin nomor rekening ${account.owner}`}
              onClick={() => void copy(account.number)}
            >
              Salin nomor
            </button>
            <p className="gift-status" role="status">
              {status}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
