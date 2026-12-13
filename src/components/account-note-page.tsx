import Link from "next/link";

import { ArrowIcon } from "@/components/section-icon";
import { PublicShell } from "@/components/public-shell";

export function AccountNotePage({ mode }: { mode: "sign-in" | "create-account" }) {
  const isSignIn = mode === "sign-in";

  return (
    <PublicShell locale="en">
      <main className="account-page">
        <section className="account-card" aria-labelledby="account-title">
          <p className="eyebrow eyebrow-dark">WASL360 account</p>
          <h1 className="display-title account-title" id="account-title">
            {isSignIn ? "Sign in" : "Create an account"}
          </h1>
          <p className="account-lede">
            {isSignIn
              ? "Account access is being connected to the next product layer. Public browsing is open while that work is underway."
              : "Profile setup is coming with the secure account layer. You can explore WASL360 freely before deciding what to keep close."}
          </p>
          <div className="account-status">
            <span aria-hidden="true" className="status-dot" />
            <p>Public foundation · account workflows not connected yet</p>
          </div>
          <div className="closing-actions">
            <Link className="button button-dark" href="/shop-explore">
              Start exploring
              <ArrowIcon direction="right" />
            </Link>
            <Link className="text-link text-link-dark" href="/">
              Back to homepage
              <ArrowIcon />
            </Link>
          </div>
        </section>
      </main>
    </PublicShell>
  );
}
