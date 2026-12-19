"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import {
  submitDemandSignal,
  submitOpportunity,
  type OpportunityActionState,
} from "@/app/opportunities/actions";
import {
  getOpportunityCopy,
  getSectionSubmissionDefaults,
} from "@/lib/opportunities/content";
import {
  opportunityKinds,
  signalKinds,
} from "@/lib/opportunities/types";
import { localizedPath, type Locale, type SectionId } from "@/lib/content";

const initialState: OpportunityActionState = {};

function SubmitButton({ label, disabled }: { label: string; disabled: boolean }) {
  const { pending } = useFormStatus();

  return (
    <button className="button button-dark form-submit" disabled={disabled || pending} type="submit">
      {pending ? "…" : label}
    </button>
  );
}

export function SubmissionForm({
  configured,
  locale,
  section,
  mode,
  heading,
  intro,
  example,
}: {
  configured: boolean;
  locale: Locale;
  section: SectionId;
  mode: "opportunity" | "signal";
  heading?: string;
  intro?: string;
  example?: string;
}) {
  const copy = getOpportunityCopy(locale);
  const defaults = getSectionSubmissionDefaults(section);
  const action = mode === "opportunity" ? submitOpportunity : submitDemandSignal;
  const [state, formAction] = useActionState(action, initialState);
  const returnPath = `${localizedPath(locale, `/${section}`)}?submission=${mode}`;
  const signInPath = `${localizedPath(locale, "/sign-in")}?next=${encodeURIComponent(returnPath)}`;

  return (
    <section className="submission-section" aria-labelledby={`submission-${section}-${mode}`}>
      <div className="submission-heading">
        <p className="eyebrow eyebrow-dark">{copy.submission.eyebrow}</p>
        <h2 className="display-title submission-title" id={`submission-${section}-${mode}`}>
          {heading ?? copy.submission.title}
        </h2>
        <p className="submission-description">{intro ?? copy.submission.description}</p>
      </div>

      <form action={formAction} className="account-form submission-form">
        <input name="locale" type="hidden" value={locale} />
        <input name="section" type="hidden" value={section} />

        {mode === "opportunity" ? (
          <label className="form-field">
            <span>{copy.submission.kind}</span>
            <select defaultValue={defaults.opportunityKind} name="recordKind">
              {opportunityKinds.map((kind) => (
                <option key={kind} value={kind}>
                  {copy.labels.opportunityKinds[kind]}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <label className="form-field">
            <span>{copy.submission.signalKind}</span>
            <select defaultValue={defaults.signalKind} name="signalKind">
              {signalKinds.map((kind) => (
                <option key={kind} value={kind}>
                  {copy.labels.signalKinds[kind]}
                </option>
              ))}
            </select>
          </label>
        )}

        <label className="form-field">
          <span>{copy.submission.titleLabel}</span>
          <input maxLength={160} name="title" required type="text" />
        </label>

        {mode === "opportunity" ? (
          <label className="form-field">
            <span>{copy.submission.summary}</span>
            <input maxLength={500} name="summary" required type="text" />
          </label>
        ) : null}

        <label className="form-field">
          <span>{mode === "opportunity" ? copy.submission.body : copy.submission.body}</span>
          <textarea maxLength={4000} name={mode === "opportunity" ? "description" : "body"} required rows={5} />
        </label>

        {mode === "opportunity" ? (
          <>
            <label className="form-field">
              <span>{copy.feed.location}</span>
              <input maxLength={160} name="locationName" type="text" />
            </label>
            <label className="form-field">
              <span>{copy.submission.topics}</span>
              <input name="topics" placeholder="heritage, local food, learning" type="text" />
            </label>
            <label className="form-field">
              <span>{copy.submission.sourceUrl}</span>
              <input name="sourceUrl" type="url" />
            </label>
            <label className="form-field">
              <span>{copy.submission.sourceLabel}</span>
              <input maxLength={160} name="sourceLabel" type="text" />
            </label>
          </>
        ) : (
          <label className="choice-card choice-card-wide">
            <input name="consentToContact" type="checkbox" />
            <span>{copy.submission.consent}</span>
          </label>
        )}

        {example ? <p className="field-hint submission-example">{example}</p> : null}
        <p className="field-hint">{copy.submission.note}</p>
        {state.error ? (
          <p className="account-error" role="alert">
            {state.error}
            {state.error === copy.status.signInRequired ? <Link href={signInPath}>{copy.submission.signIn}</Link> : null}
          </p>
        ) : null}
        {state.message ? (
          <p className="account-message" role="status">
            {state.message}
          </p>
        ) : null}
        <SubmitButton
          disabled={!configured}
          label={mode === "opportunity" ? copy.submission.submitOpportunity : copy.submission.submitSignal}
        />
      </form>
    </section>
  );
}
