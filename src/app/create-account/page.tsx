import { AuthForm } from "@/components/auth-form";
import { hasSupabasePublicEnv } from "@/lib/supabase/env";
import { getSafeNextPath } from "@/lib/auth/paths";
import { PublicShell } from "@/components/public-shell";

type CreateAccountPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function CreateAccountPage({
  searchParams,
}: CreateAccountPageProps) {
  const params = await searchParams;

  return (
    <PublicShell locale="en">
      <main className="account-page">
        <AuthForm
          configured={hasSupabasePublicEnv()}
          locale="en"
          mode="create-account"
          nextPath={getSafeNextPath(firstValue(params.next), "/profile")}
        />
      </main>
    </PublicShell>
  );
}
