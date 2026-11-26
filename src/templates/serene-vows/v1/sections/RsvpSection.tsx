"use client";

import { useState } from "react";

import { RsvpForm } from "@/src/features/invitations/components/RsvpForm";
import { WishesList } from "@/src/features/invitations/components/WishesList";
import type { Rsvp, Wish } from "@/src/features/invitations/types";
import { cn } from "@/lib/utils";

import styles from "../styles.module.css";
import { Reveal } from "./Reveal";

export function RsvpSection({
  initialWishes,
  guestName,
}: {
  initialWishes: readonly Wish[];
  guestName?: string;
}) {
  const [wishes, setWishes] = useState(initialWishes);

  function addWish(rsvp: Rsvp) {
    if (!rsvp.message) return;
    const wish = {
      id: crypto.randomUUID(),
      name: rsvp.name,
      message: rsvp.message,
      attendance: rsvp.attendance,
    };
    setWishes((current) => [wish, ...current]);
  }

  return (
    <section aria-labelledby="rsvp-title" className="px-4 py-14 text-center">
      <Reveal>
        <h2
          id="rsvp-title"
          className={cn(styles.script, "text-4xl tracking-widest sm:text-5xl")}
        >
          Kirim Ucapan
        </h2>
        <p className={cn(styles.manrope, "mt-1 text-sm")}>
          Kirim ucapan dan konfirmasi kehadiran Anda.
        </p>
      </Reveal>
      <Reveal delay={200} className={cn(styles.manrope, "mx-auto md:w-1/2")}>
        <RsvpForm
          defaultName={guestName}
          onSubmit={addWish}
          className={styles.rsvpForm}
        />
        <WishesList wishes={wishes} className={styles.wishes} />
      </Reveal>
    </section>
  );
}
