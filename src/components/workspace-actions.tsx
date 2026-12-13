"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import {
  createOutcome,
  respondToConnection,
  updateOutcome,
  type OpportunityActionState,
} from "@/app/opportunities/actions";
import type { Locale } from "@/lib/content";
import { getOpportunityCopy } from "@/lib/opportunities/content";
import type { ConnectionStatus, OutcomeStatus } from "@/lib/opportunities/types";

const initialState: OpportunityActionState = {};

function ActionButton({ label, secondary = false }: { label: string; secondary?: boolean }) {
  const { pending } = useFormStatus();

  return (
    <button className={`button button-small ${secondary ? "button-outline" : "button-dark"}`} disabled={pending} type="submit">
      {pending ? "…" : label}
    </button>
  );
}

function Feedback({ state }: { state: OpportunityActionState }) {
  if (!state.error && !state.message) return null;

  return (
    <p className={state.error ? "action-feedback" : "action-feedback action-feedback-success"} role={state.error ? "alert" : "status"}>
      {state.error ?? state.message}
    </p>
  );
}

export function ConnectionActions({
  connectionId,
  isRequester,
  locale,
  status,
}: {
  connectionId: string;
  isRequester: boolean;
  locale: Locale;
  status: ConnectionStatus;
}) {
  const copy = getOpportunityCopy(locale);
  const [state, formAction] = useActionState(respondToConnection, initialState);

  if (status !== "pending") {
    return <Feedback state={state} />;
  }

  return (
    <div className="workspace-action-stack">
      {!isRequester ? (
        <div className="workspace-action-row">
          <form action={formAction}>
            <input name="locale" type="hidden" value={locale} />
            <input name="connectionId" type="hidden" value={connectionId} />
            <input name="status" type="hidden" value="accepted" />
            <ActionButton label={copy.workspace.accept} />
          </form>
          <form action={formAction}>
            <input name="locale" type="hidden" value={locale} />
            <input name="connectionId" type="hidden" value={connectionId} />
            <input name="status" type="hidden" value="declined" />
            <ActionButton label={copy.workspace.decline} secondary />
          </form>
        </div>
      ) : (
        <form action={formAction}>
          <input name="locale" type="hidden" value={locale} />
          <input name="connectionId" type="hidden" value={connectionId} />
          <input name="status" type="hidden" value="cancelled" />
          <ActionButton label={copy.workspace.cancel} secondary />
        </form>
      )}
      <Feedback state={state} />
    </div>
  );
}

export function OutcomeProposalForm({
  connectionId,
  locale,
}: {
  connectionId: string;
  locale: Locale;
}) {
  const copy = getOpportunityCopy(locale);
  const [state, formAction] = useActionState(createOutcome, initialState);

  return (
    <form action={formAction} className="workspace-inline-form">
      <input name="locale" type="hidden" value={locale} />
      <input name="connectionId" type="hidden" value={connectionId} />
      <label className="form-field">
        <span>{copy.workspace.outcomeSummary}</span>
        <input maxLength={2000} name="summary" required type="text" />
      </label>
      <ActionButton label={copy.workspace.proposeOutcome} />
      <Feedback state={state} />
    </form>
  );
}

export function OutcomeActions({
  isBeneficiary,
  isInitiator,
  locale,
  outcomeId,
  status,
}: {
  isBeneficiary: boolean;
  isInitiator: boolean;
  locale: Locale;
  outcomeId: string;
  status: OutcomeStatus;
}) {
  const copy = getOpportunityCopy(locale);
  const [state, formAction] = useActionState(updateOutcome, initialState);
  const canMove = ["proposed", "in_progress", "awaiting_confirmation"].includes(status);
  const canConfirm = isBeneficiary && ["in_progress", "awaiting_confirmation"].includes(status);

  if (!canMove && !canConfirm) {
    return <Feedback state={state} />;
  }

  return (
    <div className="workspace-action-stack">
      {isInitiator && status === "proposed" ? (
        <form action={formAction}>
          <input name="locale" type="hidden" value={locale} />
          <input name="outcomeId" type="hidden" value={outcomeId} />
          <input name="status" type="hidden" value="in_progress" />
          <input name="completionNotes" type="hidden" value="" />
          <ActionButton label={copy.workspace.start} />
        </form>
      ) : null}
      {isInitiator && status === "in_progress" ? (
        <form action={formAction}>
          <input name="locale" type="hidden" value={locale} />
          <input name="outcomeId" type="hidden" value={outcomeId} />
          <input name="status" type="hidden" value="awaiting_confirmation" />
          <input name="completionNotes" type="hidden" value="" />
          <ActionButton label={copy.workspace.awaitConfirmation} />
        </form>
      ) : null}
      {isInitiator && canMove ? (
        <form action={formAction}>
          <input name="locale" type="hidden" value={locale} />
          <input name="outcomeId" type="hidden" value={outcomeId} />
          <input name="status" type="hidden" value="cancelled" />
          <input name="completionNotes" type="hidden" value="" />
          <ActionButton label={copy.workspace.cancel} secondary />
        </form>
      ) : null}
      {canConfirm ? (
        <>
          <label className="form-field workspace-notes-field">
            <span>{copy.workspace.completionNotes}</span>
            <textarea maxLength={4000} name="completionNotes" form={`confirm-${outcomeId}`} rows={3} />
          </label>
          <div className="workspace-action-row">
            <form action={formAction} id={`confirm-${outcomeId}`}>
              <input name="locale" type="hidden" value={locale} />
              <input name="outcomeId" type="hidden" value={outcomeId} />
              <input name="status" type="hidden" value="confirmed" />
              <ActionButton label={copy.workspace.confirm} />
            </form>
            <form action={formAction}>
              <input name="locale" type="hidden" value={locale} />
              <input name="outcomeId" type="hidden" value={outcomeId} />
              <input name="status" type="hidden" value="disputed" />
              <input name="completionNotes" type="hidden" value="" />
              <ActionButton label={copy.workspace.dispute} secondary />
            </form>
          </div>
        </>
      ) : null}
      <Feedback state={state} />
    </div>
  );
}
