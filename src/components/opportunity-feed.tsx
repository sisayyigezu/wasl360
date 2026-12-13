import Link from "next/link";

import { OpportunityActions } from "@/components/opportunity-actions";
import { getOpportunityCopy } from "@/lib/opportunities/content";
import type { Locale, SectionId } from "@/lib/content";
import type { OpportunityFeed as OpportunityFeedData, PublicOpportunity } from "@/lib/opportunities/types";

function formatDate(value: string, locale: Locale): string {
  try {
    return new Intl.DateTimeFormat(locale === "ar" ? "ar-AE" : "en-AE", {
      dateStyle: "medium",
    }).format(new Date(value));
  } catch {
    return value;
  }
}

function OpportunityCard({ item, locale }: { item: PublicOpportunity; locale: Locale }) {
  const copy = getOpportunityCopy(locale);

  return (
    <article className="opportunity-card">
      <div className="opportunity-card-topline">
        <span className="record-kind">{copy.labels.opportunityKinds[item.recordKind]}</span>
        <span className="verified-label">
          <span aria-hidden="true" className="status-dot" />
          {copy.feed.verified} · {formatDate(item.verifiedAt, locale)}
        </span>
      </div>
      <h3>{item.title}</h3>
      <p className="opportunity-summary">{item.summary}</p>
      {item.description ? <p className="opportunity-description">{item.description}</p> : null}
      <dl className="opportunity-meta">
        {item.locationName ? (
          <div>
            <dt>{copy.feed.location}</dt>
            <dd>{item.locationName}</dd>
          </div>
        ) : null}
        {item.deadlineAt ? (
          <div>
            <dt>{copy.feed.deadline}</dt>
            <dd>{formatDate(item.deadlineAt, locale)}</dd>
          </div>
        ) : null}
      </dl>
      <div className="opportunity-source">
        <span>{copy.feed.source}</span>
        <Link href={item.sourceUrl} rel="noreferrer" target="_blank">
          {item.sourceLabel}
          <span aria-hidden="true"> ↗</span>
        </Link>
      </div>
      <OpportunityActions locale={locale} opportunityId={item.id} saved={item.saved} />
    </article>
  );
}

export function OpportunityFeed({
  data,
  locale,
  section,
}: {
  data: OpportunityFeedData;
  locale: Locale;
  section: SectionId;
}) {
  const copy = getOpportunityCopy(locale);
  const headingId = `opportunities-${section}`;

  return (
    <section className="opportunity-section" aria-labelledby={headingId}>
      <div className="opportunity-section-heading">
        <div>
          <p className="eyebrow eyebrow-dark">{copy.feed.eyebrow}</p>
          <h2 className="display-title opportunity-section-title" id={headingId}>
            {copy.feed.title}
          </h2>
        </div>
        <p className="opportunity-section-description">{copy.feed.description}</p>
      </div>

      {!data.configured ? (
        <p className="opportunity-empty" role="status">
          {copy.feed.notConfigured}
        </p>
      ) : !data.ready ? (
        <p className="opportunity-empty" role="alert">
          {copy.feed.migrationMissing}
        </p>
      ) : data.items.length === 0 ? (
        <p className="opportunity-empty" role="status">
          {copy.feed.empty}
        </p>
      ) : (
        <div className="opportunity-grid">
          {data.items.map((item) => (
            <OpportunityCard item={item} key={item.id} locale={locale} />
          ))}
        </div>
      )}
    </section>
  );
}
