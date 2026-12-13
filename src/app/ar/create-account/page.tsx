import { AuthForm } from "@/components/auth-form";
import { getSafeNextPath } from "@/lib/auth/paths";
import { hasSupabasePublicEnv } from "@/lib/supabase/env";
import { PublicShell } from "@/components/public-shell";

type CreateAccountPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ArabicCreateAccountPage({
  searchParams,
}: CreateAccountPageProps) {
  const params = await searchParams;

  return (
    <PublicShell locale="ar">
      <main className="account-page">
        <AuthForm
          configured={hasSupabasePublicEnv()}
          locale="ar"
          mode="create-account"
          nextPath={getSafeNextPath(firstValue(params.next), "/ar/profile")}
        />
      </main>
    </PublicShell>
  );
}
