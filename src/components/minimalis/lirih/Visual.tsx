import Image from "next/image";

import type { Visual } from "./demo";
import { drawScene } from "./scenes";

/**
 * Lapisan latar: foto lokal bila `visual` berupa path, selain itu scene SVG
 * generatif. `uid` harus unik di halaman.
 */
export function VisualLayer({
  visual,
  uid,
  className = "ly",
}: {
  visual: Visual;
  uid: string;
  className?: string;
}) {
  if (visual.startsWith("/"))
    return (
      <div className={className}>
        <Image
          src={visual}
          alt=""
          fill
          sizes="(min-width: 1024px) 46vw, 480px"
          unoptimized
        />
      </div>
    );

  return (
    <div
      className={className}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: drawScene(visual, uid) }}
    />
  );
}
