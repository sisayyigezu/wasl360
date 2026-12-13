"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import {
  moderateDemandSignal,
  moderateOpportunity,
  type OpportunityActionState,
} from "@/app/opportunities/actions";
import type { Locale } from "@/lib/content";
import { getOpportunityCopy } from "@/lib/opportunities/content";

const initialState: OpportunityActionState = {};

function SubmitButton({ label, secondary = false }: { label: string; secondary?: boolean }) {
  const { pending } = useFormStatus();

  return (
    <button className={`button button-small ${secondary ? "button-outline" : "button-dark"}`} disabled={pending} type="submit">
      {pending ? "…" : label}
    </button>
  );
}

export function ModerationOpportunityActions({
  id,
  locale,
  sourceLabel,
  sourceUrl,
}: {
  id: string;
  locale: Locale;
  sourceLabel: string | null;
  sourceUrl: string | null;
}) {
  const copy = getOpportunityCopy(locale);
  const [state, formAction] = useActionState(moderateOpportunity, initialState);

  return (
    <div className="moderation-actions">
      <form action={formAction} className="moderation-publish-form">
        <input name="locale" type="hidden" value={locale} />
        <input name="opportunityId" type="hidden" value={id} />
        <input name="status" type="hidden" value="published" />
        <label className="form-field">
          <span>{copy.submission.sourceUrl}</span>
          <input defaultValue={sourceUrl ?? ""} name="sourceUrl" required type="url" />
        </label>
        <label className="form-field">
          <span>{copy.submission.sourceLabel}</span>
          <input defaultValue={sourceLabel ?? ""} maxLength={160} name="sourceLabel" required type="text" />
        </label>
        <SubmitButton label={copy.status.published} />
      </form>
      <form action={formAction}>
        <input name="locale" type="hidden" value={locale} />
        <input name="opportunityId" type="hidden" value={id} />
        <input name="status" type="hidden" value="archived" />
        <SubmitButton label={copy.status.archived} secondary />
      </form>
      {state.error ? <p className="action-feedback" role="alert">{state.error}</p> : null}
      {state.message ? <p className="action-feedback action-feedback-success" role="status">{state.message}</p> : null}
    </div>
  );
}

export function ModerationDemandActions({ id, locale }: { id: string; locale: Locale }) {
  const copy = getOpportunityCopy(locale);
  const [state, formAction] = useActionState(moderateDemandSignal, initialState);

  return (
    <div className="moderation-action-row">
      <form action={formAction}>
        <input name="locale" type="hidden" value={locale} />
        <input name="signalId" type="hidden" value={id} />
        <input name="status" type="hidden" value="published" />
        <SubmitButton label={copy.status.published} />
      </form>
      <form action={formAction}>
        <input name="locale" type="hidden" value={locale} />
        <input name="signalId" type="hidden" value={id} />
        <input name="status" type="hidden" value="archived" />
        <SubmitButton label={copy.status.archived} secondary />
      </form>
      {state.error ? <p className="action-feedback" role="alert">{state.error}</p> : null}
      {state.message ? <p className="action-feedback action-feedback-success" role="status">{state.message}</p> : null}
    </div>
  );
}
