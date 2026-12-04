import Image from "next/image";

import type { Visual } from "./demo";
import { drawScene } from "./scenes";

/**
 * Lapisan latar: foto bila tersedia, selain itu scene generatif. Scene
 * dirender dua versi (potret & lebar) yang dipilih lewat CSS breakpoint web.
 * `uid` harus unik di halaman.
 */
export function VisualLayer({
  visual,
  uid,
  className = "ly",
  photo = visual.photo,
  narrow = false,
}: {
  visual: Visual;
  uid: string;
  className?: string;
  photo?: string;
  narrow?: boolean;
}) {
  if (photo)
    return (
      <div className={className}>
        <Image src={photo} alt="" fill sizes="100vw" unoptimized />
      </div>
    );

  return (
    <div className={className} aria-hidden="true">
      <div
        className="sc-n"
        dangerouslySetInnerHTML={{ __html: drawScene(visual.scene, uid) }}
      />
      {!narrow && (
        <div
          className="sc-w"
          dangerouslySetInnerHTML={{
            __html: drawScene(visual.scene, uid, true),
          }}
        />
      )}
    </div>
  );
}
