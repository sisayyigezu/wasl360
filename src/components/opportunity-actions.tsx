"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import {
  removeSavedOpportunity,
  requestConnection,
  saveOpportunity,
  type OpportunityActionState,
} from "@/app/opportunities/actions";
import { getOpportunityCopy } from "@/lib/opportunities/content";
import type { Locale } from "@/lib/content";
import type { OpportunityOrigin } from "@/lib/opportunities/types";

const initialState: OpportunityActionState = {};

function ActionButton({ label }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <button className="button button-small button-dark" disabled={pending} type="submit">
      {pending ? "…" : label}
    </button>
  );
}

export function OpportunityActions({
  locale,
  opportunityId,
  saved,
  recordOrigin,
  sourceUrl,
}: {
  locale: Locale;
  opportunityId: string;
  saved: boolean;
  recordOrigin: OpportunityOrigin;
  sourceUrl: string;
}) {
  const copy = getOpportunityCopy(locale);
  const [saveState, saveAction] = useActionState(
    saved ? removeSavedOpportunity : saveOpportunity,
    initialState,
  );
  const [connectionState, connectionAction] = useActionState(
    requestConnection,
    initialState,
  );
  const signInPath = `${locale === "ar" ? "/ar" : ""}/sign-in?next=${encodeURIComponent(
    locale === "ar" ? "/ar/workspace" : "/workspace",
  )}`;

  return (
    <div className="opportunity-actions">
      <form action={saveAction}>
        <input name="locale" type="hidden" value={locale} />
        <input name="opportunityId" type="hidden" value={opportunityId} />
        <ActionButton label={saveState.message ?? (saved ? copy.feed.remove : copy.feed.save)} />
      </form>
      {recordOrigin === "external_resource" ? (
        <Link className="button button-small button-outline" href={sourceUrl} rel="noreferrer" target="_blank">
          {copy.feed.visitSource}
        </Link>
      ) : (
        <form action={connectionAction}>
          <input name="locale" type="hidden" value={locale} />
          <input name="opportunityId" type="hidden" value={opportunityId} />
          <ActionButton label={connectionState.message ?? copy.feed.connect} />
        </form>
      )}
      {(saveState.error || connectionState.error) ? (
        <p className="action-feedback" role="alert">
          {saveState.error ?? connectionState.error}
          <Link href={signInPath}>{copy.feed.signIn}</Link>
        </p>
      ) : null}
    </div>
  );
}
