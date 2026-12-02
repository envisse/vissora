"use client";

import Image from "next/image";
import { useActionState } from "react";
import { Button } from "@/src/components/ui/button";
import { TextField } from "@/src/components/ui/text-field";
import { signIn, type AuthFormState } from "@/lib/auth/actions";

const controlHeight =
  "h-10 [@media(min-height:48rem)]:h-12 [@media(min-height:56rem)]:h-14";

const inputStyle = `${controlHeight} rounded-xl border-auth-line bg-white px-4 text-auth-ink placeholder:text-auth-placeholder focus-visible:ring-auth-accent sm:text-base`;

const fieldStyle = "gap-1 [@media(min-height:56rem)]:gap-2";
const labelStyle =
  "text-sm leading-4 font-normal [@media(min-height:56rem)]:text-base [@media(min-height:56rem)]:leading-5";

const initialState: AuthFormState = {};

export function LoginForm({ returnPath }: { returnPath?: string }) {
  const [state, action, pending] = useActionState(signIn, initialState);
  return (
    <form action={action}>
      {returnPath && <input type="hidden" name="next" value={returnPath} />}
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
        Masuk dengan Google
      </Button>

      <div className="my-2 flex items-center gap-5 text-sm leading-4 text-auth-muted [@media(min-height:56rem)]:my-7">
        <span aria-hidden="true" className="h-px flex-1 bg-auth-line" />
        <span>atau</span>
        <span aria-hidden="true" className="h-px flex-1 bg-auth-line" />
      </div>

      <div className="grid gap-2 [@media(min-height:56rem)]:gap-5">
        <TextField
          label="Email"
          fieldClassName={fieldStyle}
          labelClassName={labelStyle}
          id="auth-login-email"
          name="email"
          required
          type="email"
          autoComplete="email"
          placeholder="nama@email.com"
          className={inputStyle}
        />
        <TextField
          label="Password"
          fieldClassName={fieldStyle}
          labelClassName={labelStyle}
          id="auth-login-password"
          name="password"
          required
          type="password"
          autoComplete="current-password"
          placeholder="Masukkan password kamu"
          className={inputStyle}
          toggleClassName="text-auth-muted hover:bg-auth-line/50 hover:text-auth-ink focus-visible:ring-auth-accent"
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 [@media(min-height:56rem)]:mt-6">
        <Button
          type="button"
          variant="link"
          disabled
          className="h-auto rounded-sm p-0 font-normal text-auth-accent disabled:opacity-100"
        >
          Lupa password?
        </Button>
      </div>
      <Button
        type="submit"
        variant="default"
        loading={pending}
        loadingText="Sedang masuk…"
        className={`${controlHeight} mt-3 w-full rounded-xl bg-auth-accent text-base font-semibold text-white hover:bg-auth-accent/90 focus-visible:ring-auth-accent disabled:opacity-100 [@media(min-height:56rem)]:mt-6`}
      >
        Masuk
      </Button>

      {state.error && (
        <p
          role="alert"
          className="mt-3 text-sm text-destructive motion-safe:animate-ui-enter"
        >
          {state.error}
        </p>
      )}
    </form>
  );
}
