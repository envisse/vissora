import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { AppBar } from "@/src/components/layout/app-bar";
import { BottomBar } from "@/src/components/layout/bottom-bar";
import { ArrowLeftIcon } from "@/src/components/ui/heroicons";

export function CatalogShell({
  profile,
  children,
}: {
  profile?: ComponentProps<typeof AppBar>["profile"];
  children: ReactNode;
}) {
  return (
    <div lang="id" className="min-h-svh bg-brand-page font-sans text-brand-ink">
      <AppBar profile={profile} />

      <main className="mx-auto min-h-[65svh] w-full max-w-7xl px-5 pt-28 pb-14 sm:px-8 sm:pt-36 sm:pb-20 lg:px-5">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-sm text-sm font-medium text-brand-copy hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
        >
          <ArrowLeftIcon aria-hidden="true" className="size-4" />
          Balik ke beranda
        </Link>

        <h1 className="mt-5 text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
          Katalog template undangan
        </h1>
        <p className="mt-2 max-w-2xl text-brand-muted sm:text-lg">
          Pilih tema undangan sesuai gaya dan anggaran kalian.
        </p>

        {children}
      </main>

      <BottomBar className="border-t border-brand-line" />
    </div>
  );
}
