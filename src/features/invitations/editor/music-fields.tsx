"use client";

import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";

import { ClipAudio, playAudioClip } from "../components/ClipAudio";
import type { DraftAudio } from "./demo";

const maxAudioSize = 10 * 1024 * 1024;
const audioFormats = /\.(mp3|wav|m4a|aac|ogg|opus|flac|webm)$/i;
const audioAccept = "audio/*,.mp3,.wav,.m4a,.aac,.ogg,.opus,.flac,.webm";

function readDuration(src: string, signal: AbortSignal) {
  return new Promise<number>((resolve, reject) => {
    const audio = new Audio();
    const timeout = window.setTimeout(fail, 10_000);

    function cleanUp() {
      clearTimeout(timeout);
      signal.removeEventListener("abort", fail);
      audio.onloadedmetadata = null;
      audio.onerror = null;
      audio.removeAttribute("src");
      audio.load();
    }

    function fail() {
      cleanUp();
      reject(new Error("Durasi audio tidak dapat dibaca."));
    }

    audio.preload = "metadata";
    audio.onloadedmetadata = () => {
      const duration = Math.floor(audio.duration * 100) / 100;
      if (!Number.isFinite(duration) || duration <= 0) {
        fail();
        return;
      }
      cleanUp();
      resolve(duration);
    };
    audio.onerror = fail;
    signal.addEventListener("abort", fail, { once: true });
    if (signal.aborted) fail();
    else audio.src = src;
  });
}

function timestamp(seconds: number) {
  const total = Math.round(seconds * 100);
  const minutes = Math.floor(total / 6000);
  const remainder = String(Math.floor(total / 100) % 60).padStart(2, "0");
  const hundredths = String(total % 100).padStart(2, "0");
  return `${minutes}:${remainder}.${hundredths}`;
}

