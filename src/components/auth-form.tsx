"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import {
  signIn,
  signUp,
  type AuthActionState,
} from "@/app/auth/actions";
import { getAccountCopy } from "@/lib/account-content";
import { localizedPath, type Locale } from "@/lib/content";

type AuthFormProps = {
  configured: boolean;
  initialError?: string;
  initialMessage?: string;
  locale: Locale;
  mode: "sign-in" | "create-account";
  nextPath: string;
};

const initialState: AuthActionState = {};

function SubmitButton({
  disabled,
  label,
  pendingLabel,
}: {
  disabled: boolean;
  label: string;
  pendingLabel: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button className="button button-dark form-submit" disabled={disabled || pending} type="submit">
      {pending ? pendingLabel : label}
    </button>
  );
}

export function AuthForm({
  configured,
  initialError,
  initialMessage,
  locale,
  mode,
  nextPath,
}: AuthFormProps) {
  const copy = getAccountCopy(locale);
  const isSignIn = mode === "sign-in";
  const content = isSignIn ? copy.signIn : copy.createAccount;
  const action = isSignIn ? signIn : signUp;
  const [state, formAction] = useActionState(action, initialState);
  const error = state.error ?? initialError;
  const message = state.message ?? initialMessage;

  return (
    <section className="account-card auth-card" aria-labelledby="account-title">
      <p className="eyebrow eyebrow-dark">{content.eyebrow}</p>
      <h1 className="display-title account-title" id="account-title">
        {content.title}
      </h1>
      <p className="account-lede">{content.lede}</p>

      {!configured ? (
        <p className="account-alert" role="status">
          {copy.status.notConfigured}
        </p>
      ) : null}

      {message ? (
        <p className="account-message" role="status">
          {message}
        </p>
      ) : null}

      <form action={formAction} className="account-form">
        <input name="locale" type="hidden" value={locale} />
        <input name="next" type="hidden" value={nextPath} />

        {!isSignIn ? (
          <label className="form-field">
              <span>{copy.createAccount.displayName}</span>
            <input
              autoComplete="name"
              maxLength={120}
              name="displayName"
              required
              type="text"
            />
          </label>
        ) : null}

        <label className="form-field">
          <span>{content.email}</span>
          <input
            autoComplete="email"
            name="email"
            required
            type="email"
          />
        </label>

        <label className="form-field">
          <span>{content.password}</span>
          <input
            autoComplete={isSignIn ? "current-password" : "new-password"}
            minLength={8}
            name="password"
            required
            type="password"
          />
        </label>

        {error ? (
          <p className="account-error" role="alert">
            {error}
          </p>
        ) : null}

        <SubmitButton
          disabled={!configured}
          label={content.submit}
          pendingLabel={content.pending}
        />
      </form>

      <p className="account-switch">
        {content.alternate} {" "}
        <Link href={`${localizedPath(locale, isSignIn ? "/create-account" : "/sign-in")}?next=${encodeURIComponent(nextPath)}`}>
          {content.alternateLink}
        </Link>
      </p>

      <div className="closing-actions account-card-actions">
        <Link className="text-link text-link-dark" href={localizedPath(locale, "/")}>
          {copy.backHome}
        </Link>
      </div>
    </section>
  );
}
