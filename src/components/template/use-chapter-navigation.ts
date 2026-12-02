"use client";

import { type RefObject, useCallback, useEffect, useState } from "react";

function canScrollInside(target: Element, direction: number) {
  return [
    target.closest("[data-inner-scroll], #wishes-list"),
    target.closest(".chapter-content, .scroll-content"),
  ].some(
    (scroller) =>
      scroller &&
      (direction > 0
        ? scroller.scrollTop + scroller.clientHeight < scroller.scrollHeight - 2
        : scroller.scrollTop > 2),
  );
}

function scrollPosition(book: HTMLElement) {
  return Math.max(
    0,
    Math.min(
      book.children.length - 1,
      Math.round(book.scrollTop / book.clientHeight),
    ),
  );
}

export function useChapterNavigation(
  bookRef: RefObject<HTMLElement | null>,
  open: boolean,
) {
  const [active, setActive] = useState(0);

  const go = useCallback(
    (position: number, animate = true) => {
      const book = bookRef.current;
      const chapter = book?.children.item(position);
      if (!(chapter instanceof HTMLElement) || !book) return;
      const smooth =
        animate && !matchMedia("(prefers-reduced-motion: reduce)").matches;
      book.scrollTo({
        top: chapter.offsetTop,
        behavior: smooth ? "smooth" : "instant",
      });
      if (!smooth) setActive(position);
    },
    [bookRef],
  );

  useEffect(() => {
    const book = bookRef.current;
    if (!book || !open) return;
    let frame = 0;
    let wheelTotal = 0;
    let lastWheel = -Infinity;
    let wheelLock = 0;
    let wheelConsumed = false;
    let swipe:
      | { x: number; y: number; position: number; target: Element }
      | undefined;

    function handleScroll() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (book) setActive(scrollPosition(book));
      });
    }

    function handleWheel(event: WheelEvent) {
      const target = event.target;
      if (
        !book ||
        !(target instanceof Element) ||
        event.ctrlKey ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        !event.deltaY
      )
        return;
      const direction = Math.sign(event.deltaY);
      if (
        target.closest("select") ||
        canScrollInside(target, direction) ||
        !event.cancelable
      )
        return;
      event.preventDefault();
      const now = performance.now();
      const newGesture = now - lastWheel > 145;
      lastWheel = now;
      if (newGesture) wheelConsumed = false;
      if (now < wheelLock || wheelConsumed) return;
      if (newGesture || Math.sign(wheelTotal) !== direction) wheelTotal = 0;
      wheelTotal += event.deltaMode ? direction * 24 : event.deltaY;
      if (Math.abs(wheelTotal) < 22) return;
      wheelTotal = 0;
      wheelConsumed = true;
      wheelLock =
        now +
        (matchMedia("(prefers-reduced-motion: reduce)").matches ? 145 : 405);
      go(scrollPosition(book) + direction);
    }

    function startTouch(event: TouchEvent) {
      swipe = undefined;
      const target = event.target;
      const point = event.touches[0];
      if (
        !book ||
        event.touches.length !== 1 ||
        !(target instanceof Element) ||
        target.closest("input, textarea, select, video")
      )
        return;
      swipe = {
        x: point.clientX,
        y: point.clientY,
        position: scrollPosition(book),
        target,
      };
    }

    function moveTouch(event: TouchEvent) {
      if (!swipe || event.touches.length !== 1) return;
      const point = event.touches[0];
      const delta = swipe.y - point.clientY;
      if (
        Math.abs(delta) < 6 ||
        Math.abs(delta) <= Math.abs(swipe.x - point.clientX)
      )
        return;
      if (canScrollInside(swipe.target, Math.sign(delta))) {
        swipe = undefined;
      } else if (event.cancelable) {
        event.preventDefault();
      }
    }

    function endTouch(event: TouchEvent) {
      if (!swipe || event.touches.length) return;
      const start = swipe;
      swipe = undefined;
      const point = event.changedTouches[0];
      const delta = start.y - point.clientY;
      if (
        Math.abs(delta) < 22 ||
        Math.abs(delta) <= Math.abs(start.x - point.clientX)
      )
        return;
      const direction = Math.sign(delta);
      if (!canScrollInside(start.target, direction))
        go(start.position + direction);
    }

    function cancelTouch() {
      swipe = undefined;
    }

    function keyboard(event: KeyboardEvent) {
      const target = event.target;
      if (
        !book ||
        !(target instanceof Element) ||
        document.querySelector("dialog[open]") ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        target.closest("input, textarea, select, button, a, video")
      )
        return;
      const direction =
        event.key === "ArrowDown" || event.key === "PageDown"
          ? 1
          : event.key === "ArrowUp" || event.key === "PageUp"
            ? -1
            : 0;
      if (!direction || canScrollInside(target, direction)) return;
      event.preventDefault();
      go(scrollPosition(book) + direction);
    }

    book.addEventListener("scroll", handleScroll, { passive: true });
    book.addEventListener("wheel", handleWheel, { passive: false });
    book.addEventListener("touchstart", startTouch, { passive: true });
    book.addEventListener("touchmove", moveTouch, { passive: false });
    book.addEventListener("touchend", endTouch, { passive: true });
    book.addEventListener("touchcancel", cancelTouch);
    document.addEventListener("keydown", keyboard);
    return () => {
      cancelAnimationFrame(frame);
      book.removeEventListener("scroll", handleScroll);
      book.removeEventListener("wheel", handleWheel);
      book.removeEventListener("touchstart", startTouch);
      book.removeEventListener("touchmove", moveTouch);
      book.removeEventListener("touchend", endTouch);
      book.removeEventListener("touchcancel", cancelTouch);
      document.removeEventListener("keydown", keyboard);
    };
  }, [bookRef, go, open]);

  return { active, go };
}
