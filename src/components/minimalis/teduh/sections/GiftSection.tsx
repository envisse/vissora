"use client";

import { useState } from "react";

import { DocumentDuplicateIcon, SignalIcon } from "@/src/components/ui/heroicons";

import type { TeduhData } from "../demo";
import { useTeduh } from "../InvitationShell";
import { VisualLayer } from "../Visual";

const group = (number: string) =>
  number.replace(/\D/g, "").replace(/(\d{4})(?=\d)/g, "$1 ");

export function GiftSection({ gifts }: { gifts: TeduhData["gifts"] }) {
  const { toast } = useTeduh();
  const [current, setCurrent] = useState(0);

  async function copy(number: string) {
    try {
      await navigator.clipboard.writeText(number);
      toast("Nomor disalin");
    } catch {
      toast(`Salin manual: ${number}`);
    }
  }

  return (
    <section className="sec dim" id="hadiah" aria-labelledby="teduh-gift-title">
      <VisualLayer visual={gifts.visual} uid="teduh-gift" className="bg" />
      <div className="in">
        <h2 className="h2 rv" id="teduh-gift-title">
          Tanda Kasih
        </h2>
        <p className="p rv lead">
          Doa restu Anda sudah lebih dari cukup. Bila ingin berbagi tanda kasih,
          dapat melalui:
        </p>
        <div className="tabs rv" role="tablist" aria-label="Pilih rekening">
          {gifts.accounts.map(({ bank }, index) => (
            <button
              key={`${bank}-${index}`}
              type="button"
              role="tab"
              aria-selected={index === current}
              onClick={() => setCurrent(index)}
            >
              {bank}
            </button>
          ))}
        </div>
        <div className="wal rv">
          {gifts.accounts.map(({ bank, number, owner }, index) => (
            <div
              key={`${bank}-${index}`}
              className="cw"
              data-active={index === current || undefined}
            >
              <div className="cc">
                <div className="top">
                  <span className="chip" aria-hidden="true" />
                  <span className="bank">{bank}</span>
                </div>
                <p className="n">{group(number)}</p>
                <div className="bot">
                  <div>
                    <small>Atas nama</small>
                    <p className="own">{owner}</p>
                  </div>
                  <SignalIcon className="wave" />
                </div>
              </div>
              <button
                className="btn"
                type="button"
                aria-label={`Salin nomor ${bank}`}
                onClick={() => copy(number)}
              >
                <DocumentDuplicateIcon className="i" />
                Salin nomor
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
