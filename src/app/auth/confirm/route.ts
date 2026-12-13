import type { EmailOtpType } from "@supabase/supabase-js";
import { type NextRequest, NextResponse } from "next/server";

import { getLocaleFromPath, getSafeNextPath } from "@/lib/auth/paths";
import { localizedPath } from "@/lib/content";
import { hasSupabasePublicEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

const emailOtpTypes = new Set<EmailOtpType>([
  "signup",
  "invite",
  "magiclink",
  "recovery",
  "email_change",
  "email",
]);

function failureUrl(request: NextRequest, nextPath: string): URL {
  const locale = getLocaleFromPath(nextPath);
  const url = new URL(localizedPath(locale, "/sign-in"), request.url);
  url.searchParams.set("error", "confirmation-failed");
  url.searchParams.set("next", nextPath);
  return url;
}

export async function GET(request: NextRequest) {
  const tokenHash = request.nextUrl.searchParams.get("token_hash");
  const typeValue = request.nextUrl.searchParams.get("type");
  const nextPath = getSafeNextPath(
    request.nextUrl.searchParams.get("next"),
    "/profile",
  );
  const type = emailOtpTypes.has(typeValue as EmailOtpType)
    ? (typeValue as EmailOtpType)
    : null;

  if (!tokenHash || !type || !hasSupabasePublicEnv()) {
    return NextResponse.redirect(failureUrl(request, nextPath));
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type,
    });

    if (!error) {
      return NextResponse.redirect(new URL(nextPath, request.url));
    }
  } catch {
    // Redirect without exposing provider or token details.
  }

  return NextResponse.redirect(failureUrl(request, nextPath));
}
