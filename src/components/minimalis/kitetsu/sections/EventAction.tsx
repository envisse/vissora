"use client";

import { type ReactNode, useContext } from "react";
import { NoticeContext } from "../notice";

export function EventAction({
  href,
  message,
  download,
  children,
}: {
  href: string;
  message: string;
  download?: string;
  children: ReactNode;
}) {
  const notify = useContext(NoticeContext);

  return (
    <a
      className={download ? "button button-dark" : "button map-button"}
      href={href}
      download={download}
      target={download ? undefined : "_blank"}
      rel={download ? undefined : "noreferrer"}
      onClick={() => notify(message)}
    >
      {children}
    </a>
  );
}
