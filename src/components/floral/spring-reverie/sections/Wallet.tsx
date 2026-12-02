"use client";

import { useState } from "react";

import type { SpringData } from "../demo";

export function Wallet({
  provider,
  owner,
  number,
}: SpringData["gifts"][number]) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(number.replace(/\s+/g, ""));
      setStatus("Nomor berhasil disalin.");
    } catch {
      setStatus("Tekan lama pada nomor untuk menyalinnya.");
    }
  }
  return (
    <article
      className={`wallet-card ${provider === "GoPay" ? "wallet-gopay" : "wallet-dana"}`}
      aria-label={provider}
      data-reveal=""
    >
      <div className="wallet-header">
        <span className="wallet-chip" aria-hidden="true" />
        <h3>{provider}</h3>
      </div>
      <p className="wallet-number">{number}</p>
      <div className="wallet-footer">
        <p>{owner}</p>
        <button
          className="button copy"
          type="button"
          onClick={copy}
          aria-label={`Salin nomor ${provider} ${owner}`}
        >
          Salin nomor
        </button>
      </div>
      <p className="status" role="status">
        {status}
      </p>
    </article>
  );
}
