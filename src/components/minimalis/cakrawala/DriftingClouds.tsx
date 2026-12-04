"use client";

import { useEffect, useRef } from "react";

type Puff = {
  x: number;
  y: number;
  r: number;
  v: number;
  o: number;
  parts: [number, number, number][];
};

/** Awan bergerak di langit biru — pengganti video bila video tidak tersedia. */
export function DriftingClouds({ playing }: { playing: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    const make = (left: boolean): Puff => {
      const r = 40 + Math.random() * 90;
      return {
        x: left ? -r * 2 : Math.random() * width,
        y: Math.random() * height,
        r,
        v: 0.12 + Math.random() * 0.3,
        o: 0.25 + Math.random() * 0.45,
        parts: Array.from({ length: 5 }, () => [
          (Math.random() - 0.5) * r * 1.6,
          (Math.random() - 0.5) * r * 0.5,
          r * (0.4 + Math.random() * 0.4),
        ]),
      };
    };

    function fit() {
      if (!element || !context) return;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      width = element.clientWidth;
      height = element.clientHeight;
      element.width = width * ratio;
      element.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function paint() {
      if (!context) return;
      const sky = context.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, "#1b5389");
      sky.addColorStop(0.6, "#5b9bd2");
      sky.addColorStop(1, "#cfe5f6");
      context.fillStyle = sky;
      context.fillRect(0, 0, width, height);
      for (const puff of puffs) {
        puff.x += puff.v;
        if (puff.x - puff.r * 2 > width) Object.assign(puff, make(true));
        for (const [dx, dy, rr] of puff.parts) {
          const glow = context.createRadialGradient(
            puff.x + dx,
            puff.y + dy,
            0,
            puff.x + dx,
            puff.y + dy,
            rr,
          );
          glow.addColorStop(0, `rgba(255,255,255,${puff.o})`);
          glow.addColorStop(1, "rgba(255,255,255,0)");
          context.fillStyle = glow;
          context.beginPath();
          context.arc(puff.x + dx, puff.y + dy, rr, 0, 7);
          context.fill();
        }
      }
    }

    function loop() {
      paint();
      frame = requestAnimationFrame(loop);
    }

    fit();
    const puffs = Array.from({ length: 18 }, () => make(false));
    const observer = new ResizeObserver(() => {
      fit();
      if (!frame) paint();
    });
    observer.observe(element);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (playing && !still) loop();
    else paint();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [playing]);

  return <canvas ref={canvas} aria-hidden="true" />;
}
