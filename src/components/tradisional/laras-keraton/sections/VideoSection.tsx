"use client";

import { useTemplateMediaSource } from "@/src/components/template/template-asset-gate";

import type { LarasKeratonData } from "../demo";

export function VideoSection({
  video,
  couple,
}: {
  video: LarasKeratonData["video"];
  couple: string;
}) {
  const src = useTemplateMediaSource(video.src);

  return (
    <section className="scene film" id="video" aria-labelledby="film-title">
      <div className="content">
        <header className="section-head" data-reveal="">
          <h2 id="film-title">Video prewedding</h2>
          <p>Montase foto {couple} bernuansa keraton Jawa.</p>
        </header>
        <video
          controls
          playsInline
          preload="none"
          poster={video.poster}
          aria-label={`Montase prewedding ${couple}`}
          src={src}
          data-reveal=""
        >
          <a href={video.src}>Buka video prewedding</a>
        </video>
      </div>
    </section>
  );
}
