"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import {
  saveProfile,
  type ProfileActionState,
} from "@/app/auth/actions";
import {
  profileCategoryLabels,
  profileCategoryValues,
  type ProfileCategory,
} from "@/lib/auth/constants";
import { getAccountCopy } from "@/lib/account-content";
import { localizedPath, type Locale } from "@/lib/content";

export type ProfileSetupData = {
  categories: ProfileCategory[];
  displayName: string;
  interests: string[];
  preferredLocale: Locale;
};

type ProfileSetupFormProps = {
  configured: boolean;
  databaseReady: boolean;
  initialData: ProfileSetupData;
  locale: Locale;
  successPath: string;
};

const initialState: ProfileActionState = {};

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

export function ProfileSetupForm({
  configured,
  databaseReady,
  initialData,
  locale,
  successPath,
}: ProfileSetupFormProps) {
  const copy = getAccountCopy(locale);
  const [state, formAction] = useActionState(saveProfile, initialState);
  const canSave = configured && databaseReady;

  return (
    <section className="account-card profile-card" aria-labelledby="profile-title">
      <p className="eyebrow eyebrow-dark">{copy.profile.eyebrow}</p>
      <h1 className="display-title account-title" id="profile-title">
        {copy.profile.title}
      </h1>
      <p className="account-lede">{copy.profile.lede}</p>

      {!configured ? (
        <p className="account-alert" role="status">
          {copy.status.notConfigured}
        </p>
      ) : null}

      {configured && !databaseReady ? (
        <p className="account-alert" role="alert">
          {copy.status.migrationMissing}
        </p>
      ) : null}

      <form action={formAction} className="account-form profile-form">
        <input name="locale" type="hidden" value={locale} />
        <input name="successPath" type="hidden" value={successPath} />

        <label className="form-field">
          <span>{copy.profile.displayName}</span>
          <input
            autoComplete="name"
            defaultValue={initialData.displayName}
            maxLength={120}
            name="displayName"
            required
            type="text"
          />
        </label>

        <fieldset className="form-fieldset">
          <legend>{copy.profile.locale}</legend>
          <div className="choice-grid choice-grid-inline">
            <label className="choice-card">
              <input
                defaultChecked={initialData.preferredLocale === "en"}
                name="preferredLocale"
                type="radio"
                value="en"
              />
              <span>{copy.profile.english}</span>
            </label>
            <label className="choice-card">
              <input
                defaultChecked={initialData.preferredLocale === "ar"}
                name="preferredLocale"
                type="radio"
                value="ar"
              />
              <span>{copy.profile.arabic}</span>
            </label>
          </div>
        </fieldset>

        <fieldset className="form-fieldset">
          <legend>{copy.profile.categories}</legend>
          <p className="field-hint">{copy.profile.categoriesHint}</p>
          <div className="choice-grid">
            {profileCategoryValues.map((category) => (
              <label className="choice-card" key={category}>
                <input
                  defaultChecked={initialData.categories.includes(category)}
                  name="categories"
                  type="checkbox"
                  value={category}
                />
                <span>{profileCategoryLabels[locale][category]}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className="form-field">
          <span>{copy.profile.interests}</span>
          <input
            defaultValue={initialData.interests.join(", ")}
            name="interests"
            placeholder="heritage, local food, learning"
            type="text"
          />
          <small className="field-hint">{copy.profile.interestsHint}</small>
        </label>

        {state.error ? (
          <p className="account-error" role="alert">
            {state.error}
          </p>
        ) : null}

        <SubmitButton
          disabled={!canSave}
          label={copy.profile.submit}
          pendingLabel={copy.profile.pending}
        />
      </form>

      <div className="closing-actions account-card-actions">
        <Link className="text-link text-link-dark" href={localizedPath(locale, "/workspace")}>
          {copy.profile.workspaceLink}
        </Link>
      </div>
    </section>
  );
}
