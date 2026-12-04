"use client";

import { useEffect, useState } from "react";

import type { TeduhData } from "../demo";
import { useTeduh } from "../InvitationShell";
import { VisualLayer } from "../Visual";

const interval = 6000;

export function HeroSection({
  data,
}: {
  data: Pick<TeduhData, "groom" | "bride" | "hero" | "quote">;
}) {
  const { opened } = useTeduh();
  const [slide, setSlide] = useState({ index: 0, cycle: 0 });
  const count = data.hero.length;

  useEffect(() => {
    if (!opened || count < 2) return;
    const timer = window.setInterval(
      () =>
        setSlide(({ index, cycle }) => ({
          index: (index + 1) % count,
          cycle: cycle + 1,
        })),
      interval,
    );
    return () => window.clearInterval(timer);
  }, [count, opened]);

  return (
    <section className="sec" id="beranda" aria-labelledby="teduh-hero-title">
      <div className="bg fade">
        {data.hero.map((visual, index) => (
          <VisualLayer
            key={index}
            visual={visual}
            uid={`teduh-hero-${index}`}
            className={index === slide.index ? "ly show" : "ly"}
          />
        ))}
      </div>
      <div className="in">
        <div className="prog rv" aria-hidden="true">
          {data.hero.map((_, index) => (
            <i
              key={index}
              className={
                index < slide.index
                  ? "done"
                  : index === slide.index && opened
                    ? "run"
                    : undefined
              }
            >
              <b key={index === slide.index ? slide.cycle : undefined} />
            </i>
          ))}
        </div>
        <h2 className="name rv" id="teduh-hero-title">
          {data.groom.name} <span className="amp">dan</span> {data.bride.name}
        </h2>
        <span className="tick rv" />
        <p className="ayat rv" lang="ar" dir="rtl">
          {data.quote.arabic}
        </p>
        <p className="quote rv">
          “{data.quote.translation}”
          <span className="src">{data.quote.source}</span>
        </p>
      </div>
      <span className="hint" aria-hidden="true" />
    </section>
  );
}