export function MusicFields({
  audio,
  previewOpen,
  onChange,
}: {
  audio?: DraftAudio;
  previewOpen: boolean;
  onChange: (value?: DraftAudio) => void;
}) {
  const id = useId();
  const audioRef = useRef<HTMLAudioElement>(null);
  const inspection = useRef<AbortController | null>(null);
  const [pending, setPending] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => () => inspection.current?.abort(), []);
  useEffect(() => {
    if (previewOpen) audioRef.current?.pause();
  }, [previewOpen]);

  async function selectAudio(file: File) {
    setError("");
    if (!file.size || file.size > maxAudioSize) {
      setError("Ukuran file audio maksimal 10 MB.");
      return;
    }
    if (!file.type.startsWith("audio/") && !audioFormats.test(file.name)) {
      setError("Pilih file audio, misalnya MP3, WAV, atau M4A.");
      return;
    }

    audioRef.current?.pause();
    const controller = new AbortController();
    inspection.current?.abort();
    inspection.current = controller;
    setPending(true);
    const src = URL.createObjectURL(file);
    try {
      const duration = await readDuration(src, controller.signal);
      controller.signal.throwIfAborted();
      onChange({
        src,
        name: file.name,
        duration,
        enabled: audio?.enabled ?? true,
        startAt: 0,
        endAt: duration,
      });
    } catch {
      URL.revokeObjectURL(src);
      if (!controller.signal.aborted)
        setError(
          "File audio tidak dapat dibaca. Coba gunakan MP3, WAV, atau M4A.",
        );
    } finally {
      if (!controller.signal.aborted) setPending(false);
    }
  }

  async function togglePreview() {
    const player = audioRef.current;
    if (!audio || !player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    setError("");
    try {
      await playAudioClip(player, audio, true);
    } catch {
      setError("Potongan audio belum bisa diputar.");
    }
  }

  function changeRange(key: "startAt" | "endAt", seconds: number) {
    if (!audio) return;
    audioRef.current?.pause();
    onChange({ ...audio, [key]: seconds });
  }

  const start = Math.round((audio?.startAt ?? 0) * 100);
  const end = Math.round((audio?.endAt ?? 0) * 100);
  const duration = Math.round((audio?.duration ?? 0) * 100);
  const minimumLength = Math.min(10, duration);

  return (
    <section className="space-y-5" aria-labelledby={`${id}-title`}>
      <div>
        <h3 id={`${id}-title`} className="text-lg font-bold text-brand-copy">
          Musik latar
        </h3>
        <p className="mt-1.5 text-sm text-brand-muted">
          Pilih file audio hingga 10 MB dan tentukan potongan yang ingin
          diputar.
        </p>
      </div>
      <div className="space-y-2">
        <label htmlFor={`${id}-file`} className="text-sm font-semibold">
          {audio ? "Ganti file audio" : "Unggah file audio"}
        </label>
        <Input
          id={`${id}-file`}
          type="file"
          accept={audioAccept}
          disabled={pending}
          className="h-auto min-w-0 border-brand-line bg-white p-2 text-brand-ink file:mr-3 file:cursor-pointer file:rounded-full file:bg-brand-mist file:px-3 file:text-brand-primary"
          onChange={(event) => {
            const file = event.currentTarget.files?.[0];
            event.currentTarget.value = "";
            if (file) void selectAudio(file);
          }}
        />
        {pending && (
          <p role="status" className="text-sm text-brand-muted">
            Membaca audio…
          </p>
        )}
      </div>
      {audio && (
        <div className="space-y-4 rounded-xl border border-brand-line bg-brand-mist p-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-sm font-bold wrap-anywhere">{audio.name}</p>
              <p className="mt-1 text-xs text-brand-muted">
                Durasi {timestamp(audio.duration)}
              </p>
            </div>
            <Button
              type="button"
              variant="link"
              disabled={pending}
              className="h-auto p-0 text-brand-primary"
              onClick={() => {
                audioRef.current?.pause();
                setError("");
                onChange(undefined);
              }}
            >
              Hapus audio
            </Button>
          </div>
          <label className="flex items-center gap-2.5 text-sm font-semibold">
            <input
              type="checkbox"
              className="size-4 accent-brand-primary"
              checked={audio.enabled}
              disabled={pending}
              onChange={(event) =>
                onChange({ ...audio, enabled: event.target.checked })
              }
            />
            Gunakan musik latar di undangan
          </label>
          <div className="grid gap-3">
            {(
              [
                {
                  key: "startAt",
                  label: "Mulai",
                  value: start,
                  min: 0,
                  max: end - minimumLength,
                },
                {
                  key: "endAt",
                  label: "Selesai",
                  value: end,
                  min: start + minimumLength,
                  max: duration,
                },
              ] as const
            ).map(({ key, label, value, min, max }) => (
              <label key={key} className="grid gap-1.5 text-sm font-medium">
                <span className="flex justify-between gap-3">
                  {label}
                  <span className="tabular-nums text-brand-muted">
                    {timestamp(value / 100)}
                  </span>
                </span>
                <input
                  type="range"
                  className="w-full accent-brand-primary"
                  value={value}
                  min={min}
                  max={max}
                  step={1}
                  disabled={pending || min === max}
                  aria-valuetext={timestamp(value / 100)}
                  onChange={(event) =>
                    changeRange(key, event.target.valueAsNumber / 100)
                  }
                />
              </label>
            ))}
          </div>
          <ClipAudio
            key={audio.src}
            clip={audio}
            audioRef={audioRef}
            onPlaybackChange={setPlaying}
            onError={() => setError("Potongan audio belum bisa diputar.")}
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-brand-muted">
              Durasi potongan {timestamp((end - start) / 100)}
            </p>
            <Button
              type="button"
              variant="outline"
              className="h-9 rounded-full border-brand-line bg-white text-brand-primary hover:bg-brand-mist"
              disabled={pending}
              onClick={() => void togglePreview()}
            >
              {playing ? "Jeda pratinjau" : "Putar potongan"}
            </Button>
          </div>
        </div>
      )}
      {error && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 p-3 text-sm text-destructive"
        >
          {error}
        </p>
      )}
    </section>
  );
}
