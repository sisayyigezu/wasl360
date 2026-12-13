"use server";

import { redirect } from "next/navigation";

import {
  isValidInterest,
  normalizeInterests,
  profileCategoryValues,
  type ProfileCategory,
} from "@/lib/auth/constants";
import { getSafeNextPath } from "@/lib/auth/paths";
import { getConfiguredSiteOrigin } from "@/lib/auth/site-url";
import { getAccountCopy } from "@/lib/account-content";
import { localizedPath, type Locale } from "@/lib/content";
import { hasSupabasePublicEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export type AuthActionState = {
  error?: string;
  message?: string;
};

export type ProfileActionState = {
  error?: string;
  message?: string;
};

function getValue(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function getText(formData: FormData, name: string): string {
  return getValue(formData, name).trim();
}

function getLocale(formData: FormData): Locale {
  return getText(formData, "locale") === "ar" ? "ar" : "en";
}

function getAccountError(
  locale: Locale,
  message: string,
): string {
  const status = getAccountCopy(locale).status;
  const normalized = message.toLowerCase();

  if (
    normalized.includes("invalid login") ||
    normalized.includes("invalid credentials")
  ) {
    return status.invalidCredentials;
  }

  if (
    normalized.includes("already registered") ||
    normalized.includes("already been registered")
  ) {
    return status.accountExists;
  }

  return status.genericError;
}

function getAuthConfigurationError(locale: Locale): string {
  return getAccountCopy(locale).status.notConfigured;
}

function getSignInPath(locale: Locale): string {
  return localizedPath(locale, "/sign-in");
}

export async function signIn(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const locale = getLocale(formData);
  const nextPath = getSafeNextPath(
    formData.get("next"),
    localizedPath(locale, "/workspace"),
  );

  if (!hasSupabasePublicEnv()) {
    return { error: getAuthConfigurationError(locale) };
  }

  const email = getText(formData, "email").toLowerCase();
  const password = getValue(formData, "password");

  if (!email || !email.includes("@") || password.length < 8) {
    return { error: getAccountCopy(locale).status.invalidCredentials };
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return { error: getAccountError(locale, error.message) };
    }
  } catch {
    return { error: getAccountCopy(locale).status.genericError };
  }

  redirect(nextPath);
}

export async function signUp(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const locale = getLocale(formData);
  const defaultNextPath = localizedPath(locale, "/profile");
  const nextPath = getSafeNextPath(formData.get("next"), defaultNextPath);

  if (!hasSupabasePublicEnv()) {
    return { error: getAuthConfigurationError(locale) };
  }

  const email = getText(formData, "email").toLowerCase();
  const password = getValue(formData, "password");
  const displayName = getText(formData, "displayName");

  if (!email || !email.includes("@")) {
    return { error: getAccountCopy(locale).status.genericError };
  }

  if (password.length < 8 || password.length > 128) {
    return { error: getAccountCopy(locale).status.genericError };
  }

  if (displayName.length > 120) {
    return { error: getAccountCopy(locale).status.genericError };
  }

  const origin = getConfiguredSiteOrigin();
  if (!origin) {
    return { error: getAuthConfigurationError(locale) };
  }

  let hasSession = false;

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: displayName || null,
          preferred_locale: locale,
        },
        emailRedirectTo: `${origin}/auth/confirm?next=${encodeURIComponent(nextPath)}`,
      },
    });

    if (error) {
      return { error: getAccountError(locale, error.message) };
    }

    hasSession = Boolean(data.session);
  } catch {
    return { error: getAccountCopy(locale).status.genericError };
  }

  if (hasSession) {
    redirect(nextPath);
  }

  const confirmationPath = new URL(getSignInPath(locale), origin);
  confirmationPath.searchParams.set("message", "confirmation-sent");
  confirmationPath.searchParams.set("next", nextPath);
  redirect(confirmationPath.toString());
}

export async function signOut(formData: FormData): Promise<void> {
  const locale = getLocale(formData);

  if (hasSupabasePublicEnv()) {
    try {
      const supabase = await createClient();
      await supabase.auth.signOut();
    } catch {
      // The local session is not useful after a failed sign-out request.
    }
  }

  redirect(localizedPath(locale, "/"));
}

export async function saveProfile(
  _previousState: ProfileActionState,
  formData: FormData,
): Promise<ProfileActionState> {
  const locale = getLocale(formData);
  const successPath = getSafeNextPath(
    formData.get("successPath"),
    localizedPath(locale, "/workspace"),
  );

  if (!hasSupabasePublicEnv()) {
    return { error: getAuthConfigurationError(locale) };
  }

  const displayName = getText(formData, "displayName");
  const preferredLocale = getText(formData, "preferredLocale") === "ar" ? "ar" : "en";
  const rawCategories = formData
    .getAll("categories")
    .filter((category): category is string => typeof category === "string");
  const categories = Array.from(new Set(rawCategories)) as ProfileCategory[];
  const rawInterests = getText(formData, "interests")
    .split(",")
    .map((interest) => interest.trim())
    .filter(Boolean);
  const interests = normalizeInterests(rawInterests.join(","));
  const status = getAccountCopy(locale).status;

  if (displayName.length < 1 || displayName.length > 120) {
    return { error: status.genericError };
  }

  if (categories.length === 0) {
    return { error: status.genericError };
  }

  if (
    rawCategories.some(
      (category) => !profileCategoryValues.includes(category as ProfileCategory),
    ) ||
    rawInterests.length > 12 ||
    interests.some((interest) => !isValidInterest(interest))
  ) {
    return { error: status.genericError };
  }

  try {
    const supabase = await createClient();
    const { data: userData, error: userError } = await supabase.auth.getUser();

    if (userError || !userData.user) {
      return { error: status.invalidCredentials };
    }

    const userId = userData.user.id;
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .update({
        display_name: displayName,
        preferred_locale: preferredLocale,
      })
      .eq("id", userId)
      .select("id")
      .maybeSingle();

    if (profileError || !profile) {
      return { error: status.migrationMissing };
    }

    const { error: categoryDeleteError } = await supabase
      .from("profile_categories")
      .delete()
      .eq("profile_id", userId);

    if (categoryDeleteError) {
      return { error: status.migrationMissing };
    }

    const { error: interestDeleteError } = await supabase
      .from("profile_interests")
      .delete()
      .eq("profile_id", userId);

    if (interestDeleteError) {
      return { error: status.migrationMissing };
    }

    const { error: categoryInsertError } = await supabase
      .from("profile_categories")
      .insert(categories.map((category) => ({ profile_id: userId, category_slug: category })));

    if (categoryInsertError) {
      return { error: status.migrationMissing };
    }

    if (interests.length > 0) {
      const { error: interestInsertError } = await supabase
        .from("profile_interests")
        .insert(interests.map((interest) => ({ profile_id: userId, interest_slug: interest })));

      if (interestInsertError) {
        return { error: status.migrationMissing };
      }
    }
  } catch {
    return { error: status.genericError };
  }

  redirect(successPath);
}
