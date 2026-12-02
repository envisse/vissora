"use client";

import { type RefObject, useEffect, useRef } from "react";

import type { AudioClip } from "../audio";

function bounds(audio: HTMLAudioElement, clip: AudioClip) {
  const duration = Number.isFinite(audio.duration) ? audio.duration : Infinity;
  const end = Math.min(clip.endAt ?? duration, duration);
  const start = clip.startAt ?? 0;
  return { start, end };
}

export async function playAudioClip(
  audio: HTMLAudioElement,
  clip: AudioClip,
  restart = false,
) {
  const { start, end } = bounds(audio, clip);
  if (start >= end) throw new Error("Rentang audio berada di luar durasi.");
  if (restart || audio.currentTime < start || audio.currentTime >= end)
    audio.currentTime = start;
  return audio.play();
}

export function ClipAudio({
  clip,
  audioRef,
  loop = false,
  onPlaybackChange,
  onError,
}: {
  clip: AudioClip;
  audioRef: RefObject<HTMLAudioElement | null>;
  loop?: boolean;
  onPlaybackChange?: (playing: boolean) => void;
  onError?: () => void;
}) {
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const fullTrack = !clip.startAt && clip.endAt === undefined;

  function clearTimer() {
    clearTimeout(timeout.current);
  }

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      clearTimeout(timeout.current);
      audio?.pause();
    };
  }, [audioRef]);

  function finish(audio: HTMLAudioElement) {
    clearTimer();
    if (loop && !fullTrack) {
      void playAudioClip(audio, clip, true).catch(() => {
        onPlaybackChange?.(false);
        onError?.();
      });
    } else {
      audio.pause();
      onPlaybackChange?.(false);
    }
  }

  function checkEnd(audio: HTMLAudioElement) {
    clearTimer();
    if (audio.paused || audio.seeking) return;
    const { start, end } = bounds(audio, clip);
    if (start >= end) {
      audio.pause();
      onError?.();
      return;
    }
    if (clip.endAt === undefined) return;
    const remaining = end - audio.currentTime;
    if (remaining <= 0) {
      finish(audio);
      return;
    }
    timeout.current = setTimeout(
      () => checkEnd(audio),
      Math.max(25, remaining * 1000),
    );
  }

  return (
    <audio
      ref={audioRef}
      src={clip.src}
      preload={fullTrack ? "none" : "metadata"}
      loop={loop && fullTrack}
      onPlaying={(event) => {
        onPlaybackChange?.(true);
        checkEnd(event.currentTarget);
      }}
      onPause={() => {
        clearTimer();
        onPlaybackChange?.(false);
      }}
      onWaiting={clearTimer}
      onSeeked={(event) => checkEnd(event.currentTarget)}
      onTimeUpdate={(event) => {
        const audio = event.currentTarget;
        if (
          !audio.paused &&
          !audio.seeking &&
          clip.endAt !== undefined &&
          audio.currentTime >= bounds(audio, clip).end
        )
          finish(audio);
      }}
      onEnded={(event) => finish(event.currentTarget)}
      onError={() => {
        clearTimer();
        onPlaybackChange?.(false);
        onError?.();
      }}
    />
  );
}
