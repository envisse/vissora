import { ArrowPathIcon } from "@/src/components/ui/heroicons";

import { CatalogCardSkeletons } from "./catalog-card-skeletons";
import { CatalogShell } from "./catalog-shell";

export default function Loading() {
  return (
    <CatalogShell>
      <div
        className="mt-7 flex items-center gap-3 rounded-3xl border border-brand-line bg-white p-4 text-sm font-semibold sm:p-6"
        role="status"
      >
        <ArrowPathIcon
          aria-hidden="true"
          className="size-5 shrink-0 text-brand-primary motion-safe:animate-spin"
        />
        Memuat template undangan…
      </div>

      <CatalogCardSkeletons className="mt-8" />
    </CatalogShell>
  );
}
