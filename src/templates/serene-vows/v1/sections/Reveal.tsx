"use client";

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";

import styles from "../styles.module.css";

export function Reveal({
  children,
  delay = 0,
  from = "bottom",
  className,
}: {
  children: ReactNode;
  delay?: number;
  from?: "top" | "bottom";
  className?: string;
}) {
  const element = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = element.current;
    if (!target) return;
    if (typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      setVisible(true);
      observer.disconnect();
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={element}
      className={cn(className, visible ? styles.enter : styles.waiting)}
      style={
        {
          "--reveal-delay": `${delay}ms`,
          "--reveal-offset": from === "top" ? "-3.5rem" : "3.5rem",
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
