import { AuthForm } from "@/components/auth-form";
import { getAccountCopy } from "@/lib/account-content";
import { getSafeNextPath } from "@/lib/auth/paths";
import { hasSupabasePublicEnv } from "@/lib/supabase/env";
import { PublicShell } from "@/components/public-shell";

type SignInPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ArabicSignInPage({ searchParams }: SignInPageProps) {
  const params = await searchParams;
  const nextPath = getSafeNextPath(firstValue(params.next), "/ar/workspace");
  const copy = getAccountCopy("ar");
  const message =
    firstValue(params.message) === "confirmation-sent"
      ? copy.status.confirmationSent
      : undefined;
  const error =
    firstValue(params.error) === "confirmation-failed"
      ? copy.status.genericError
      : undefined;

  return (
    <PublicShell locale="ar">
      <main className="account-page">
        <AuthForm
          configured={hasSupabasePublicEnv()}
          initialError={error}
          initialMessage={message}
          locale="ar"
          mode="sign-in"
          nextPath={nextPath}
        />
      </main>
    </PublicShell>
  );
}
