type SupabasePublicEnv = {
  url: string;
  publishableKey: string;
};

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

function isValidSupabaseUrl(value: string | undefined): value is string {
  if (!value) {
    return false;
  }

  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" ||
      (url.protocol === "http:" && url.hostname === "localhost")
    );
  } catch {
    return false;
  }
}

export function hasSupabasePublicEnv(): boolean {
  return isValidSupabaseUrl(supabaseUrl) && Boolean(publishableKey);
}

export function getSupabasePublicEnv(): SupabasePublicEnv {
  if (!supabaseUrl || !publishableKey) {
    throw new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.",
    );
  }

  if (!isValidSupabaseUrl(supabaseUrl)) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL must be an HTTPS URL or a localhost URL.",
    );
  }

  return { publishableKey, url: supabaseUrl };
}
