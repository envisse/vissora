"use client";

import Image from "next/image";
import { useState } from "react";

import type { WildflowerData } from "../demo";

export function GiftSection({
  gifts,
  decoration,
}: Pick<WildflowerData, "gifts" | "decoration">) {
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
    <section className="section gift" id="dompet" aria-labelledby="gift-title">
      <div className="wrap gift-layout" data-reveal="">
        <Image
          className="gift-sprig"
          src={decoration}
          width={400}
          height={600}
          unoptimized
          alt=""
        />
        <div>
          <h2 id="gift-title">
            Dompet <em>digital</em>
          </h2>
          <p>
            Doa dan kehadiran Anda sudah berarti bagi kami. Jika ingin mengirim
            hadiah, silakan pilih dompet digital di bawah ini.
          </p>
          <p className="demo">Nomor di bawah ini fiktif untuk demo.</p>
        </div>
        <div className="wallets">
          {gifts.map(({ provider, owner, number }) => {
            const key = provider + number;
            return (
              <details key={key}>
                <summary>
                  <strong>{provider}</strong>
                  <span>{owner}</span>
                </summary>
                <div className="wallet-body">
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
