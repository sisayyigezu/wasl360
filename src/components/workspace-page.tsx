import Link from "next/link";
import { redirect } from "next/navigation";

import { signOut } from "@/app/auth/actions";
import { getAccountCopy } from "@/lib/account-content";
import {
  profileCategoryLabels,
  profileCategoryValues,
  type ProfileCategory,
} from "@/lib/auth/constants";
import { localizedPath, type Locale } from "@/lib/content";
import { hasSupabasePublicEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { PublicShell } from "@/components/public-shell";

type ProfileRow = {
  display_name: string | null;
};

type CategoryRow = {
  category_slug: string;
};

type InterestRow = {
  interest_slug: string;
};

function SignInUnavailable({ locale }: { locale: Locale }) {
  const copy = getAccountCopy(locale);

  return (
    <PublicShell locale={locale}>
      <main className="account-page">
        <section className="account-card" aria-labelledby="workspace-title">
          <p className="eyebrow eyebrow-dark">{copy.workspace.eyebrow}</p>
          <h1 className="display-title account-title" id="workspace-title">
            {copy.workspace.title}
          </h1>
          <p className="account-lede">{copy.status.notConfigured}</p>
        </section>
      </main>
    </PublicShell>
  );
}

export async function WorkspacePage({ locale }: { locale: Locale }) {
  const copy = getAccountCopy(locale);
  const profilePath = localizedPath(locale, "/profile");
  const signInPath = `${localizedPath(locale, "/sign-in")}?next=${encodeURIComponent(localizedPath(locale, "/workspace"))}`;

  if (!hasSupabasePublicEnv()) {
    return <SignInUnavailable locale={locale} />;
  }

  let supabase;

  try {
    supabase = await createClient();
  } catch {
    return <SignInUnavailable locale={locale} />;
  }

  const { data: userData, error: userError } = await supabase.auth.getUser();

  if (userError || !userData.user) {
    redirect(signInPath);
  }

  const [{ data: profile, error: profileError }, { data: categories, error: categoryError }, { data: interests, error: interestError }] =
    await Promise.all([
      supabase
        .from("profiles")
        .select("display_name")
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
  const profileCategories = categoryRows
    .map((row) => row.category_slug)
    .filter((category): category is ProfileCategory =>
      profileCategoryValues.includes(category as ProfileCategory),
    );
  const databaseReady =
    !profileError && !categoryError && !interestError && Boolean(profileRow);

  return (
    <PublicShell locale={locale}>
      <main className="account-page account-page-stack">
        <section className="workspace-card" aria-labelledby="workspace-title">
          <div className="workspace-heading">
            <div>
              <p className="eyebrow eyebrow-dark">{copy.workspace.eyebrow}</p>
              <h1 className="display-title account-title" id="workspace-title">
                {copy.workspace.title}
              </h1>
              <p className="account-lede">{copy.workspace.lede}</p>
            </div>
            <form action={signOut}>
              <input name="locale" type="hidden" value={locale} />
              <button className="button button-dark" type="submit">
                {copy.workspace.signOut}
              </button>
            </form>
          </div>

          {!databaseReady ? (
            <p className="account-alert" role="alert">
              {copy.status.migrationMissing}
            </p>
          ) : null}

          <div className="workspace-grid">
            <article className="workspace-panel">
              <p className="panel-label">{copy.workspace.profile}</p>
              <h2>{profileRow?.display_name || "—"}</h2>
              <p>{copy.workspace.email}: {userData.user.email || "—"}</p>
            </article>
            <article className="workspace-panel">
              <p className="panel-label">{copy.workspace.categories}</p>
              <p>
                {profileCategories.length > 0
                  ? profileCategories
                      .map((category) => profileCategoryLabels[locale][category])
                      .join(" · ")
                  : "—"}
              </p>
            </article>
            <article className="workspace-panel">
              <p className="panel-label">{copy.workspace.interests}</p>
              <p>{interestRows.map((row) => row.interest_slug).join(" · ") || "—"}</p>
            </article>
          </div>

          <div className="closing-actions workspace-actions">
            <Link className="button button-dark" href={profilePath}>
              {copy.workspace.setup}
            </Link>
            <Link className="text-link text-link-dark" href={localizedPath(locale, "/shop-explore")}>
              {copy.workspace.explore}
            </Link>
          </div>
        </section>
      </main>
    </PublicShell>
  );
}
