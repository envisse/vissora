"use client";

import { useEffect, useState } from "react";

import type { LirihData } from "../demo";
import { useLirih } from "../InvitationShell";
import { VisualLayer } from "../Visual";

export function HeroSection({
  data,
  date,
}: {
  data: Pick<LirihData, "groom" | "bride" | "hero" | "quote">;
  date: string;
}) {
  const { opened } = useLirih();
  const [slide, setSlide] = useState(0);
  const count = data.hero.length;

  useEffect(() => {
    if (!opened || count < 2) return;
    const timer = window.setInterval(
      () => setSlide((current) => (current + 1) % count),
      5000,
    );
    return () => window.clearInterval(timer);
  }, [count, opened]);

  return (
    <section className="sec" id="beranda" aria-labelledby="lirih-hero-title">
      <div className="bg fade">
        {data.hero.map((visual, index) => (
          <VisualLayer
            key={index}
            visual={visual}
            uid={`lirih-hero-${index}`}
            className={index === slide ? "ly show" : "ly"}
          />
        ))}
      </div>
      <div className="in">
        <p className="kicker rv">{date}</p>
        <h2 className="name rv" id="lirih-hero-title">
          {data.groom.name} &amp; {data.bride.name}
        </h2>
        <p className="ayat rv" lang="ar" dir="rtl">
          {data.quote.arabic}
        </p>
        <p className="tr rv">
          “{data.quote.translation}”
          <br />
          {data.quote.source}
        </p>
        <div className="dots rv" aria-hidden="true">
          {data.hero.map((_, index) => (
            <i key={index} data-active={index === slide || undefined} />
          ))}
        </div>
      </div>
    </section>
  );
}
