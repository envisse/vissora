"use client";

import { useState } from "react";

import type { SakuraData } from "../demo";

export function GiftSection({ gifts }: Pick<SakuraData, "gifts">) {
  const [feedback, setFeedback] = useState<Record<string, string>>({});

  async function copy(key: string, number: string) {
    let reply;
    try {
      await navigator.clipboard.writeText(number.replace(/\s+/g, ""));
      reply = "Nomor berhasil disalin.";
    } catch {
      reply = "Tekan lama pada nomor untuk menyalinnya.";
    }
    setFeedback((current) => ({ ...current, [key]: reply }));
  }

  return (
    <section className="gifts section" id="dompet" aria-labelledby="gift-title">
      <div className="wrap" data-reveal="">
        <h2 id="gift-title">
          Dompet <i>digital</i>
        </h2>
        <p className="lead">
          Kehadiran dan doa Anda sudah sangat berarti. Bila ingin mengirim
          hadiah, silakan pilih dompet digital di bawah ini.
        </p>
        <p className="note">Kedua nomor ini fiktif untuk demo.</p>
        <div className="wallets">
          {gifts.map(({ provider, owner, number }) => {
            const key = provider + number;
            return (
              <details key={key}>
                <summary>
                  <strong>{provider}</strong>
                  <span>{owner}</span>
                </summary>
                <div>
                  <p className="wallet-number">{number}</p>
                  <button
                    type="button"
                    className="button outline copy"
                    aria-label={`Salin nomor ${provider} ${owner}`}
                    onClick={() => void copy(key, number)}
                  >
                    Salin nomor
                  </button>
                  <p className="status" role="status">
                    {feedback[key]}
                  </p>
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
