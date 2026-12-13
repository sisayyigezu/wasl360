import { type NextRequest, NextResponse } from "next/server";

import { getLocaleFromPath, getSafeNextPath } from "@/lib/auth/paths";
import { localizedPath } from "@/lib/content";
import { hasSupabasePublicEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

function failureUrl(request: NextRequest, nextPath: string): URL {
  const locale = getLocaleFromPath(nextPath);
  const url = new URL(localizedPath(locale, "/sign-in"), request.url);
  url.searchParams.set("error", "confirmation-failed");
  url.searchParams.set("next", nextPath);
  return url;
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const nextPath = getSafeNextPath(
    request.nextUrl.searchParams.get("next"),
    "/workspace",
  );

  if (!code || !hasSupabasePublicEnv()) {
    return NextResponse.redirect(failureUrl(request, nextPath));
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      return NextResponse.redirect(new URL(nextPath, request.url));
    }
  } catch {
    // Redirect without exposing provider or authorization-code details.
  }

  return NextResponse.redirect(failureUrl(request, nextPath));
}
