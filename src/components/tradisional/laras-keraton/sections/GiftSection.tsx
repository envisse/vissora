"use client";

import { useState } from "react";

import type { LarasKeratonData } from "../demo";

export function GiftSection({ gifts }: { gifts: LarasKeratonData["gifts"] }) {
  const [feedback, setFeedback] = useState<Record<string, string>>({});

  async function copyNumber(key: string, number: string) {
    let message;
    try {
      await navigator.clipboard.writeText(number.replace(/\s+/g, ""));
      message = "Nomor rekening disalin.";
    } catch {
      message = "Tekan lama atau blok nomor rekening untuk menyalinnya.";
    }
    setFeedback((current) => ({ ...current, [key]: message }));
  }

  return (
    <section
      className="scene gifts"
      id="amplop-digital"
      aria-labelledby="gift-title"
    >
      <div className="content">
        <header className="section-head" data-reveal="">
          <h2 id="gift-title">
            Amplop <em>digital</em>
          </h2>
          <p>
            Doa dan kehadiran Anda sudah sangat berarti bagi kami. Jika ingin
            mengirim hadiah, Anda bisa memilih rekening di bawah ini.
          </p>
          <p className="gift-demo">Nomor rekening berikut hanya untuk demo.</p>
        </header>
        <ul className="account-list">
          {gifts.map(({ bank, name, number }) => {
            const id = bank + number;
            return (
              <li className="account" key={id} data-reveal="">
                <p className="kicker">{bank}</p>
                <h3>{name}</h3>
                <p className="account-number">{number}</p>
                <button
                  className="button outline"
                  type="button"
                  aria-label={`Salin nomor rekening ${name}`}
                  onClick={() => void copyNumber(id, number)}
                >
                  Salin nomor
                </button>
                <p className="copy-status" role="status">
                  {feedback[id]}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
