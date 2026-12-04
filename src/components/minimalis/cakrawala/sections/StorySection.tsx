"use client";

import { useEffect, useState } from "react";

import type { CakrawalaData } from "../demo";
import { useCakrawala } from "../InvitationShell";
import { VisualLayer } from "../Visual";

const minorTicks = Array.from({ length: 11 }, (_, k) => k + 1).filter(
  (k) => k % 4,
);

export function StorySection({
  story,
  names,
}: {
  story: CakrawalaData["story"];
  names: { groom: string; bride: string };
}) {
  const { active } = useCakrawala();
  const [state, setState] = useState({ current: 0, cycle: 0 });
  const { current, cycle } = state;
  const visible = active === "kisah";
  const count = story.length;
  const step = 100 / count;
  const position = (index: number) => (index + 0.5) * step;

  useEffect(() => {
    if (!visible) return;
    const timer = window.setInterval(
      () =>
        setState((value) => ({ ...value, current: (value.current + 1) % count })),
      7000,
    );
    return () => window.clearInterval(timer);
  }, [count, cycle, visible]);

  return (
    <section
      className="sec dim"
      id="kisah"
      aria-labelledby="cakrawala-story-title"
    >
      <div className="bg fade">
        {story.map(({ visual }, index) => (
          <VisualLayer
            key={index}
            visual={visual}
            uid={`cakrawala-story-${index}`}
            className={index === current ? "ly show" : "ly"}
          />
        ))}
      </div>
      <div className="in">
        <p className="lbl rv" id="cakrawala-story-title">
          Kisah kami
        </p>
        <div className="stx rv" aria-live="polite">
          {story.map(({ title, description }, index) => (
            <article
              key={index}
              className="st"
              data-active={index === current || undefined}
              aria-hidden={index !== current}
            >
              <h3>{title}</h3>
              <p className="p">
                {description.replace(
                  /\{(groom|bride)\}/g,
                  (_, key: "groom" | "bride") => names[key],
                )}
              </p>
            </article>
          ))}
        </div>
        <div className="ruler rv" role="tablist" aria-label="Pilih tahun kisah">
          {minorTicks.map((k) => (
            <span
              key={`m${k}`}
              className="tick minor"
              style={{ left: `${(k / 12) * 100}%` }}
            />
          ))}
          {story.map((_, index) => (
            <span
              key={`t${index}`}
              className="tick"
              style={{ left: `${position(index)}%` }}
            />
          ))}
          <span className="sun" style={{ left: `${position(current)}%` }} />
          {story.map(({ year }, index) => (
            <button
              key={year + index}
              type="button"
              role="tab"
              aria-selected={index === current}
              style={{ left: `${index * step}%`, width: `${step}%` }}
              onClick={() =>
                setState(({ cycle }) => ({ current: index, cycle: cycle + 1 }))
              }
            >
              {year}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
