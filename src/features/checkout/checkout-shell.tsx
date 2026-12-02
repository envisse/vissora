"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { createContext, type ReactNode, useContext } from "react";

import {
  ArrowLeftIcon,
  CheckIcon,
  HeartIcon,
} from "@/src/components/ui/heroicons";
import { cn } from "@/lib/utils";

import type { CheckoutTemplate } from "./model";

const templateContext = createContext<CheckoutTemplate | null>(null);
const steps = ["Detail pesanan", "Bayar QRIS", "Selesai"];

export function useCheckoutTemplate() {
  const template = useContext(templateContext);
  if (!template) throw new Error("Template checkout tidak tersedia.");
  return template;
}

export function CheckoutShell({
  template,
  children,
}: {
  template: CheckoutTemplate;
  children: ReactNode;
}) {
  const segment = useSelectedLayoutSegment();
  const step = segment === "selesai" ? 2 : segment === "qris" ? 1 : 0;

  return (
    <templateContext.Provider value={template}>
      <div
        lang="id"
        className="flex min-h-dvh flex-col bg-linear-to-b from-brand-ice via-brand-mist to-slate-50 text-auth-ink"
      >
        <header className="border-b border-auth-line bg-white">
          <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:min-h-20 sm:px-8 lg:px-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-auth-ink sm:text-3xl"
            >
              <HeartIcon className="size-7 text-auth-accent" />
              vissora
            </Link>
            {step === 0 && (
              <Link
                href="/#tema"
                className="flex items-center gap-2 text-sm text-brand-muted hover:text-auth-accent sm:text-base"
              >
                <ArrowLeftIcon className="size-4 shrink-0" />
                Kembali ke template
              </Link>
            )}
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl flex-1 px-5 pt-7 pb-12 sm:px-8 sm:pt-10 lg:px-12">
          <ol
            aria-label="Tahapan checkout"
            className="mx-auto mb-8 flex w-full max-w-xl items-start justify-center gap-2 sm:mb-10 sm:items-center sm:gap-3"
          >
            {steps.map((label, index) => (
              <li
                key={label}
                aria-current={index === step ? "step" : undefined}
                className={cn(
                  "flex flex-1 flex-col items-center gap-1.5 text-center text-xs text-brand-muted sm:flex-initial sm:flex-row sm:gap-2.5 sm:text-sm",
                  index === step && "font-bold text-auth-ink",
                  index < steps.length - 1 &&
                    "sm:after:ml-1 sm:after:h-px sm:after:w-8 sm:after:bg-auth-line lg:after:w-12",
                )}
              >
                <span
                  className={cn(
                    "grid size-7 shrink-0 place-items-center rounded-full bg-brand-mist font-semibold",
                    index < step && "bg-brand-ice text-auth-accent",
                    index === step && "bg-auth-accent text-white",
                  )}
                >
                  {index < step ? <CheckIcon className="size-4" /> : index + 1}
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ol>
          {children}
        </main>
        <footer className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-auth-line py-5 text-xs text-brand-muted sm:text-sm">
            <span>© {new Date().getFullYear()} Vissora</span>
            <Link
              href="/account#undangan"
              className="text-auth-accent hover:underline"
            >
              Undangan saya
            </Link>
          </div>
        </footer>
      </div>
    </templateContext.Provider>
  );
}
