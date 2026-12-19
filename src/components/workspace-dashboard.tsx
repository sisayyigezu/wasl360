import Link from "next/link";

import { signOut } from "@/app/auth/actions";
import { OpportunityActions } from "@/components/opportunity-actions";
import {
  ConnectionActions,
  OutcomeActions,
  OutcomeProposalForm,
} from "@/components/workspace-actions";
import { getAccountCopy } from "@/lib/account-content";
import {
  profileCategoryLabels,
  profileCategoryValues,
  type ProfileCategory,
} from "@/lib/auth/constants";
import { getOpportunityCopy } from "@/lib/opportunities/content";
import type { WorkspaceData } from "@/lib/opportunities/types";
import { getSectionContent, localizedPath, type Locale } from "@/lib/content";

function WorkspaceEmpty({ children }: { children: string }) {
  return <p className="workspace-empty">{children}</p>;
}

export function WorkspaceDashboard({
  data,
  locale,
}: {
  data: WorkspaceData;
  locale: Locale;
}) {
  const accountCopy = getAccountCopy(locale);
  const copy = getOpportunityCopy(locale);
  const profileCategories = data.categories.filter((category): category is ProfileCategory =>
    profileCategoryValues.includes(category as ProfileCategory),
  );
  const outcomeConnectionIds = new Set(data.outcomes.map((outcome) => outcome.connectionId));

  return (
    <section className="workspace-card workspace-dashboard" aria-labelledby="workspace-title">
      <div className="workspace-heading">
        <div>
          <p className="eyebrow eyebrow-dark">{accountCopy.workspace.eyebrow}</p>
          <h1 className="display-title account-title" id="workspace-title">
            {accountCopy.workspace.title}
          </h1>
          <p className="account-lede">{accountCopy.workspace.lede}</p>
        </div>
        <form action={signOut}>
          <input name="locale" type="hidden" value={locale} />
          <button className="button button-dark" type="submit">
            {accountCopy.workspace.signOut}
          </button>
        </form>
      </div>

      {!data.ready ? (
        <p className="account-alert" role="alert">
          {accountCopy.status.migrationMissing}
        </p>
      ) : null}

      <div className="workspace-grid">
        <article className="workspace-panel">
          <p className="panel-label">{accountCopy.workspace.profile}</p>
          <h2>{data.displayName || "—"}</h2>
          <p>{accountCopy.workspace.email}: {data.email || "—"}</p>
        </article>
        <article className="workspace-panel">
          <p className="panel-label">{accountCopy.workspace.categories}</p>
          <p>
            {profileCategories.length > 0
              ? profileCategories.map((category) => profileCategoryLabels[locale][category]).join(" · ")
              : "—"}
          </p>
        </article>
        <article className="workspace-panel">
          <p className="panel-label">{accountCopy.workspace.interests}</p>
          <p>{data.interests.join(" · ") || "—"}</p>
        </article>
      </div>

      <section className="workspace-section" aria-labelledby="workspace-saved-title">
        <div className="workspace-section-heading">
          <p className="panel-label">{copy.workspace.saved}</p>
          <h2 id="workspace-saved-title">{copy.workspace.saved}</h2>
        </div>
        {data.saved.length === 0 ? (
          <WorkspaceEmpty>{copy.workspace.noSaved}</WorkspaceEmpty>
        ) : (
          <div className="workspace-opportunity-grid">
            {data.saved.map((item) => (
              <article className="workspace-record" key={item.id}>
                <p className="record-kind">{copy.labels.opportunityKinds[item.recordKind]}</p>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <OpportunityActions
                  locale={locale}
                  opportunityId={item.id}
                  recordOrigin={item.recordOrigin}
                  saved
                  sourceUrl={item.sourceUrl}
                />
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="workspace-section" aria-labelledby="workspace-recommendations-title">
        <div className="workspace-section-heading">
          <p className="panel-label">{copy.workspace.recommendations}</p>
          <h2 id="workspace-recommendations-title">{copy.workspace.recommendations}</h2>
        </div>
        {data.recommendations.length === 0 ? (
          <WorkspaceEmpty>{copy.workspace.noRecommendations}</WorkspaceEmpty>
        ) : (
          <div className="workspace-opportunity-grid">
            {data.recommendations.map((item) => (
              <article className="workspace-record" key={item.id}>
                <p className="record-kind">{copy.labels.opportunityKinds[item.recordKind]}</p>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <p className="workspace-reason"><strong>{copy.workspace.reason}:</strong> {item.reason}</p>
                <OpportunityActions
                  locale={locale}
                  opportunityId={item.id}
                  recordOrigin={item.recordOrigin}
                  saved={item.saved}
                  sourceUrl={item.sourceUrl}
                />
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="workspace-section" aria-labelledby="workspace-demands-title">
        <div className="workspace-section-heading">
          <p className="panel-label">{copy.workspace.demands}</p>
          <h2 id="workspace-demands-title">{copy.workspace.demands}</h2>
        </div>
        {data.demands.length === 0 ? (
          <WorkspaceEmpty>{copy.workspace.noDemands}</WorkspaceEmpty>
        ) : (
          <div className="workspace-record-list">
            {data.demands.map((demand) => (
              <article className="workspace-record workspace-record-row" key={demand.id}>
                <div>
                  <p className="record-kind">{copy.labels.signalKinds[demand.signalKind]}</p>
                  <h3>{demand.title}</h3>
                  <p>{demand.body}</p>
                </div>
                <span className="workspace-status">{copy.workspace.status}: {demand.status.replace("_", " ")}</span>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="workspace-section" aria-labelledby="workspace-patterns-title">
        <div className="workspace-section-heading">
          <p className="panel-label">{copy.workspace.sharedPatterns}</p>
          <h2 id="workspace-patterns-title">{copy.workspace.sharedPatterns}</h2>
        </div>
        {data.demandSummary.length === 0 ? (
          <WorkspaceEmpty>{copy.workspace.noSharedPatterns}</WorkspaceEmpty>
        ) : (
          <div className="workspace-pattern-grid">
            {data.demandSummary.map((summary) => (
              <article className="workspace-panel" key={`${summary.sectionSlug}-${summary.signalKind}`}>
                <p className="panel-label">{getSectionContent(locale, summary.sectionSlug).title}</p>
                <h2>{copy.labels.signalKinds[summary.signalKind]}</h2>
                <p>{summary.count} {copy.workspace.sharedCount}</p>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="workspace-section" aria-labelledby="workspace-connections-title">
        <div className="workspace-section-heading">
          <p className="panel-label">{copy.workspace.connections}</p>
          <h2 id="workspace-connections-title">{copy.workspace.connections}</h2>
        </div>
        {data.connections.length === 0 ? (
          <WorkspaceEmpty>{copy.workspace.noConnections}</WorkspaceEmpty>
        ) : (
          <div className="workspace-record-list">
            {data.connections.map((connection) => (
              <article className="workspace-record workspace-record-row" key={connection.id}>
                <div>
                  <p className="record-kind">{connection.isRequester ? copy.workspace.requested : copy.workspace.respond}</p>
                  <h3>{connection.opportunityTitle || "—"}</h3>
                  {connection.message ? <p>{connection.message}</p> : null}
                  <p className="workspace-status">
                    {copy.workspace.status}: {copy.labels.connectionStatuses[connection.status]}
                  </p>
                </div>
                <div className="workspace-record-actions">
                  <ConnectionActions
                    connectionId={connection.id}
                    isRequester={connection.isRequester}
                    locale={locale}
                    status={connection.status}
                  />
                  {connection.status === "accepted" && !outcomeConnectionIds.has(connection.id) ? (
                    <OutcomeProposalForm connectionId={connection.id} locale={locale} />
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="workspace-section" aria-labelledby="workspace-outcomes-title">
        <div className="workspace-section-heading">
          <p className="panel-label">{copy.workspace.outcomes}</p>
          <h2 id="workspace-outcomes-title">{copy.workspace.outcomes}</h2>
        </div>
        {data.outcomes.length === 0 ? (
          <WorkspaceEmpty>{copy.workspace.noOutcomes}</WorkspaceEmpty>
        ) : (
          <div className="workspace-record-list">
            {data.outcomes.map((outcome) => (
              <article className="workspace-record workspace-record-row" key={outcome.id}>
                <div>
                  <p className="record-kind">{copy.labels.outcomeStatuses[outcome.status]}</p>
                  <h3>{outcome.opportunityTitle || "—"}</h3>
                  <p>{outcome.summary}</p>
                  {outcome.completionNotes ? <p>{outcome.completionNotes}</p> : null}
                </div>
                <div className="workspace-record-actions">
                  <OutcomeActions
                    isBeneficiary={outcome.beneficiaryUserId === data.userId}
                    isInitiator={outcome.initiatedBy === data.userId}
                    locale={locale}
                    outcomeId={outcome.id}
                    status={outcome.status}
                  />
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <div className="closing-actions workspace-actions">
        <Link className="button button-dark" href={localizedPath(locale, "/profile")}>
          {accountCopy.workspace.setup}
        </Link>
        <Link className="text-link text-link-dark" href={localizedPath(locale, "/shop-explore")}>
          {accountCopy.workspace.explore}
        </Link>
      </div>
    </section>
  );
}
