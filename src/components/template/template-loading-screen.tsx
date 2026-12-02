import { Button } from "@/src/components/ui/button";
import { HeartIcon } from "@/src/components/ui/heroicons";
import { Progress } from "@/src/components/ui/progress";

export function TemplateLoadingScreen({
  progress = 0,
  failed = false,
  onRetry,
}: {
  progress?: number;
  failed?: boolean;
  onRetry?: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto overscroll-contain bg-brand-mist p-6 text-brand-ink">
      <div className="grid w-full max-w-xs justify-items-center gap-4 text-center">
        <span className="grid size-12 place-items-center rounded-2xl bg-white text-brand-primary">
          <HeartIcon className="size-6" />
        </span>
        <p className="text-base font-semibold">Menyiapkan template</p>
        <Progress
          value={progress}
          aria-label="Aset template yang sudah dimuat"
        />
        <p className="text-sm font-semibold text-brand-primary tabular-nums">
          {progress}%
        </p>
        {failed && (
          <>
            <p
              role="alert"
              className="text-sm leading-relaxed text-brand-muted"
            >
              Ada aset template yang belum bisa dimuat. Coba lagi.
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={onRetry}
              className="rounded-full border-brand-line bg-white text-brand-primary"
            >
              Coba lagi
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
