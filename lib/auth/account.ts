import "server-only";

import { cache } from "react";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const getAccountProfile = cache(async () => {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user) return null;

  const storedName =
    user.user_metadata.full_name ??
    user.user_metadata.name ??
    user.user_metadata.display_name;
  const email = user.email ?? "";
  const name =
    (typeof storedName === "string" ? storedName.trim() : "") ||
    email.split("@")[0] ||
    "Akun Vissora";
  return { name, email, createdAt: user.created_at };
});
