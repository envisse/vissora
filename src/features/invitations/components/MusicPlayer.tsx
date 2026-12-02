"use client";

import { type RefObject, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { useTemplateMediaSource } from "@/src/components/template/template-asset-gate";
import { Button } from "@/src/components/ui/button";
import {
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
} from "@/src/components/ui/heroicons";

import type { AudioClip } from "../audio";
import { ClipAudio, playAudioClip } from "./ClipAudio";

export function MusicPlayer({
  clip,
  audioRef,
  className,
}: {
  clip: AudioClip;
  audioRef?: RefObject<HTMLAudioElement | null>;
  className?: string;
}) {
  const src = useTemplateMediaSource(clip.src);
  return (
    <MusicToggle
      key={JSON.stringify(clip)}
      clip={{ ...clip, src }}
      audioRef={audioRef}
      className={className}
    />
  );
}

function MusicToggle({
  clip,
  audioRef,
  className,
}: {
  clip: AudioClip;
  audioRef?: RefObject<HTMLAudioElement | null>;
  className?: string;
}) {
  const localRef = useRef<HTMLAudioElement>(null);
  const ref = audioRef ?? localRef;
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");

  async function toggle() {
    const audio = ref.current;
    if (!audio) return;
    setError("");
    if (!audio.paused) {
      audio.pause();
      return;
    }
    try {
      await playAudioClip(audio, clip);
    } catch {
      setError("Musik belum bisa diputar.");
    }
  }

  return (
    <div className={cn("fixed bottom-5 left-5 z-50", className)}>
      <ClipAudio
        clip={clip}
        audioRef={ref}
        loop
        onPlaybackChange={setPlaying}
        onError={() => setError("Musik belum bisa diputar.")}
      />
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={toggle}
        aria-label="Musik latar"
        aria-pressed={playing}
        title={playing ? "Matikan musik" : "Hidupkan musik"}
        className="size-11 rounded-full! border-0 bg-white text-slate-600! shadow-lg hover:bg-slate-100 hover:text-slate-900!"
      >
        {playing ? (
          <SpeakerWaveIcon className="size-5" />
        ) : (
          <SpeakerXMarkIcon className="size-5" />
        )}
      </Button>
      <span role="status" className="sr-only">
        {error}
      </span>
    </div>
  );
}
