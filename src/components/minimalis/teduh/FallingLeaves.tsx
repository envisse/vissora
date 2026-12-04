"use client";

import { useEffect, useRef } from "react";

type Leaf = {
  x: number;
  y: number;
  s: number;
  v: number;
  a: number;
  sp: number;
  o: number;
};

/** Daun sage berguguran — pengganti video latar bila video tidak tersedia. */
export function FallingLeaves({ playing }: { playing: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    const make = (top: boolean): Leaf => ({
      x: Math.random() * width,
      y: top ? -20 : Math.random() * height,
      s: 4 + Math.random() * 7,
      v: 0.3 + Math.random() * 0.5,
      a: Math.random() * 6,
      sp: (Math.random() - 0.5) * 0.03,
      o: 0.25 + Math.random() * 0.5,
    });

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
      context.clearRect(0, 0, width, height);
      for (const leaf of leaves) {
        leaf.y += leaf.v;
        leaf.a += leaf.sp;
        leaf.x += Math.sin(leaf.y * 0.012 + leaf.s) * 0.5;
        if (leaf.y > height + 20) Object.assign(leaf, make(true));
        context.save();
        context.translate(leaf.x, leaf.y);
        context.rotate(leaf.a);
        context.scale(1, Math.abs(Math.cos(leaf.y * 0.01 + leaf.s)) * 0.6 + 0.3);
        context.fillStyle = `rgba(227,232,216,${leaf.o})`;
        context.beginPath();
        context.ellipse(0, 0, leaf.s, leaf.s * 0.7, 0, 0, 7);
        context.fill();
        context.restore();
      }
    }

    function loop() {
      paint();
      frame = requestAnimationFrame(loop);
    }

    fit();
    const leaves = Array.from({ length: 34 }, () => make(false));
    const observer = new ResizeObserver(fit);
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
