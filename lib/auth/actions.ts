"use server";

import { isAuthRetryableFetchError } from "@supabase/supabase-js";
import { redirect } from "next/navigation";

import { createSupabaseServerClient } from "@/lib/supabase/server";

export type AuthFormState = {
  error?: string;
  message?: string;
};

const unavailable = "Autentikasi belum dikonfigurasi.";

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

  redirect("/account");
}

export async function signUp(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const credentials = readCredentials(formData);
  if (!credentials)
    return { error: "Masukkan email dan kata sandi yang valid." };
  if (credentials.password.length < 6) {
    return { error: "Kata sandi minimal 6 karakter." };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { error: unavailable };

  const { data, error } = await supabase.auth.signUp(credentials);
  if (error) {
    return {
      error:
        error.code === "weak_password"
          ? "Kata sandi belum memenuhi ketentuan."
          : "Pendaftaran gagal. Coba lagi.",
    };
  }
  if (data.session) redirect("/account");

  return { message: "Periksa kotak masuk untuk mengonfirmasi email Anda." };
}

export async function signOut() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/login");

  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) redirect("/account?status=sign-out-failed");

  redirect("/login");
}
