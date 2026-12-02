"use client";

import { useLinkStatus } from "next/link";

import { ArrowPathIcon } from "@/src/components/ui/heroicons";

export function FilterPending() {
  const { pending } = useLinkStatus();

  return (
    <span
      data-catalog-pending={pending ? "" : undefined}
      className="inline-flex size-4 shrink-0 items-center justify-center"
    >
      {pending && (
        <>
          <ArrowPathIcon
            aria-hidden="true"
            className="size-4 text-brand-primary motion-safe:animate-spin"
          />
          <span role="status" className="sr-only">
            Memperbarui hasil filter…
          </span>
        </>
      )}
    </span>
  );
}
