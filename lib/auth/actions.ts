"use server";

import { isAuthRetryableFetchError } from "@supabase/supabase-js";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { createSupabaseServerClient } from "@/lib/supabase/server";

import { getCheckoutReturnPath } from "./checkout-return";

export type AuthFormState = {
  error?: string;
  verificationEmail?: string;
};

const unavailable = "Autentikasi belum dikonfigurasi.";

async function authCallbackUrl() {
  const origin = (await headers()).get("origin");
  if (!origin) return undefined;

  try {
    const url = new URL(origin);
    if (url.origin === origin && ["https:", "http:"].includes(url.protocol)) {
      return new URL("/auth/callback", url).href;
    }
  } catch {
    return undefined;
  }
}

function readCredentials(formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");

  if (typeof email !== "string" || typeof password !== "string") return null;

  const trimmedEmail = email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) || !password) {
    return null;
  }

  return { email: trimmedEmail, password };
}

export async function signIn(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const credentials = readCredentials(formData);
  if (!credentials)
    return { error: "Masukkan email dan kata sandi yang valid." };

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { error: unavailable };

  const { data, error } = await supabase.auth.signInWithPassword(credentials);
  if (error?.code === "invalid_credentials") {
    return { error: "Email atau kata sandi salah." };
  }
  if (error?.code === "email_not_confirmed") {
    return { error: "Konfirmasi email Anda sebelum masuk." };
  }
  if (error?.status === 429) {
    return { error: "Terlalu banyak percobaan masuk. Coba lagi nanti." };
  }
  if (isAuthRetryableFetchError(error)) {
    return {
      error: "Layanan autentikasi belum bisa dihubungi. Coba lagi nanti.",
    };
  }
  if (error?.code === "email_provider_disabled") {
    return { error: "Login dengan email belum diaktifkan." };
  }
  if (error || !data.session) {
    return { error: "Gagal memulai sesi. Coba lagi." };
  }

  redirect(getCheckoutReturnPath(formData.get("next")) ?? "/account");
}

export async function signUp(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const credentials = readCredentials(formData);
  if (!credentials)
    return { error: "Masukkan email dan kata sandi yang valid." };
  const name = formData.get("fullName");
  if (typeof name !== "string" || !name.trim() || name.trim().length > 100) {
    return { error: "Masukkan nama lengkap, maksimal 100 karakter." };
  }
  if (credentials.password.length < 8) {
    return { error: "Kata sandi minimal 8 karakter." };
  }
  if (formData.get("confirmPassword") !== credentials.password) {
    return { error: "Konfirmasi kata sandi belum cocok." };
  }
  if (formData.get("acceptTerms") !== "on") {
    return { error: "Centang persetujuan untuk melanjutkan pendaftaran." };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { error: unavailable };

  const { data, error } = await supabase.auth.signUp({
    ...credentials,
    options: {
      data: { full_name: name.trim() },
      emailRedirectTo: await authCallbackUrl(),
    },
  });
  if (error?.code === "weak_password") {
    return { error: "Kata sandi belum memenuhi ketentuan." };
  }
  if (error?.status === 429) {
    return { error: "Terlalu banyak percobaan daftar. Coba lagi nanti." };
  }
  if (isAuthRetryableFetchError(error)) {
    return {
      error: "Layanan autentikasi belum bisa dihubungi. Coba lagi nanti.",
    };
  }
  if (error) return { error: "Pendaftaran gagal. Coba lagi." };
  if (data.session) redirect("/account");

  return { verificationEmail: credentials.email };
}

export async function signUpWithGoogle(
  _state: AuthFormState,
  _formData: FormData,
): Promise<AuthFormState> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { error: unavailable };

  const redirectTo = await authCallbackUrl();
  if (!redirectTo)
    return {
      error:
        "Tidak bisa menentukan alamat callback. Buka ulang halaman daftar.",
    };

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo, skipBrowserRedirect: true },
  });
  if (error?.code === "provider_disabled") {
    return { error: "Pendaftaran dengan Google belum diaktifkan." };
  }
  if (error || !data.url) {
    return {
      error: "Tidak bisa memulai pendaftaran dengan Google. Coba lagi.",
    };
  }

  redirect(data.url);
}

export async function signOut() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/login");

  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) redirect("/account?status=sign-out-failed");

  redirect("/login");
}
