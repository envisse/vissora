import { useEffect, useRef, useState } from "react";

import {
  previewCouple,
  previewReady,
  type PreviewCouple,
} from "./preview-couple";

const desktopWidth = 1440;

export function TemplatePreview({
  src,
  name,
  mobile,
  couple,
}: {
  src: string;
  name: string;
  mobile: boolean;
  couple: PreviewCouple;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const iframe = useRef<HTMLIFrameElement>(null);
  const [width, setWidth] = useState(0);
  const { name: brideName, nickname: brideNickname } = couple.bride;
  const { name: groomName, nickname: groomNickname } = couple.groom;

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      setWidth(entry.contentRect.width);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function sendCouple() {
      iframe.current?.contentWindow?.postMessage(
        {
          type: previewCouple,
          couple: {
            bride: { name: brideName, nickname: brideNickname },
            groom: { name: groomName, nickname: groomNickname },
          } satisfies PreviewCouple,
        },
        window.location.origin,
      );
    }

    function syncPreview(event: MessageEvent) {
      if (
        event.origin === window.location.origin &&
        event.source === iframe.current?.contentWindow &&
        event.data === previewReady
      ) {
        sendCouple();
      }
    }

    window.addEventListener("message", syncPreview);
    sendCouple();
    return () => window.removeEventListener("message", syncPreview);
  }, [brideName, brideNickname, groomName, groomNickname]);

  // Keep desktop media queries active when the editor panel is narrower.
  const scale = mobile || !width ? 1 : Math.min(width / desktopWidth, 1);

  return (
    <div
      ref={viewport}
      className="relative min-h-0 w-full flex-1 overflow-clip"
    >
      <iframe
        ref={iframe}
        src={src}
        title={`Pratinjau tema ${name}`}
        onLoad={({ currentTarget }) => {
          const document = currentTarget.contentDocument;
          if (!document) return;

          // The iframe's document owns scrolling, including at its edges.
          document.documentElement.style.overscrollBehaviorY = "none";
          document.body.style.overscrollBehaviorY = "none";
        }}
        className={
          mobile
            ? "mx-auto block h-full w-full max-w-97.5 border-0 bg-white"
            : "absolute top-0 left-0 block origin-top-left border-0 bg-white"
        }
        style={
          mobile
            ? undefined
            : {
                width: `${100 / scale}%`,
                height: `${100 / scale}%`,
                transform: `scale(${scale})`,
              }
        }
      />
    </div>
  );
}
