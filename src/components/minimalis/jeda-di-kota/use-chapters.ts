import { type RefObject, useEffect, useRef } from "react";

const controls =
  "input, textarea, select, [contenteditable], video[controls], .venue-map[data-interactive]";

function canScroll(target: Element, direction: number) {
  const pane = target.closest(".chapter-pane");
  return (
    pane &&
    (direction > 0
      ? pane.scrollHeight - pane.clientHeight - pane.scrollTop > 2
      : pane.scrollTop > 2)
  );
}

/**
 * Navigasi bab mengikuti pola tema Lirih: perpindahan bab dikerjakan
 * scroll-snap bawaan browser (di sini horizontal), bab aktif dibaca lewat
 * IntersectionObserver. Wheel vertikal & keyboard hanya diterjemahkan
 * menjadi `go()` agar tetap bisa dipakai di desktop.
 */
export function useChapters(
  viewport: RefObject<HTMLElement | null>,
  track: RefObject<HTMLDivElement | null>,
  active: number,
  count: number,
  go: (position: number) => void,
  onActive: (position: number) => void,
) {
  const wheel = useRef({ time: -Infinity, used: false });

  useEffect(() => {
    const surface = viewport.current;
    const strip = track.current;
    if (!surface || !strip || typeof IntersectionObserver === "undefined")
      return;
    const items = Array.from(strip.children);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.55)
            onActive(items.indexOf(entry.target));
        }
      },
      { root: surface, threshold: [0.55] },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [onActive, track, viewport]);

  useEffect(() => {
    const surface = viewport.current;
    if (!surface || active < 0) return;
    const abort = new AbortController();
    const { signal } = abort;

    surface.addEventListener(
      "wheel",
      (event) => {
        const target = event.target;
        if (!(target instanceof Element) || event.ctrlKey) return;
        // Geseran horizontal (trackpad) ditangani scroll-snap bawaan.
        if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;

        const state = wheel.current;
        const now = performance.now();
        if (now - state.time >= 160) state.used = false;
        state.time = now;
        if (state.used) {
          event.preventDefault();
          return;
        }
        if (target.closest(controls)) return;

        const direction = Math.sign(event.deltaY);
        if (canScroll(target, direction)) return;
        event.preventDefault();
        if (Math.abs(event.deltaY) < 4) return;
        state.used = true;
        go(active + direction);
      },
      { passive: false, signal },
    );

    document.addEventListener(
      "keydown",
      (event) => {
        const target = event.target;
        if (
          !(target instanceof Element) ||
          event.defaultPrevented ||
          event.repeat ||
          event.ctrlKey ||
          event.altKey ||
          event.metaKey ||
          target.closest(controls) ||
          document.querySelector("dialog[open]")
        )
          return;
        if (event.key === "Home" || event.key === "End") {
          event.preventDefault();
          go(event.key === "Home" ? 0 : count - 1);
          return;
        }
        const direction = ["ArrowRight", "ArrowDown", "PageDown"].includes(
          event.key,
        )
          ? 1
          : ["ArrowLeft", "ArrowUp", "PageUp"].includes(event.key)
            ? -1
            : 0;
        if (
          !direction ||
          (!["ArrowRight", "ArrowLeft"].includes(event.key) &&
            canScroll(target, direction))
        )
          return;
        event.preventDefault();
        go(active + direction);
      },
      { signal },
    );

    return () => abort.abort();
  }, [active, count, go, viewport]);
}
