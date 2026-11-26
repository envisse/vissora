import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/src/components/ui/button";
import { ArrowLeftIcon, HeartIcon } from "@/src/components/ui/heroicons";
import { TextField } from "@/src/components/ui/text-field";

export const metadata: Metadata = { title: "Daftar | Vissora" };

const controlHeight =
  "h-10 [@media(min-height:48rem)]:h-12 [@media(min-height:70rem)]:h-14";

const inputStyle = `${controlHeight} rounded-xl border-auth-line bg-white px-4 text-auth-ink placeholder:text-auth-placeholder focus-visible:ring-auth-accent sm:text-base`;

const fieldStyle = "gap-1 [@media(min-height:70rem)]:gap-2";
const labelStyle =
  "text-sm leading-4 font-normal [@media(min-height:70rem)]:text-base [@media(min-height:70rem)]:leading-5";

const checkboxStyle =
  "size-5 shrink-0 appearance-none rounded-md border border-auth-line bg-white accent-auth-accent checked:appearance-auto focus-visible:ring-2 focus-visible:ring-auth-accent focus-visible:outline-none motion-safe:transition-[background-color,border-color,box-shadow] motion-safe:duration-200 forced-colors:appearance-auto";

export default function SignupPage() {
  return (
    <main
      lang="id"
      className="grid h-dvh shrink-0 grid-rows-[minmax(0,1fr)] overflow-hidden bg-white font-sans text-auth-ink lg:grid-cols-[48.25%_1fr]"
    >
      <aside className="hidden min-h-0 flex-col justify-between gap-5 bg-linear-to-br from-auth-gradient-start via-auth-gradient-mid to-auth-gradient-end px-10 py-6 text-white lg:flex xl:px-16 2xl:px-[4.5rem] [@media(min-height:70rem)]:gap-12 [@media(min-height:70rem)]:py-14">
        <div>
          <span className="inline-flex items-center gap-2 font-bold text-4xl tracking-tight">
            <HeartIcon className="size-[1.15em]" />
            vissora
          </span>
        </div>

        <div className="space-y-4 [@media(min-height:70rem)]:space-y-7">
          <p className="text-xs uppercase text-blue-100/85">
            Satu akun, semua cerita kalian
          </p>
          <p className="max-w-xl text-5xl leading-tight font-normal whitespace-pre-line xl:text-6xl 2xl:text-[4rem]">
            {"Bahagia dimulai\ndari kenalan\ndulu."}
          </p>
          <p className="max-w-[26rem] pt-3 text-lg leading-relaxed text-blue-100 xl:text-xl">
            Bikin akun, pilih tema, lalu ceritakan hari spesialmu. Kami bantu
            pelan-pelan, sampai undangannya siap dibagikan.
          </p>
        </div>

        <div className="space-y-4 text-blue-100">
          <p className="text-base">Cara sederhanamu, berbagi bahagia.</p>
          <p className="text-[0.7rem] uppercase text-blue-100/80">
            Dibuat dengan hati, untuk cerita kalian.
          </p>
        </div>
      </aside>

      <div className="flex min-h-0 min-w-0 flex-col items-center gap-2.5 overflow-y-auto overscroll-y-contain px-5 py-3 sm:px-10 [@media(max-height:36rem)]:gap-2 [@media(max-height:36rem)]:py-2 [@media(min-height:48rem)]:gap-4 [@media(min-height:70rem)]:gap-10 [@media(min-height:70rem)]:py-14">
        <div className="flex w-full flex-1 justify-center">
          <section
            aria-labelledby="auth-title"
            className="my-auto w-full max-w-md motion-safe:animate-ui-enter"
          >
            <header className="mb-3 space-y-1 [@media(min-height:48rem)]:mb-4 [@media(min-height:70rem)]:mb-9 [@media(min-height:70rem)]:space-y-2">
              <p className="hidden text-xs font-semibold uppercase text-auth-accent [@media(min-height:42rem)]:block">
                Buat akun
              </p>
              <h1
                id="auth-title"
                className="text-2xl font-bold tracking-tight [@media(min-height:48rem)]:text-3xl [@media(min-height:70rem)]:text-[2.125rem]"
              >
                Kenalan dulu, yuk.
              </h1>
              <p className="text-sm text-auth-muted [@media(max-height:36rem)]:hidden [@media(min-height:70rem)]:text-lg">
                Satu langkah kecil untuk hari besar kalian.
              </p>
            </header>
            <div>
              <Button
                type="button"
                variant="outline"
                disabled
                className={`${controlHeight} w-full gap-3.5 rounded-xl border-auth-line bg-white text-base font-normal text-auth-ink disabled:opacity-100`}
              >
                <Image
                  src="https://developers.google.com/static/identity/images/g-logo.png"
                  alt=""
                  width={20}
                  height={20}
                  unoptimized
                />
                Daftar dengan Google
              </Button>

              <div className="my-2 flex items-center gap-5 text-sm leading-4 text-auth-muted [@media(min-height:70rem)]:my-7">
                <span aria-hidden="true" className="h-px flex-1 bg-auth-line" />
                <span>atau pakai email</span>
                <span aria-hidden="true" className="h-px flex-1 bg-auth-line" />
              </div>

              <div className="grid gap-2 sm:[@media(max-height:38rem)]:grid-cols-2 [@media(min-height:70rem)]:gap-4">
                <TextField
                  label="Nama lengkap"
                  fieldClassName={fieldStyle}
                  labelClassName={labelStyle}
                  id="auth-signup-name"
                  autoComplete="name"
                  placeholder="Mau dipanggil siapa?"
                  className={inputStyle}
                />
                <TextField
                  label="Email"
                  fieldClassName={fieldStyle}
                  labelClassName={labelStyle}
                  id="auth-signup-email"
                  type="email"
                  autoComplete="email"
                  placeholder="nama@email.com"
                  className={inputStyle}
                />
                <TextField
                  label="Password"
                  fieldClassName={fieldStyle}
                  labelClassName={labelStyle}
                  id="auth-signup-password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Buat password, min. 8 karakter"
                  className={inputStyle}
                  toggleClassName="text-auth-muted hover:bg-auth-line/50 hover:text-auth-ink focus-visible:ring-auth-accent"
                />
                <TextField
                  label="Konfirmasi password"
                  fieldClassName={fieldStyle}
                  labelClassName={labelStyle}
                  id="auth-signup-password-confirmation"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Ulangi password kamu"
                  className={inputStyle}
                  toggleClassName="text-auth-muted hover:bg-auth-line/50 hover:text-auth-ink focus-visible:ring-auth-accent"
                />
              </div>
              <div className="mt-3 max-w-xs [@media(min-height:70rem)]:mt-6">
                <label className="flex items-start gap-2.5 text-xs leading-4 text-auth-muted [@media(min-height:70rem)]:text-sm [@media(min-height:70rem)]:leading-relaxed">
                  <input type="checkbox" className={checkboxStyle} />
                  <span>
                    Aku setuju dengan{" "}
                    <span className="text-auth-accent">
                      Syarat &amp; Ketentuan
                    </span>{" "}
                    dan{" "}
                    <span className="text-auth-accent">Kebijakan Privasi</span>.
                  </span>
                </label>
              </div>
              <Button
                type="button"
                variant="default"
                disabled
                className={`${controlHeight} mt-3 w-full rounded-xl bg-auth-accent text-base font-semibold text-white hover:bg-auth-accent/90 focus-visible:ring-auth-accent disabled:pointer-events-auto disabled:cursor-not-allowed disabled:opacity-100 [@media(min-height:70rem)]:mt-6`}
              >
                Buat akun
              </Button>

              <p className="mt-3 flex flex-wrap justify-center gap-x-2.5 gap-y-1 text-center text-sm text-auth-muted [@media(min-height:70rem)]:mt-7 [@media(min-height:70rem)]:text-base">
                Udah punya akun?
                <Link
                  href="/login"
                  className="rounded-sm font-semibold text-auth-accent hover:text-auth-ink hover:underline focus-visible:ring-2 focus-visible:ring-auth-accent focus-visible:outline-none motion-safe:transition-colors motion-safe:duration-200"
                >
                  Masuk aja
                </Link>
              </p>
            </div>
          </section>
        </div>

        <footer className="shrink-0 text-center text-xs text-auth-muted [@media(max-height:39rem)]:hidden [@media(min-height:70rem)]:text-sm">
          © {new Date().getFullYear()} Vissora
        </footer>
      </div>
    </main>
  );
}
