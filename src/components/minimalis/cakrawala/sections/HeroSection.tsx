"use client";

import { useEffect, useState } from "react";

import type { CakrawalaData } from "../demo";
import { useCakrawala } from "../InvitationShell";
import { VisualLayer } from "../Visual";

export function HeroSection({
  data,
}: {
  data: Pick<CakrawalaData, "groom" | "bride" | "hero" | "quote">;
}) {
  const { opened } = useCakrawala();
  const [slide, setSlide] = useState(0);
  const count = data.hero.length;

  useEffect(() => {
    if (!opened || count < 2) return;
    const timer = window.setInterval(
      () => setSlide((value) => (value + 1) % count),
      6000,
    );
    return () => window.clearInterval(timer);
  }, [count, opened]);

  return (
    <section
      className="sec"
      id="beranda"
      aria-labelledby="cakrawala-hero-title"
    >
      <div className="bg fade hero">
        {data.hero.map((visual, index) => (
          <VisualLayer
            key={index}
            visual={visual}
            uid={`cakrawala-hero-${index}`}
            className={index === slide ? "ly show" : "ly"}
          />
        ))}
      </div>
      <div className="in">
        <p className="lbl rv">Pernikahan</p>
        <h2 className="name rv" id="cakrawala-hero-title">
          {data.groom.name} <span className="amp">&amp;</span> {data.bride.name}
        </h2>
        <span className="hz rv" aria-hidden="true" />
        <p className="ayat rv" lang="ar" dir="rtl">
          {data.quote.arabic}
        </p>
        <p className="quote rv">
          “{data.quote.translation}”
          <span className="src">{data.quote.source}</span>
        </p>
        <div className="hdots rv" aria-hidden="true">
          {data.hero.map((_, index) => (
            <i key={index} data-active={index === slide || undefined} />
          ))}
        </div>
      </div>
      <span className="cue" aria-hidden="true" />
    </section>
  );
}
