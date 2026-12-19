"use client";

import { useState } from "react";

import { SubmissionForm } from "@/components/submission-form";
import { getSectionContent, sectionIds, type Locale, type SectionId } from "@/lib/content";
import { getOpportunityCopy, getSectionSubmissionCopy } from "@/lib/opportunities/content";

type Intent = "signal" | "opportunity";

export function ParticipationPicker({ configured, locale }: { configured: boolean; locale: Locale }) {
  const [intent, setIntent] = useState<Intent | null>(null);
  const [section, setSection] = useState<SectionId | null>(null);
  const copy = getOpportunityCopy(locale);
  const choose = (nextIntent: Intent) => {
    setIntent(nextIntent);
    setSection(null);
  };

  if (intent && section) {
    const sectionCopy = getSectionSubmissionCopy(locale, section);
    return (
      <div className="participation-picker">
        <button className="text-link text-link-dark participation-back" onClick={() => setSection(null)} type="button">
          {locale === "ar" ? "تغيير القسم" : "Choose another section"}
        </button>
        <SubmissionForm
          configured={configured}
          example={intent === "signal" ? sectionCopy.signalExample : sectionCopy.opportunityExample}
          heading={intent === "signal" ? sectionCopy.signalTitle : sectionCopy.opportunityTitle}
          intro={intent === "signal" ? sectionCopy.signalDescription : sectionCopy.opportunityDescription}
          locale={locale}
          mode={intent}
          section={section}
        />
      </div>
    );
  }

  return (
    <div className="participation-picker">
      {!intent ? (
        <div className="participation-intent-grid">
          <button className="submission-entry-card participation-intent-card" onClick={() => choose("signal")} type="button">
            <strong>{locale === "ar" ? "شارك اهتماماً أو فكرة" : "Share an interest or idea"}</strong>
            <small>{locale === "ar" ? "اختر القسم المناسب أولاً." : "Choose the relevant section first."}</small>
          </button>
          <button className="submission-entry-card participation-intent-card" onClick={() => choose("opportunity")} type="button">
            <strong>{locale === "ar" ? "انشر فرصة" : "Post an opportunity"}</strong>
            <small>{locale === "ar" ? "انشرها في المسار المناسب." : "Post it in the relevant section."}</small>
          </button>
        </div>
      ) : (
        <div className="participation-category-grid" aria-label={copy.submission.title}>
          {sectionIds.map((sectionId) => (
            <button className="participation-category" key={sectionId} onClick={() => setSection(sectionId)} type="button">
              <strong>{getSectionContent(locale, sectionId).title}</strong>
              <small>{getSectionContent(locale, sectionId).description}</small>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
