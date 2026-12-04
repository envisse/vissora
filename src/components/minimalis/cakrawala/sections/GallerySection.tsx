"use client";

import { useEffect, useRef, useState } from "react";

import type { CakrawalaData } from "../demo";
import { useCakrawala } from "../InvitationShell";
import { VisualLayer } from "../Visual";

const pad = (value: number) => String(value).padStart(2, "0");

export function GallerySection({ gallery }: Pick<CakrawalaData, "gallery">) {
  const { active } = useCakrawala();
  const strip = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ current: 0, cycle: 0 });
  const { current, cycle } = state;
  const count = gallery.length;
  const visible = active === "galeri";

  function go(index: number) {
    setState(({ cycle }) => ({
      current: (index + count) % count,
      cycle: cycle + 1,
    }));
  }

  useEffect(() => {
    const list = strip.current;
    const thumb = list?.children.item(current) as HTMLElement | null;
    if (list && thumb)
      list.scrollTo({
        left: thumb.offsetLeft - (list.clientWidth - thumb.clientWidth) / 2,
        behavior: "smooth",
      });
  }, [current]);

  useEffect(() => {
    if (!visible) return;
    const timer = window.setInterval(
      () =>
        setState((value) => ({
          current: (value.current + 1) % count,
          cycle: value.cycle,
        })),
      5000,
    );
    return () => window.clearInterval(timer);
  }, [count, cycle, visible]);

  return (
    <section
      className="sec"
      id="galeri"
      aria-labelledby="cakrawala-gallery-title"
    >
      <div className="bg fade">
        {gallery.map((item, index) => (
          <VisualLayer
            key={index}
            visual={item}
            uid={`cakrawala-gallery-${index}`}
            className={index === current ? "ly show" : "ly"}
          />
        ))}
      </div>
      <div className="in">
        <p className="lbl rv">Galeri</p>
        <h2 className="h2 rv" id="cakrawala-gallery-title">
          Potret kami
        </h2>
        <p className="gcount rv" aria-live="polite">
          {pad(current + 1)} / {pad(count)}
        </p>
        <div ref={strip} className="strip rv" aria-label="Pilih foto">
          {gallery.map((item, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Foto ${index + 1}`}
              aria-current={index === current || undefined}
              onClick={() => go(index)}
            >
              <VisualLayer
                visual={item}
                photo={item.thumb ?? item.photo}
                uid={`cakrawala-thumb-${index}`}
                narrow
              />
            </button>
          ))}
        </div>
        <div className="gbar rv" aria-hidden="true">
          <i
            key={`${current}-${cycle}`}
            className={visible ? "run" : undefined}
          />
        </div>
      </div>
    </section>
  );
}
