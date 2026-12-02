"use client";

import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  loadImage,
  loadStyles,
  type TemplateAssets,
  uniqueAssets,
} from "./template-assets";
import { TemplateLoadingScreen } from "./template-loading-screen";

const mediaSources = createContext<ReadonlyMap<string, string> | null>(null);

export function useTemplateMediaSource(src: string) {
  return useContext(mediaSources)?.get(src) ?? src;
}

type Props = {
  assets: TemplateAssets;
  children: ReactNode;
};

type LoadState = {
  progress: number;
  failed?: boolean;
  media?: ReadonlyMap<string, string>;
};

const initialState: LoadState = { progress: 0 };
const loadingTimeoutMs = 90_000;

export function TemplateAssetGate({ assets, children }: Props) {
  return (
    <TemplateAssetLoader key={JSON.stringify(assets)} assets={assets}>
      {children}
    </TemplateAssetLoader>
  );
}

function TemplateAssetLoader({ assets, children }: Props) {
  const [manifest] = useState(assets);
  const [state, setState] = useState(initialState);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const loadedMedia = new Map<string, string>();
    const images = uniqueAssets(manifest.images);
    const media = uniqueAssets(manifest.media);
    const fonts = uniqueAssets(manifest.fonts);
    const total = 1 + images.length + media.length + fonts.length;
    let completed = 0;
    let active = true;

    function markComplete() {
      if (!active || signal.aborted) return;
      completed += 1;
      setState({
        progress: Math.min(99, Math.floor((completed / total) * 100)),
      });
    }

    const styles = loadStyles(signal);
    const tasks = [
      styles.then(markComplete),
      ...images.map((url) => loadImage(url, signal).then(markComplete)),
      ...media.map(async (url) => {
        const response = await fetch(url, { signal });
        if (!response.ok) throw new Error("Media template gagal dimuat.");
        const blob = await response.blob();
        signal.throwIfAborted();
        if (!blob.size) throw new Error("Media template kosong.");
        loadedMedia.set(url, URL.createObjectURL(blob));
        markComplete();
      }),
      ...fonts.map(async (font) => {
        await styles;
        signal.throwIfAborted();
        const faces = await document.fonts.load(font);
        if (faces.length === 0)
          throw new Error("Font template tidak tersedia.");
        markComplete();
      }),
    ];

    function releaseMedia() {
      loadedMedia.forEach((url) => URL.revokeObjectURL(url));
      loadedMedia.clear();
    }

    function fail() {
      controller.abort();
      releaseMedia();
      if (active)
        setState((previous) => ({ progress: previous.progress, failed: true }));
    }

    const timeout = window.setTimeout(fail, loadingTimeoutMs);

    void Promise.all(tasks)
      .then(async () => {
        await document.fonts.ready;
        if (active && !signal.aborted)
          setState({ progress: 100, media: loadedMedia });
      })
      .catch(() => {
        if (!signal.aborted) fail();
      })
      .finally(() => window.clearTimeout(timeout));

    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
      releaseMedia();
    };
  }, [manifest]);

  if (!state.media) {
    return (
      <TemplateLoadingScreen
        progress={state.progress}
        failed={state.failed}
        onRetry={() => window.location.reload()}
      />
    );
  }

  return (
    <mediaSources.Provider value={state.media}>
      {children}
    </mediaSources.Provider>
  );
}
