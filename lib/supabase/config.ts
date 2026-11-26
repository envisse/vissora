import "server-only";

export function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL?.trim();
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY?.trim();

  if (!url || !publishableKey) return null;

  try {
    const { protocol } = new URL(url);
    return protocol === "https:" || protocol === "http:"
      ? { url, publishableKey }
      : null;
  } catch {
    return null;
  }
}

export const supabaseCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
};
