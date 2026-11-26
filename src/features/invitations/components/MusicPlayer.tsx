"use client";

import { type RefObject, useState } from "react";
import { Button } from "@/src/components/ui/button";
import {
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
} from "@/src/components/ui/heroicons";

export function MusicPlayer({
  src,
  audioRef,
}: {
  src: string;
  audioRef: RefObject<HTMLAudioElement | null>;
}) {
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    setError("");
    if (!audio.paused) {
      audio.pause();
      return;
    }
    try {
      await audio.play();
    } catch {
      setError("Musik belum bisa diputar.");
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={src}
        preload="none"
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <div className="fixed bottom-5 left-5 z-50 flex max-w-[calc(100%-2.5rem)] items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={toggle}
          aria-label={playing ? "Jeda musik" : "Putar musik"}
          className="size-9 rounded-full border-0 bg-white text-slate-500 shadow-lg hover:bg-slate-100 hover:text-slate-700"
        >
          {playing ? (
            <SpeakerWaveIcon className="size-4" />
          ) : (
            <SpeakerXMarkIcon className="size-4" />
          )}
        </Button>
        {error && (
          <span
            role="status"
            className="rounded-full bg-white px-3 py-1 text-sm text-stone-800"
          >
            {error}
          </span>
        )}
      </div>
    </>
  );
}
