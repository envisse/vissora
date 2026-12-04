"use client";

import { useEffect, useRef, useState } from "react";

import type { TeduhData } from "../demo";
import { useTeduh } from "../InvitationShell";
import { VisualLayer } from "../Visual";

export function StorySection({
  story,
  names,
}: {
  story: TeduhData["story"];
  names: { groom: string; bride: string };
}) {
  const { active } = useTeduh();
  const [current, setCurrent] = useState(0);
  const manual = useRef(false);
  const visible = active === "kisah";

  useEffect(() => {
    if (!visible) {
      manual.current = false;
      return;
    }
    const timer = window.setInterval(() => {
      if (!manual.current) setCurrent((value) => (value + 1) % story.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [story.length, visible]);

  return (
    <section className="sec" id="kisah" aria-labelledby="teduh-story-title">
      <div className="bg fade">
        {story.map(({ visual }, index) => (
          <VisualLayer
            key={index}
            visual={visual}
            uid={`teduh-story-${index}`}
            className={index === current ? "ly show" : "ly"}
          />
        ))}
      </div>
      <div className="in">
        <h2 className="h2 rv" id="teduh-story-title">
          Kisah Kami
        </h2>
        <ul className="chap rv">
          {story.map(({ year, title, description }, index) => (
            <li key={index} data-active={index === current || undefined}>
              <button
                type="button"
                aria-expanded={index === current}
                onClick={() => {
                  manual.current = true;
                  setCurrent(index);
                }}
              >
                <span className="y">{year}</span>
                <span className="t">{title}</span>
              </button>
              <div className="d">
                <p>
                  {description.replace(
                    /\{(groom|bride)\}/g,
                    (_, key: "groom" | "bride") => names[key],
                  )}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
