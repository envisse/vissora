"use client";

import { type KeyboardEvent, useRef, useState } from "react";

import {
  DocumentDuplicateIcon,
  SignalIcon,
} from "@/src/components/ui/heroicons";

import type { CakrawalaData } from "../demo";
import { useCakrawala } from "../InvitationShell";
import { VisualLayer } from "../Visual";

const group = (number: string) => number.replace(/(\d{4})(?=\d)/g, "$1 ");
const wide = () => matchMedia("(min-width: 900px)").matches;

export function GiftSection({ gifts }: { gifts: CakrawalaData["gifts"] }) {
  const { toast } = useCakrawala();
  const track = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const [current, setCurrent] = useState(0);
  const last = gifts.accounts.length - 1;

  function goCard(index: number) {
    setCurrent(index);
    const strip = track.current;
    const card = strip?.children.item(index) as HTMLElement | null;
    if (!strip || !card) return;
    strip.scrollTo({
      left: card.offsetLeft - (strip.clientWidth - card.clientWidth) / 2,
      behavior: "smooth",
    });
  }

  function syncFromScroll() {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const strip = track.current;
      if (!strip || wide()) return;
      const middle = strip.scrollLeft + strip.clientWidth / 2;
      let best = 0;
      let distance = Infinity;
      Array.from(strip.children).forEach((child, index) => {
        const card = child as HTMLElement;
        const gap = Math.abs(card.offsetLeft + card.clientWidth / 2 - middle);
        if (gap < distance) {
          distance = gap;
          best = index;
        }
      });
      setCurrent(best);
    });
  }

  function onKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") goCard(Math.min(current + 1, last));
    if (event.key === "ArrowLeft") goCard(Math.max(current - 1, 0));
  }

  async function copy(number: string) {
    try {
      await navigator.clipboard.writeText(number);
      toast("Nomor disalin");
    } catch {
      toast(number);
    }
  }

  return (
    <section
      className="sec dim"
      id="hadiah"
      aria-labelledby="cakrawala-gift-title"
    >
      <VisualLayer visual={gifts.visual} uid="cakrawala-gift" className="bg" />
      <div className="in">
        <p className="lbl rv">Dompet digital</p>
        <h2 className="h2 rv" id="cakrawala-gift-title">
          Tanda kasih
        </h2>
        <p className="p rv lead">
          Doa restu Anda sudah lebih dari cukup. Bila ingin berbagi tanda kasih,
          dapat melalui:
        </p>
        <div className="rv">
          <div className="tabs" role="tablist" aria-label="Pilih rekening">
            {gifts.accounts.map(({ bank }, index) => (
              <button
                key={`${bank}-${index}`}
                type="button"
                role="tab"
                aria-selected={index === current}
                onClick={() => goCard(index)}
              >
                {bank}
              </button>
            ))}
          </div>
        </div>
        <div
          ref={track}
          className="tix rv"
          tabIndex={0}
          aria-label="Kartu rekening, geser untuk berganti"
          onScroll={syncFromScroll}
          onKeyDown={onKey}
        >
          {gifts.accounts.map(({ bank, number, owner, color, dot }, index) => (
            <article
              key={`${bank}-${index}`}
              className="cc"
              data-active={index === current || undefined}
              onClick={(event) => {
                if (
                  !wide() &&
                  index !== current &&
                  !(event.target as Element).closest(".copy")
                )
                  goCard(index);
              }}
            >
              <div className="top">
                <span className="logo" aria-label={bank}>
                  {dot && <i style={{ background: dot }} />}
                  <b style={{ color: color ?? "#0d2a47" }}>{bank}</b>
                </span>
                <div>
                  <p className="kind">Tanda kasih</p>
                  <SignalIcon className="nfc" />
                </div>
              </div>
              <span className="chip" aria-hidden="true" />
              <p className="n">{group(number)}</p>
              <div className="bot">
                <div className="owner">
                  <small>Atas nama</small>
                  <p className="own">{owner}</p>
                </div>
                <button
                  className="copy"
                  type="button"
                  aria-label={`Salin nomor ${bank}`}
                  onClick={() => copy(number)}
                >
                  <DocumentDuplicateIcon className="i" />
                  Salin
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
