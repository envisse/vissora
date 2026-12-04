"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  r: number;
  v: number;
  a: number;
  s: number;
};

/** Partikel cahaya gading yang melayang naik (pengganti video latar). */
export function GlowCanvas() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let particles: Particle[] = [];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");

    const make = (): Particle => ({
      x: Math.random() * width,
      y: height + Math.random() * height,
      r: Math.random() * 3 + 0.6,
      v: Math.random() * 0.35 + 0.12,
      a: Math.random() * 0.5 + 0.2,
      s: Math.random() * Math.PI * 2,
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
      for (const p of particles) {
        p.y -= p.v;
        p.s += 0.01;
        p.x += Math.sin(p.s) * 0.25;
        if (p.y < -10) Object.assign(p, make(), { y: height + 10 });
        context.beginPath();
        context.fillStyle = `rgba(239,230,214,${p.a * (0.6 + 0.4 * Math.sin(p.s * 2))})`;
        context.shadowColor = "rgba(239,230,214,.8)";
        context.shadowBlur = p.r * 4;
        context.arc(p.x, p.y, p.r, 0, 7);
        context.fill();
      }
    }

    function loop() {
      paint();
      frame = requestAnimationFrame(loop);
    }

    function sync() {
      cancelAnimationFrame(frame);
      frame = 0;
      if (reduced.matches || document.hidden) paint();
      else loop();
    }

    fit();
    particles = Array.from({ length: 70 }, () =>
      Object.assign(make(), { y: Math.random() * height }),
    );
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return <canvas ref={canvas} className="glow" aria-hidden="true" />;
}
