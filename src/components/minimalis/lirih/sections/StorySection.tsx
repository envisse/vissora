"use client";

import { useRef, useState } from "react";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/src/components/ui/heroicons";

import type { LirihData } from "../demo";
import { VisualLayer } from "../Visual";

const gap = 28;

export function StorySection({
  story,
  names,
}: {
  story: LirihData["story"];
  names: { groom: string; bride: string };
}) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const last = story.length - 1;

  function step() {
    const first = track.current?.firstElementChild as HTMLElement | null;
    return (first?.offsetWidth ?? 0) + gap;
  }

  function go(index: number) {
    const target = Math.max(0, Math.min(last, index));
    track.current?.scrollTo({ left: target * step(), behavior: "smooth" });
  }

  return (
    <section className="sec" id="kisah" aria-labelledby="lirih-story-title">
      <div className="bg fade">
        {story.map(({ visual }, index) => (
          <VisualLayer
            key={index}
            visual={visual}
            uid={`lirih-story-${index}`}
            className={index === current ? "ly show" : "ly"}
          />
        ))}
      </div>
      <div className="in">
        <p className="kicker rv" id="lirih-story-title">
          Kisah Perjalanan
        </p>
        <div
          ref={track}
          className="story rv"
          onScroll={() => {
            const width = step();
            if (!width) return;
            const index = Math.round(
              (track.current?.scrollLeft ?? 0) / width,
            );
            if (index !== current) setCurrent(Math.max(0, Math.min(last, index)));
          }}
        >
          {story.map(({ year, title, description }, index) => (
            <article key={index} aria-hidden={index !== current}>
              <p className="yr">{year}</p>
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
        <div className="pager rv">
          <button
            type="button"
            aria-label="Kisah sebelumnya"
            disabled={current === 0}
            onClick={() => go(current - 1)}
          >
            <ChevronLeftIcon />
          </button>
          <span aria-live="polite">
            {current + 1} / {story.length}
          </span>
          <button
            type="button"
            aria-label="Kisah berikutnya"
            disabled={current === last}
            onClick={() => go(current + 1)}
          >
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
