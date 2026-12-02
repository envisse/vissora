import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { getAccountProfile } from "@/lib/auth/account";
import { getCheckoutReturnPath } from "@/lib/auth/checkout-return";
import { HeartIcon } from "@/src/components/ui/heroicons";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Masuk | Vissora" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const returnPath = getCheckoutReturnPath((await searchParams).next);
  if (await getAccountProfile()) redirect(returnPath ?? "/account");

  return (
    <main
      lang="id"
      className="grid h-dvh shrink-0 grid-rows-[minmax(0,1fr)] overflow-hidden bg-white font-sans text-auth-ink lg:grid-cols-[48.25%_1fr]"
    >
      <aside className="hidden min-h-0 flex-col justify-between gap-5 bg-linear-to-br from-auth-gradient-start via-auth-gradient-mid to-auth-gradient-end px-10 py-6 text-white lg:flex xl:px-16 2xl:px-[4.5rem] [@media(min-height:56rem)]:gap-12 [@media(min-height:56rem)]:py-14">
        <div>
          <span className="inline-flex items-center gap-2 font-bold text-4xl tracking-tight">
            <HeartIcon className="size-[1.15em]" />
            vissora
          </span>
        </div>

        <div className="space-y-4 [@media(min-height:56rem)]:space-y-7">
          <p className="text-xs uppercase text-blue-100/85">
            Cerita kalian masih berlanjut
          </p>
          <p className="max-w-xl text-5xl leading-tight font-normal whitespace-pre-line xl:text-6xl 2xl:text-[4rem]">
            {"Cerita bahagia\nkalian, masih\nberlanjut."}
          </p>
          <p className="max-w-[26rem] pt-3 text-lg leading-relaxed text-blue-100 xl:text-xl">
            Lanjutkan undanganmu, rapikan detailnya, lalu ajak orang-orang
            tersayang ikut merayakan hari yang kamu tunggu.
          </p>
        </div>

        <div className="space-y-4 text-blue-100">
          <p className="text-base">Cara sederhanamu, berbagi bahagia.</p>
          <p className="text-[0.7rem] uppercase text-blue-100/80">
            Dibuat dengan hati, untuk cerita kalian.
          </p>
        </div>
      </aside>

      <div className="flex min-h-0 min-w-0 flex-col items-center gap-2.5 overflow-y-auto overscroll-y-contain px-5 py-3 sm:px-10 [@media(min-height:48rem)]:gap-4 [@media(min-height:56rem)]:gap-10 [@media(min-height:56rem)]:py-14">
        <div className="flex w-full flex-1 justify-center">
          <section
            aria-labelledby="auth-title"
            className="my-auto w-full max-w-md motion-safe:animate-ui-enter"
          >
            <header className="mb-3 space-y-1 [@media(min-height:48rem)]:mb-4 [@media(min-height:56rem)]:mb-9 [@media(min-height:56rem)]:space-y-2">
              <p className="text-xs font-semibold uppercase text-auth-accent">
                Masuk akun
              </p>
              <h1
                id="auth-title"
                className="text-2xl font-bold tracking-tight [@media(min-height:48rem)]:text-3xl [@media(min-height:56rem)]:text-[2.125rem]"
              >
                Senang ketemu lagi.
              </h1>
              <p className="text-sm text-auth-muted [@media(min-height:56rem)]:text-lg">
                Yuk, lanjut bikin cerita bahagiamu.
              </p>
            </header>
            <LoginForm returnPath={returnPath} />
            <div>
              <p className="mt-3 flex flex-wrap justify-center gap-x-2.5 gap-y-1 text-center text-sm text-auth-muted [@media(min-height:56rem)]:mt-7 [@media(min-height:56rem)]:text-base">
                Belum punya akun?
                <Link
                  href="/signup"
                  className="rounded-sm font-semibold text-auth-accent hover:text-auth-ink hover:underline focus-visible:ring-2 focus-visible:ring-auth-accent focus-visible:outline-none motion-safe:transition-colors motion-safe:duration-200"
                >
                  Daftar, yuk
                </Link>
              </p>
            </div>
          </section>
        </div>

        <footer className="shrink-0 text-center text-xs text-auth-muted [@media(max-height:32rem)]:hidden [@media(min-height:56rem)]:text-sm">
          © {new Date().getFullYear()} Vissora
        </footer>
      </div>
    </main>
  );
}
