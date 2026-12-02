import { type RefObject, useEffect } from "react";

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

export function useChapters(
  viewport: RefObject<HTMLElement | null>,
  track: RefObject<HTMLDivElement | null>,
  active: number,
  count: number,
  go: (position: number) => void,
) {
  useEffect(() => {
    const surface = viewport.current;
    const strip = track.current;
    if (!surface || !strip || active < 0) return;
    const pane = strip.children.item(active);
    const abort = new AbortController();
    const { signal } = abort;
    let wheelTime = -Infinity;
    let usedWheel = false;
    let x = 0;
    let y = 0;
    let gesture:
      | { id: number; x: number; y: number; axis?: "x" | "y"; offset: number }
      | undefined;

    function panMode() {
      if (!(pane instanceof HTMLElement) || !pane.matches(".chapter-pane"))
        return;
      const overflow = pane.scrollHeight - pane.clientHeight;
      if (overflow <= 2) delete pane.dataset.verticalPan;
      else
        pane.dataset.verticalPan =
          pane.scrollTop <= 2
            ? "down"
            : overflow - pane.scrollTop <= 2
              ? "up"
              : "both";
    }

    const observer = new ResizeObserver(panMode);
    observer.observe(surface);
    if (pane?.firstElementChild) observer.observe(pane.firstElementChild);
    pane?.addEventListener("scroll", panMode, { passive: true, signal });
    panMode();

    surface.addEventListener(
      "wheel",
      (event) => {
        const target = event.target;
        if (
          !(target instanceof Element) ||
          event.ctrlKey ||
          (!event.deltaX && !event.deltaY)
        )
          return;

        const now = performance.now();
        if (now - wheelTime >= 160) {
          usedWheel = false;
          x = 0;
          y = 0;
        }
        wheelTime = now;
        if (usedWheel) {
          event.preventDefault();
          return;
        }
        if (target.closest(controls)) return;

        const factor =
          event.deltaMode === 1
            ? 16
            : event.deltaMode === 2
              ? surface.clientHeight
              : 1;
        x += event.deltaX * factor;
        y += event.deltaY * factor;
        const horizontal = Math.abs(x) > Math.abs(y);
        const distance = horizontal ? x : y;
        const direction = Math.sign(distance);
        if (!horizontal && canScroll(target, direction)) return;
        event.preventDefault();
        if (Math.abs(distance) < 5) return;

        usedWheel = true;
        go(active + direction);
      },
      { passive: false, signal },
    );

    surface.addEventListener(
      "pointerdown",
      (event) => {
        const target = event.target;
        if (
          event.pointerType === "mouse" ||
          !event.isPrimary ||
          !(target instanceof Element) ||
          target.closest(controls)
        )
          return;
        gesture = {
          id: event.pointerId,
          x: event.clientX,
          y: event.clientY,
          offset: 0,
        };
      },
      { signal },
    );

    surface.addEventListener(
      "pointermove",
      (event) => {
        if (!gesture || gesture.id !== event.pointerId) return;
        const dx = event.clientX - gesture.x;
        const dy = event.clientY - gesture.y;
        if (!gesture.axis) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) < 5) return;
          const horizontal = Math.abs(dx) >= Math.abs(dy);
          if (
            !horizontal &&
            event.target instanceof Element &&
            canScroll(event.target, -Math.sign(dy))
          ) {
            gesture = undefined;
            return;
          }
          gesture.axis = horizontal ? "x" : "y";
          surface.setPointerCapture(event.pointerId);
          const transform = getComputedStyle(strip).transform;
          gesture.offset =
            new DOMMatrixReadOnly(transform === "none" ? undefined : transform)
              .m41 +
            active * surface.clientWidth;
          strip.dataset.dragging = "";
        }

        const distance = gesture.axis === "x" ? dx : dy;
        const next = active - Math.sign(distance);
        const offset =
          Math.min(surface.clientWidth * 0.55, Math.abs(distance)) *
          Math.sign(distance);
        strip.style.setProperty(
          "--drag-offset",
          `${gesture.offset + offset * (next >= 0 && next < count ? 1 : 0.22)}px`,
        );
      },
      { signal },
    );

    function finish(event: PointerEvent) {
      if (!gesture || gesture.id !== event.pointerId) return;
      const { axis, x, y } = gesture;
      gesture = undefined;
      if (!axis || !strip) return;
      delete strip.dataset.dragging;
      strip.style.removeProperty("--drag-offset");
      const distance = axis === "x" ? event.clientX - x : event.clientY - y;
      if (event.type === "pointerup" && Math.abs(distance) >= 12)
        go(active - Math.sign(distance));
    }

    for (const name of [
      "pointerup",
      "pointercancel",
      "lostpointercapture",
    ] as const) {
      surface.addEventListener(name, finish, { signal });
    }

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

    return () => {
      observer.disconnect();
      abort.abort();
    };
  }, [active, count, go, track, viewport]);
}
