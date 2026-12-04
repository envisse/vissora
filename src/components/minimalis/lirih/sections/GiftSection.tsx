"use client";

import type { LirihData } from "../demo";
import { useLirih } from "../InvitationShell";
import { VisualLayer } from "../Visual";

export function GiftSection({ gifts }: { gifts: LirihData["gifts"] }) {
  const { toast } = useLirih();

  async function copy(number: string) {
    try {
      await navigator.clipboard.writeText(number);
      toast("Nomor disalin");
    } catch {
      toast(`Salin manual: ${number}`);
    }
  }

  return (
    <section className="sec dim" id="hadiah" aria-labelledby="lirih-gift-title">
      <div className="bg">
        <VisualLayer visual={gifts.visual} uid="lirih-gift" />
      </div>
      <div className="in">
        <p className="kicker rv">Tanda Kasih</p>
        <h2 className="h2 rv" id="lirih-gift-title">
          Dompet Digital
        </h2>
        <p className="p rv lead">
          Doa restu Anda adalah hadiah terindah. Bila ingin memberi tanda kasih,
          dapat melalui:
        </p>
        <div className="cards rv">
          {gifts.accounts.map(({ bank, number, owner }) => (
            <div className="card" key={`${bank}-${number}`}>
              <div>
                <p className="k">{bank}</p>
                <p className="n">{number}</p>
                <p className="o">a.n. {owner}</p>
              </div>
              <button
                className="btn"
                type="button"
                aria-label={`Salin nomor ${bank}`}
                onClick={() => copy(number)}
              >
                Salin
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
