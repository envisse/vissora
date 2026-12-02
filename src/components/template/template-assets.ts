export type TemplateAssets = {
  images?: readonly (string | undefined)[];
  media?: readonly (string | undefined)[];
  fonts?: readonly string[];
};

export function uniqueAssets(values: TemplateAssets["images"]) {
  return [
    ...new Set(values?.filter((value): value is string => Boolean(value))),
  ];
}

export function loadStyles(signal: AbortSignal) {
  return Promise.all(
    Array.from(
      document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]'),
    )
      .filter(
        (link) => !link.disabled && matchMedia(link.media || "all").matches,
      )
      .map((link) => {
        if (link.sheet) return Promise.resolve();

        return new Promise<void>((resolve, reject) => {
          const events = new AbortController();
          function finish(error?: Error) {
            events.abort();
            signal.removeEventListener("abort", abort);
            if (error) reject(error);
            else resolve();
          }

          function abort() {
            finish(new Error("Pemuatan stylesheet dibatalkan."));
          }

          link.addEventListener("load", () => finish(), {
            signal: events.signal,
          });
          link.addEventListener(
            "error",
            () => finish(new Error("Stylesheet gagal dimuat.")),
            {
              signal: events.signal,
            },
          );
          signal.addEventListener("abort", abort, { once: true });
          if (signal.aborted) abort();
          else if (link.sheet) finish();
        });
      }),
  );
}

export async function loadImage(src: string, signal: AbortSignal) {
  const image = new Image();
  const abort = () => image.removeAttribute("src");
  signal.addEventListener("abort", abort, { once: true });
  try {
    signal.throwIfAborted();
    image.src = src;
    await image.decode();
  } finally {
    signal.removeEventListener("abort", abort);
  }
}
