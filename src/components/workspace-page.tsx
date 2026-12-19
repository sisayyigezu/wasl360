import { redirect } from "next/navigation";

import { getAccountCopy } from "@/lib/account-content";
import { localizedPath, type Locale } from "@/lib/content";
import { getWorkspaceData } from "@/lib/opportunities/data";
import { hasSupabasePublicEnv } from "@/lib/supabase/env";
import { PublicShell } from "@/components/public-shell";
import { WorkspaceDashboard } from "@/components/workspace-dashboard";

function SignInUnavailable({ locale }: { locale: Locale }) {
  const copy = getAccountCopy(locale);

  return (
    <PublicShell currentPath="/workspace" locale={locale}>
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
  if (!hasSupabasePublicEnv()) {
    return <SignInUnavailable locale={locale} />;
  }

  const data = await getWorkspaceData(locale);

  if (!data.authenticated) {
    const signInPath = `${localizedPath(locale, "/sign-in")}?next=${encodeURIComponent(
      localizedPath(locale, "/workspace"),
    )}`;
    redirect(signInPath);
  }

  return (
    <PublicShell currentPath="/workspace" locale={locale}>
      <main className="account-page account-page-stack">
        <WorkspaceDashboard data={data} locale={locale} />
      </main>
    </PublicShell>
  );
}
