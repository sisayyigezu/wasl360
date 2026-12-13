import { redirect } from "next/navigation";

import { signOut } from "@/app/auth/actions";
import { getAccountCopy } from "@/lib/account-content";
import { profileCategoryValues, type ProfileCategory } from "@/lib/auth/constants";
import { localizedPath, type Locale } from "@/lib/content";
import { hasSupabasePublicEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { ProfileSetupForm, type ProfileSetupData } from "@/components/profile-setup-form";
import { PublicShell } from "@/components/public-shell";

type ProfileRow = {
  display_name: string | null;
  preferred_locale: string;
};

type CategoryRow = {
  category_slug: string;
};

type InterestRow = {
  interest_slug: string;
};

function signInPath(locale: Locale, nextPath: string): string {
  return `${localizedPath(locale, "/sign-in")}?next=${encodeURIComponent(nextPath)}`;
}

function ConfigurationPage({ locale }: { locale: Locale }) {
  const copy = getAccountCopy(locale);

  return (
    <PublicShell locale={locale}>
      <main className="account-page">
        <section className="account-card" aria-labelledby="profile-title">
          <p className="eyebrow eyebrow-dark">{copy.profile.eyebrow}</p>
          <h1 className="display-title account-title" id="profile-title">
            {copy.profile.title}
          </h1>
          <p className="account-lede">{copy.status.notConfigured}</p>
        </section>
      </main>
    </PublicShell>
  );
}

export async function ProfilePage({ locale }: { locale: Locale }) {
  const profilePath = localizedPath(locale, "/profile");
  const workspacePath = localizedPath(locale, "/workspace");

  if (!hasSupabasePublicEnv()) {
    return <ConfigurationPage locale={locale} />;
  }

  let profileData: ProfileSetupData = {
    categories: [],
    displayName: "",
    interests: [],
    preferredLocale: locale,
  };
  let databaseReady = false;
  let email = "";

  let supabase;

  try {
    supabase = await createClient();
  } catch {
    return <ConfigurationPage locale={locale} />;
  }

  const { data: userData, error: userError } = await supabase.auth.getUser();

  if (userError || !userData.user) {
    redirect(signInPath(locale, profilePath));
  }

  email = userData.user.email ?? "";

  try {
    const [{ data: profile, error: profileError }, { data: categories, error: categoryError }, { data: interests, error: interestError }] =
      await Promise.all([
        supabase
          .from("profiles")
          .select("display_name, preferred_locale")
          .eq("id", userData.user.id)
          .maybeSingle(),
        supabase
          .from("profile_categories")
          .select("category_slug")
          .eq("profile_id", userData.user.id),
        supabase
          .from("profile_interests")
          .select("interest_slug")
          .eq("profile_id", userData.user.id),
      ]);

    const profileRow = profile as ProfileRow | null;
    const categoryRows = (categories ?? []) as CategoryRow[];
    const interestRows = (interests ?? []) as InterestRow[];

    databaseReady =
      !profileError && !categoryError && !interestError && Boolean(profileRow);
    profileData = {
      categories: categoryRows
        .map((row) => row.category_slug)
        .filter((category): category is ProfileCategory =>
          profileCategoryValues.includes(category as ProfileCategory),
        ),
      displayName:
        profileRow?.display_name ??
        (typeof userData.user.user_metadata?.display_name === "string"
          ? userData.user.user_metadata.display_name
          : ""),
      interests: interestRows.map((row) => row.interest_slug),
      preferredLocale: profileRow
        ? profileRow.preferred_locale === "ar"
          ? "ar"
          : "en"
        : locale,
    };
  } catch {
    databaseReady = false;
  }

  return (
    <PublicShell locale={locale}>
      <main className="account-page account-page-stack">
        <ProfileSetupForm
          configured
          databaseReady={databaseReady}
          initialData={profileData}
          locale={locale}
          successPath={workspacePath}
        />
        {email ? <p className="account-email-note">{email}</p> : null}
        <form action={signOut} className="account-signout-form">
          <input name="locale" type="hidden" value={locale} />
          <button className="text-link text-link-dark" type="submit">
            {getAccountCopy(locale).workspace.signOut}
          </button>
        </form>
      </main>
    </PublicShell>
  );
}
