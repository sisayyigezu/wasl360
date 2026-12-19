"use client";

import { useState } from "react";

import { SubmissionForm } from "@/components/submission-form";
import { getOpportunityCopy, getSectionSubmissionCopy } from "@/lib/opportunities/content";
import type { Locale, SectionId } from "@/lib/content";

type SubmissionMode = "signal" | "opportunity";

export function SubmissionChooser({
  configured,
  locale,
  section,
}: {
  configured: boolean;
  locale: Locale;
  section: SectionId;
}) {
  const [selectedMode, setSelectedMode] = useState<SubmissionMode | null>(null);
  const copy = getOpportunityCopy(locale);
  const sectionCopy = getSectionSubmissionCopy(locale, section);
  const entries = [
    {
      mode: "signal" as const,
      title: sectionCopy.signalTitle,
      description: sectionCopy.signalDescription,
    },
    {
      mode: "opportunity" as const,
      title: sectionCopy.opportunityTitle,
      description: sectionCopy.opportunityDescription,
    },
  ];

  return (
    <section className="submission-block section-block" aria-labelledby={`submission-choice-${section}`}>
      <div className="submission-choice-heading">
        <p className="eyebrow eyebrow-dark">{copy.submission.eyebrow}</p>
        <h2 className="display-title section-title" id={`submission-choice-${section}`}>
          {copy.submission.title}
        </h2>
        <p className="section-lede">{copy.submission.description}</p>
      </div>

      <div className="submission-entry-grid" role="list">
        {entries.map((entry, index) => (
          <button
            aria-pressed={selectedMode === entry.mode}
            className={selectedMode === entry.mode ? "submission-entry-card submission-entry-card-active" : "submission-entry-card"}
            key={entry.mode}
            onClick={() => setSelectedMode(entry.mode)}
            type="button"
          >
            <span className="submission-entry-number">0{index + 1}</span>
            <span className="submission-entry-title">{entry.title}</span>
            <span className="submission-entry-description">{entry.description}</span>
            <span className="submission-entry-action">
              {selectedMode === entry.mode
                ? locale === "ar" ? "محدد" : "Selected"
                : locale === "ar" ? "اختيار" : "Choose"}
            </span>
          </button>
        ))}
      </div>

      {selectedMode === "signal" ? (
        <SubmissionForm
          configured={configured}
          example={sectionCopy.signalExample}
          heading={sectionCopy.signalTitle}
          intro={sectionCopy.signalDescription}
          locale={locale}
          mode="signal"
          section={section}
        />
      ) : null}
      {selectedMode === "opportunity" ? (
        <SubmissionForm
          configured={configured}
          example={sectionCopy.opportunityExample}
          heading={sectionCopy.opportunityTitle}
          intro={sectionCopy.opportunityDescription}
          locale={locale}
          mode="opportunity"
          section={section}
        />
      ) : null}
    </section>
  );
}
