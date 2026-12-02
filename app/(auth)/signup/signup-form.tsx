"use client";

import Image from "next/image";
import { useActionState, useEffect, useId, useRef, useState } from "react";

import {
  signUp,
  signUpWithGoogle,
  type AuthFormState,
} from "@/lib/auth/actions";
import { Button } from "@/src/components/ui/button";
import { HeartIcon } from "@/src/components/ui/heroicons";
import { TextField } from "@/src/components/ui/text-field";

const controlHeight =
  "h-10 [@media(min-height:48rem)]:h-12 [@media(min-height:70rem)]:h-14";

const inputStyle = `${controlHeight} rounded-xl border-auth-line bg-white px-4 text-auth-ink placeholder:text-auth-placeholder focus-visible:ring-auth-accent sm:text-base`;

const fieldStyle = "gap-1 [@media(min-height:70rem)]:gap-2";
const labelStyle =
  "text-sm leading-4 font-normal [@media(min-height:70rem)]:text-base [@media(min-height:70rem)]:leading-5";

const checkboxStyle =
  "size-5 shrink-0 appearance-none rounded-md border border-auth-line bg-white accent-auth-accent checked:appearance-auto focus-visible:ring-2 focus-visible:ring-auth-accent focus-visible:outline-none motion-safe:transition-[background-color,border-color,box-shadow] motion-safe:duration-200 forced-colors:appearance-auto";

const initialState: AuthFormState = {};
const feedbackStyle =
  "mt-3 text-sm text-destructive motion-safe:animate-ui-enter";

export function SignupForm() {
  const [emailState, emailAction, emailPending] = useActionState(
    signUp,
    initialState,
  );
  const [googleState, googleAction, googlePending] = useActionState(
    signUpWithGoogle,
    initialState,
  );
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const verificationDialog = useRef<HTMLDialogElement>(null);
  const verificationDialogId = useId();
  const verificationEmail = emailState.verificationEmail;

  useEffect(() => {
    const dialog = verificationDialog.current;
    if (emailState.verificationEmail && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [emailState]);

  return (
    <>
      <form action={googleAction}>
        <Button
          type="submit"
          variant="outline"
          loading={googlePending}
          loadingText="Membuka Google…"
          disabled={emailPending}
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
        {googleState.error && (
          <p role="alert" className={feedbackStyle}>
            {googleState.error}
          </p>
        )}
      </form>

      <div className="my-2 flex items-center gap-5 text-sm leading-4 text-auth-muted [@media(min-height:70rem)]:my-7">
        <span aria-hidden="true" className="h-px flex-1 bg-auth-line" />
        <span>atau pakai email</span>
        <span aria-hidden="true" className="h-px flex-1 bg-auth-line" />
      </div>

      <form action={emailAction}>
        <div className="grid gap-2 sm:[@media(max-height:38rem)]:grid-cols-2 [@media(min-height:70rem)]:gap-4">
          <TextField
            label="Nama lengkap"
            fieldClassName={fieldStyle}
            labelClassName={labelStyle}
            id="auth-signup-name"
            name="fullName"
            required
            maxLength={100}
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            autoComplete="name"
            placeholder="Mau dipanggil siapa?"
            className={inputStyle}
          />
          <TextField
            label="Email"
            fieldClassName={fieldStyle}
            labelClassName={labelStyle}
            id="auth-signup-email"
            name="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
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
            name="password"
            required
            minLength={8}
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
            name="confirmPassword"
            required
            minLength={8}
            type="password"
            autoComplete="new-password"
            placeholder="Ulangi password kamu"
            className={inputStyle}
            toggleClassName="text-auth-muted hover:bg-auth-line/50 hover:text-auth-ink focus-visible:ring-auth-accent"
          />
        </div>
        <div className="mt-3 max-w-xs [@media(min-height:70rem)]:mt-6">
          <label className="flex items-start gap-2.5 text-xs leading-4 text-auth-muted [@media(min-height:70rem)]:text-sm [@media(min-height:70rem)]:leading-relaxed">
            <input
              type="checkbox"
              name="acceptTerms"
              required
              className={checkboxStyle}
            />
            <span>
              Aku setuju dengan{" "}
              <span className="text-auth-accent">Syarat &amp; Ketentuan</span>{" "}
              dan <span className="text-auth-accent">Kebijakan Privasi</span>.
            </span>
          </label>
        </div>
        <Button
          type="submit"
          variant="default"
          disabled={googlePending}
          loading={emailPending}
          loadingText="Sedang membuat akun…"
          className={`${controlHeight} mt-3 w-full rounded-xl bg-auth-accent text-base font-semibold text-white hover:bg-auth-accent/90 focus-visible:ring-auth-accent [@media(min-height:70rem)]:mt-6`}
        >
          Buat akun
        </Button>
        {emailState.error && (
          <p role="alert" className={feedbackStyle}>
            {emailState.error}
          </p>
        )}
        {verificationEmail && (
          <Button
            type="button"
            variant="link"
            aria-haspopup="dialog"
            aria-controls={verificationDialogId}
            onClick={() => verificationDialog.current?.showModal()}
            className="mt-2 h-auto px-0 text-auth-accent focus-visible:ring-auth-accent"
          >
            Lihat petunjuk verifikasi email
          </Button>
        )}
      </form>

      {verificationEmail && (
        <dialog
          ref={verificationDialog}
          id={verificationDialogId}
          aria-labelledby={`${verificationDialogId}-title`}
          aria-describedby={`${verificationDialogId}-instructions`}
          className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto overscroll-contain rounded-3xl border border-auth-line bg-white p-6 text-auth-ink shadow-xl backdrop:bg-slate-950/55 motion-safe:open:animate-ui-enter sm:p-8"
        >
          <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand-mist text-auth-accent">
            <HeartIcon className="size-6" />
          </span>
          <h2
            id={`${verificationDialogId}-title`}
            className="mt-4 text-2xl font-bold tracking-tight"
          >
            Verifikasi email kamu sekarang
          </h2>
          <div
            id={`${verificationDialogId}-instructions`}
            className="mt-3 space-y-3 text-sm leading-relaxed text-auth-ink"
          >
            <p>
              Buka kotak masuk{" "}
              <strong className="wrap-anywhere">{verificationEmail}</strong>,
              lalu klik <strong>Verifikasi email</strong> pada pesan dari
              Vissora untuk mengaktifkan akunmu.
            </p>
            <p>Cek folder Spam atau Promosi jika pesan belum terlihat.</p>
          </div>
          <Button
            type="button"
            onClick={() => verificationDialog.current?.close()}
            className="mt-6 h-11 w-full rounded-xl bg-auth-accent text-white hover:bg-auth-accent/90 focus-visible:ring-auth-accent"
          >
            Saya mengerti
          </Button>
        </dialog>
      )}
    </>
  );
}
